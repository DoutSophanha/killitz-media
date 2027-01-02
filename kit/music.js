// A small orchestra made from oscillators and noise. The same code always gives the same sound.
const hz = (note) => 440 * 2 ** ((note - 69) / 12);

export const studio = async (seconds, bpm, write) => {
  const rate = 48000, c = new OfflineAudioContext(2, Math.round(seconds * rate), rate);
  const beat = 60 / bpm;
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
  const gain = (v, to) => {
    const g = c.createGain();
    g.gain.value = v;
    if (to) g.connect(to);
    return g;
  };
  const filter = (type, f, q = 0.7) => {
    const b = c.createBiquadFilter();
    b.type = type;
    b.frequency.value = f;
    b.Q.value = q;
    return b;
  };

  // The desk: everything is glued together gently. Loudness is set later, by the renderer.
  const glue = c.createDynamicsCompressor();
  glue.threshold.value = -16;
  glue.ratio.value = 2.5;
  glue.attack.value = 0.01;
  glue.release.value = 0.18;
  const end = gain(1, c.destination);
  glue.connect(end);
  end.gain.setValueAtTime(1, seconds - 0.5);
  end.gain.linearRampToValueAtTime(0, seconds - 0.01);
  const master = gain(0.8, glue);

  const noise = c.createBuffer(2, rate * 3, rate);
  for (let ch = 0; ch < 2; ch++) { const d = noise.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = rnd(); }
  const hall = c.createConvolver(), room = c.createBuffer(2, rate * 2.8, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = room.getChannelData(ch);
    let low = 0;
    for (let i = 0; i < d.length; i++) {
      const t = i / d.length;
      low += (rnd() - low) * (0.5 - 0.4 * t);
      d[i] = low * (1 - t) ** 3;
    }
  }
  hall.buffer = room;
  hall.connect(gain(0.5, master));
  const echo = c.createDelay(2);
  echo.delayTime.value = beat * 0.75;
  const back = gain(0.34), dull = filter("lowpass", 2800);
  echo.connect(dull).connect(back).connect(echo);
  dull.connect(gain(0.5, master));
  dull.connect(hall);

  // Notes go through `duck`, which makes room for every kick.
  const duck = gain(1, master);
  const lane = (v, wet = 0, late = 0, to = duck) => {
    const g = gain(v, to);
    if (wet) g.connect(gain(wet, hall));
    if (late) g.connect(gain(late, echo));
    return g;
  };
  const shape = (p, t, a, peak, d) => {
    p.setValueAtTime(0.0001, t);
    p.linearRampToValueAtTime(peak, t + a);
    p.exponentialRampToValueAtTime(0.0001, t + a + d);
  };
  const osc = (t, f, type, peak, a, d, to, { end: f2, detune = 0 } = {}) => {
    if (t < 0 || t >= seconds) return;
    const o = c.createOscillator(), g = gain(0, to);
    o.type = type;
    o.detune.value = detune;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + Math.min(d, 0.35));
    shape(g.gain, t, a, peak, d);
    o.connect(g);
    o.start(t);
    o.stop(t + a + d + 0.05);
  };
  const air = (t, type, f, f2, peak, a, d, to, q = 0.8) => {
    if (t < 0 || t >= seconds) return;
    const s = c.createBufferSource(), b = filter(type, f, q), g = gain(0, to);
    s.buffer = noise;
    s.loop = true;
    b.frequency.setValueAtTime(f, t);
    b.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    shape(g.gain, t, a, peak, d);
    s.connect(b).connect(g);
    s.start(t, (t * 1.37) % 2);
    s.stop(t + a + d + 0.05);
  };

  const L = {
    drums: lane(0.9, 0, 0, master), clap: lane(0.5, 0.3, 0, master), hat: lane(0.34, 0.05, 0, master), bass: lane(0.5), pad: lane(0.13, 0.5),
    pluck: lane(0.26, 0.28, 0.3), bell: lane(0.17, 0.6, 0.35), wood: lane(0.4, 0.22, 0.12), keys: lane(0.24, 0.4, 0.08), fx: lane(0.5, 0.35, 0, master), small: lane(0.4, 0.18, 0, master),
  };
  // Every time is in beats, every pitch is a MIDI note, and `v` is how loud.
  const at = (b) => b * beat;
  const m = {
    beats: seconds / beat,
    /** Calls `f` every `step` beats from `a` up to `b`. */
    every: (a, b, step, f) => { for (let i = 0; a + i * step < b - 1e-6; i++) f(a + i * step, i); },
    kick: (b, v = 1) => {
      const t = at(b);
      osc(t, 150, "sine", 0.95 * v, 0.002, 0.34, L.drums, { end: 45 });
      air(t, "highpass", 2400, 2400, 0.2 * v, 0.0005, 0.012, L.drums);
      duck.gain.setValueAtTime(1, Math.max(0, t - 0.004));
      duck.gain.linearRampToValueAtTime(1 - 0.5 * v, t + 0.012);
      duck.gain.linearRampToValueAtTime(1, t + Math.min(0.28, beat * 0.9));
    },
    clap: (b, v = 1) => [0, 0.011, 0.024].forEach((d, i) => air(at(b) + d, "bandpass", 1700, 1300, 0.7 * v, 0.001, i === 2 ? 0.16 : 0.014, L.clap, 0.9)),
    snap: (b, v = 1) => air(at(b), "bandpass", 2600, 2100, 0.9 * v, 0.001, 0.06, L.clap, 2.4),
    hat: (b, v = 1, long = 0.035) => air(at(b), "highpass", 8200, 8200, 0.6 * v, 0.001, long, L.hat),
    brush: (b, v = 1) => air(at(b), "bandpass", 5200, 3600, 0.45 * v, 0.02, 0.11, L.hat, 0.6),
    bass: (b, n, len = 0.5, v = 1) => { osc(at(b), hz(n), "sine", 0.8 * v, 0.008, len * beat * 1.3, L.bass); osc(at(b), hz(n + 12), "triangle", 0.26 * v, 0.006, len * beat * 0.8, L.bass); },
    pad: (b, notes, len, v = 1, bright = 1100) => {
      const t = at(b), d = len * beat, f = filter("lowpass", bright * 0.6), g = gain(0, L.pad);
      if (t >= seconds) return;
      f.frequency.setValueAtTime(bright * 0.5, t);
      f.frequency.linearRampToValueAtTime(bright, t + d * 0.6);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(v, t + Math.min(0.5, d * 0.3));
      g.gain.setValueAtTime(v, t + d * 0.85);
      g.gain.linearRampToValueAtTime(0, t + d + 0.45);
      f.connect(g);
      for (const n of notes) for (const cents of [-8, 7]) {
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = hz(n);
        o.detune.value = cents;
        o.connect(f);
        o.start(t);
        o.stop(Math.min(seconds, t + d + 0.5));
      }
    },
    pluck: (b, n, v = 1, len = 0.3) => { osc(at(b), hz(n), "triangle", 0.8 * v, 0.003, len, L.pluck); osc(at(b), hz(n), "sawtooth", 0.1 * v, 0.002, len * 0.3, L.pluck, { detune: 6 }); },
    bell: (b, n, v = 1, len = 1.6) => { osc(at(b), hz(n), "sine", 0.8 * v, 0.003, len, L.bell); osc(at(b), hz(n) * 2.76, "sine", 0.2 * v, 0.002, len * 0.35, L.bell); osc(at(b), hz(n + 12), "sine", 0.2 * v, 0.002, len * 0.6, L.bell); },
    wood: (b, n, v = 1) => { osc(at(b), hz(n), "sine", 0.9 * v, 0.002, 0.3, L.wood); osc(at(b), hz(n) * 3.95, "sine", 0.22 * v, 0.001, 0.06, L.wood); },
    keys: (b, n, v = 1, len = 1.3) => [[1, 0.8], [2, 0.3], [3, 0.12], [4.02, 0.06]].forEach(([k, g]) => osc(at(b), hz(n) * k, "sine", g * v, 0.004, len / k ** 0.5, L.keys, { detune: k })),
    /** A chord, one note shortly after the other. */
    roll: (b, notes, how = "keys", v = 1, gap = 0.04) => notes.forEach((n, i) => m[how](b + i * gap, n, v)),
    boom: (b, v = 1) => { osc(at(b), 92, "sine", 1 * v, 0.003, 1.3, L.fx, { end: 34 }); air(at(b), "lowpass", 900, 90, 0.5 * v, 0.002, 0.7, L.fx); },
    /** An old hinge: many tiny ticks that rise. */
    creak: (b, v = 1) => { for (let i = 0; i < 16; i++) { const k = i / 15; osc(at(b) + 0.42 * k ** 0.8, 210 + 190 * Math.sin(k * 2.6), "sawtooth", 0.1 * v * Math.sin(0.3 + k * 2.5), 0.002, 0.026, L.small, { end: 180 + 160 * k }); } },
    /** Air rushing past. Loudest exactly at `b`. */
    whoosh: (b, v = 1, len = 0.45) => air(at(b) - len * 0.7, "bandpass", 420, 2600, 0.42 * v, len * 0.7, len * 0.5, L.fx, 1.1),
    rise: (from, to, v = 1) => air(at(from), "bandpass", 300, 6500, 0.26 * v, (to - from) * beat, 0.03, L.fx, 1.4),
    click: (b, v = 1) => { air(at(b), "highpass", 3000, 3000, 0.7 * v, 0.0005, 0.012, L.small); osc(at(b), 1900, "sine", 0.28 * v, 0.0005, 0.03, L.small, { end: 900 }); },
    pop: (b, v = 1, n = 74) => osc(at(b), hz(n) * 0.6, "sine", 0.55 * v, 0.003, 0.09, L.small, { end: hz(n) * 1.25 }),
    paper: (b, v = 1, len = 0.22) => { air(at(b), "bandpass", 2400, 4600, 0.5 * v, len * 0.5, len * 0.5, L.small, 0.7); air(at(b) + len * 0.55, "highpass", 5200, 3800, 0.22 * v, 0.01, 0.06, L.small); },
    drop: (b, v = 1, n = 84) => { osc(at(b), hz(n) * 0.72, "sine", 0.5 * v, 0.002, 0.11, L.bell, { end: hz(n) * 1.5 }); },
  };
  write(m);
  return c.startRendering();
};

export const wav = (b) => {
  const n = b.length, v = new DataView(new ArrayBuffer(44 + n * 4));
  const str = (o, s) => [...s].forEach((x, i) => v.setUint8(o + i, x.charCodeAt(0)));
  str(0, "RIFF"); v.setUint32(4, 36 + n * 4, true); str(8, "WAVEfmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 2, true); v.setUint32(24, b.sampleRate, true); v.setUint32(28, b.sampleRate * 4, true); v.setUint16(32, 4, true); v.setUint16(34, 16, true);
  str(36, "data"); v.setUint32(40, n * 4, true);
  const ch = [b.getChannelData(0), b.getChannelData(1)];
  for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) v.setInt16(44 + i * 4 + k * 2, Math.max(-1, Math.min(1, ch[k][i])) * 32767, true);
  return v.buffer;
};
