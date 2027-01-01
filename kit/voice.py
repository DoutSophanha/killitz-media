"""Adds a spoken voice, in Khmer or English, to a finished ad.

  python kit/voice.py speak 03-big-type km en    makes the voice: three takes of every line
  python kit/voice.py check 03-big-type km en    listens to every take and keeps the best one
  python kit/voice.py mix   03-big-type km en    lowers the music under the voice and saves the videos and subtitles

The lines are in styles/<style>/voice.json. speak needs `voxcpm` and `soundfile`, check needs `kiri_asr`, mix needs FFmpeg.
"""
import difflib, json, os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPEAKER = os.environ.get("VOICE_MODEL", "muyleanging/VoxPocket-TTS-Khmer")  # Apache-2.0
LISTENER = os.environ.get("LISTEN_MODEL", "kiritts/kiri-asr-small")  # Apache-2.0. The medium model is not for business use.
TAKES = 3
FASTEST = 1.15  # A voice that is sped up more than this sounds rushed, so shorten the line instead.


def speak(style, langs, script, work):
    import soundfile as sf, torch, torchaudio
    from huggingface_hub import snapshot_download
    from voxcpm.core import VoxCPM

    def load(path, *_, **__):  # A plain WAV reader, so no extra audio package is needed.
        x, rate = sf.read(str(path), dtype="float32", always_2d=True)
        return torch.from_numpy(x.T.copy()), rate
    torchaudio.load = load
    # About 1 GB the first time. The older checkpoints are not needed.
    files = SPEAKER if Path(SPEAKER).is_dir() else snapshot_download(SPEAKER, ignore_patterns=["checkpoints/*"])
    model = VoxCPM.from_pretrained(hf_model_id=files, load_denoiser=False)
    rate = model.tts_model.sample_rate

    def make(path, seed, **kw):
        torch.manual_seed(seed)
        wav = model.generate(cfg_value=2.0, inference_timesteps=12, **kw)
        loud = [i for i in range(0, len(wav), 441) if abs(wav[i:i + 441]).max() > 0.012]  # Cut the silence at both ends.
        sf.write(path, wav[max(0, loud[0] - 1300):loud[-1] + 3500] if loud else wav, rate)

    for lang in langs:
        # One sample sets the voice. Every line then copies it, so the ad has one speaker.
        sample, text = work / f"{lang}-sample.wav", script[lang]["voice_sample"]
        make(sample, 1, text=f"({script['voice']}){text}")
        for i, line in enumerate(script[lang]["lines"]):
            for n in range(TAKES):
                make(work / f"{lang}-{i}-{n}.wav", 10 + n, text=line["say"], prompt_wav_path=str(sample), prompt_text=text)
            print(lang, i + 1, "of", len(script[lang]["lines"]), flush=True)


def length(path):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)], capture_output=True, text=True, check=True).stdout)


def check(style, langs, script, work):
    from kiri_asr import KiriASR
    ear, plain = KiriASR(LISTENER), lambda s: re.sub(r"[\s\u200b.,!?។៕-]", "", s).lower()
    for lang in langs:
        keep = []
        for i, line in enumerate(script[lang]["lines"]):
            takes = []
            for n in range(TAKES):
                path = work / f"{lang}-{i}-{n}.wav"
                heard, speed = ear.transcribe(str(path)).text, length(path) / (line["to"] - line["from"])
                same = difflib.SequenceMatcher(None, plain(line["say"]), plain(heard), autojunk=False).ratio()
                takes.append({"take": path.name, "same": round(same, 3), "speed": round(max(1, speed), 3), "heard": heard})
            best = max(takes, key=lambda t: (t["speed"] <= FASTEST, t["same"], -t["speed"]))
            keep.append(best)
            note = "" if best["same"] >= 0.9 and best["speed"] <= FASTEST else "   <- listen to this one" if best["speed"] <= FASTEST else "   <- too long, shorten the line"
            print(f"{lang} {i + 1}: {best['same']:.0%} the same, speed {best['speed']}, heard: {best['heard']}{note}", flush=True)
        (work / f"{lang}.json").write_text(json.dumps(keep, ensure_ascii=False, indent=1))


def listen(path, sound_filter):
    """What an FFmpeg sound filter says about a file."""
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-vn", "-af", sound_filter, "-f", "null", "-"], capture_output=True, text=True, check=True).stderr


def mix(style, langs, script, work):
    clock = lambda t: f"00:00:{int(t):02d},{round(t % 1 * 1000):03d}"
    for lang in langs:
        keep, lines = json.loads((work / f"{lang}.json").read_text()), script[lang]["lines"]
        files = [x for k in keep for x in ("-i", str(work / k["take"]))]
        ends = [min(l["to"], l["from"] + length(work / k["take"]) / k["speed"]) for l, k in zip(lines, keep)]
        (style / f"sample-{lang}.srt").write_text("\n".join(f"{i + 1}\n{clock(l['from'])} --> {clock(end)}\n{l['say']}\n" for i, (l, end) in enumerate(zip(lines, ends))))
        parts = [f"[{i + 1}:a]aresample=48000,aformat=channel_layouts=stereo,atempo={k['speed']},loudnorm=I=-16:TP=-2,aresample=48000,adelay={round(l['from'] * 1000)}:all=1[v{i}]" for i, (l, k) in enumerate(zip(lines, keep))]
        parts.append("".join(f"[v{i}]" for i in range(len(keep))) + f"amix={len(keep)}:normalize=0,apad=whole_dur=12,asplit[voice][key]")
        parts.append("[0:a]volume=-5dB[music];[music][key]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=260[low];[low][voice]amix=2:normalize=0:duration=first")
        graph, sound = ";".join(parts), work / f"{lang}.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(style / "sample.mp4"), *files, "-filter_complex", graph, "-ar", "48000", str(sound)], check=True)
        outs = [style / f"sample-{lang}{size}.mp4" for size in ("", "-vertical")]
        for top in (-2.8, -3.8, -5):  # Saving as AAC can add to the peaks, so check the finished file and leave more room if needed.
            told = listen(sound, f"loudnorm=I=-14:TP={top}:LRA=11:print_format=json")
            m = json.loads(told[told.rindex("{"):told.rindex("}") + 1])
            level = f"loudnorm=I=-14:TP={top}:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']},aresample=48000,alimiter=limit={10 ** (top / 20):.3f}:level=disabled"
            for out in outs:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(style / out.name.replace(f"-{lang}", "")), "-i", str(sound), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", level, "-ar", "48000", "-c:a", "aac", "-b:a", "256k", "-t", "12", "-movflags", "+faststart", str(out)], check=True)
            peak = max(float(re.findall(r"Peak:\s+(-?[\d.]+)", listen(out, "ebur128=peak=true"))[-1]) for out in outs)
            if peak <= -1:
                break
        else:
            sys.exit(f"{lang}: the sound has a peak of {peak} dB. It must be under -1 dB.")
        print("saved", *(str(out.relative_to(ROOT)) for out in outs))


if __name__ == "__main__":
    step = {"speak": speak, "check": check, "mix": mix}.get(sys.argv[1] if len(sys.argv) > 3 else "")
    if not step:
        sys.exit(__doc__)
    folder = ROOT / "styles" / sys.argv[2]
    temp = ROOT / "work" / "voice" / sys.argv[2]
    temp.mkdir(parents=True, exist_ok=True)
    step(folder, sys.argv[3:], json.loads((folder / "voice.json").read_text()), temp)
