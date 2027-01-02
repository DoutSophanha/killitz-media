// Turns a film into pictures and videos.
//
//   node kit/render.mjs look 03-big-type 1 2.5 4      some moments of a film, wide and vertical, in work/look-03-big-type.jpg
//   node kit/render.mjs film 03-big-type              the finished videos, poster and preview, in styles/03-big-type/
//   node kit/render.mjs film all
//   node kit/render.mjs film red-umbrella            a story from stories/. "film stories" makes all of them
//   node kit/render.mjs pictures endless-stairs      only three pictures of a story that has no video yet
//   node kit/render.mjs play 03-big-type              watch it live in your browser
//
// Options: --wide or --tall for one size, --samples=8 for the number of moments in one frame (more is smoother and slower).
// Needs ffmpeg and a Chrome. Set CHROME_PATH if yours is not found.
import { spawn, execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";
import { findChrome } from "./chrome.mjs";

const root = path.join(import.meta.dirname, ".."), work = path.join(root, "work");
const flags = process.argv.slice(2).filter((a) => a.startsWith("--")), [mode, ...args] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const samples = +(flags.find((f) => f.startsWith("--samples="))?.slice(10) ?? 6);
const sizes = flags.includes("--wide") ? ["wide"] : flags.includes("--tall") ? ["tall"] : ["wide", "tall"];
const inside = (folder) => readdirSync(path.join(root, folder)).filter((d) => existsSync(path.join(root, folder, d, "film.js"))).sort();
// A style is called "03-big-type". A story is called "stories/red-umbrella".
const all = [...inside("styles"), ...inside("stories").map((d) => `stories/${d}`)], home = (film) => path.join(root, film.includes("/") ? film : `styles/${film}`), short = (film) => film.split("/").at(-1);

const types = { ".js": "text/javascript", ".html": "text/html", ".json": "application/json", ".woff2": "font/woff2" };
const server = createServer(async (q, r) => {
  const url = decodeURIComponent(q.url.split("?")[0]), file = path.join(root, url === "/" ? "kit/index.html" : path.normalize(url));
  try {
    if (!file.startsWith(root + path.sep)) throw 0;
    const body = await readFile(file);
    r.writeHead(200, { "content-type": types[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    r.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const address = (film, size) => `http://127.0.0.1:${server.address().port}/?film=${film}&samples=${samples}${size === "tall" ? "&tall" : ""}`;
const ffmpeg = (...a) => execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...a], { stdio: ["ignore", "ignore", "inherit"] });

if (mode === "play") {
  console.log(`Open ${address(args[0] ?? all[0], sizes.length === 1 ? sizes[0] : "wide")}&play\nPress Ctrl C to stop.`);
  await new Promise(() => {});
}

const browser = await chromium.launch({ executablePath: findChrome(), args: process.platform === "darwin" ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : ["--enable-gpu", "--ignore-gpu-blocklist"] });
const open = async (film, size) => {
  const page = await browser.newPage();
  const broken = new Promise((_, no) => page.on("pageerror", no));
  broken.catch(() => {});
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && !/404|GPU stall/.test(m.text()) && console.log(`${film}: ${m.text().slice(0, 300)}`));
  await page.goto(address(film, size));
  await Promise.race([broken, page.waitForFunction(() => document.title === "ready", null, { timeout: 40000 })]);
  return page;
};
const grab = async (page, t) => Buffer.from(await page.evaluate((x) => window.picture(x), t), "base64");

const look = async (film, times) => {
  const made = await Promise.all(sizes.map(async (size) => {
    const page = await open(film, size), dir = path.join(work, `look-${short(film)}-${size}`);
    await rm(dir, { recursive: true, force: true });
    await mkdir(dir, { recursive: true });
    for (const [i, t] of times.entries()) await writeFile(path.join(dir, `${String(i).padStart(2, "0")}.jpg`), await grab(page, t));
    await page.close();
    const across = size === "tall" ? 6 : 3, w = size === "tall" ? 300 : 624, out = `${dir}.jpg`;
    ffmpeg("-framerate", "1", "-i", `${dir}/%02d.jpg`, "-vf", `scale=${w}:-2,tile=${across}x${Math.ceil(times.length / across)}:padding=6:color=0x777777`, "-frames:v", "1", "-q:v", "3", out);
    return out;
  }));
  console.log(made.join("\n"));
};

/** Three pictures for a story whose video comes later. The moments are "pictures" in story.json. */
const pictures = async (film) => {
  const dir = home(film), page = await open(film, "wide"), times = JSON.parse(await readFile(path.join(dir, "story.json"), "utf8")).pictures, temp = path.join(work, `${short(film)}.jpg`);
  for (const [i, t] of times.entries()) {
    await writeFile(temp, await grab(page, t));
    ffmpeg("-i", temp, "-vf", "scale=1280:-2:flags=lanczos", "-q:v", "4", path.join(dir, `picture-${i + 1}.jpg`));
  }
  await rm(temp, { force: true });
  await page.close();
  console.log(`${film}: ${times.length} pictures`);
};

/** What an ffmpeg sound filter says about a file. */
const listen = async (file, filter) => {
  const probe = spawn("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-vn", "-af", filter, "-f", "null", "-"]);
  let log = "";
  probe.stderr.on("data", (d) => (log += d));
  await new Promise((ok) => probe.on("close", ok));
  return log;
};
const render = async (film) => {
  const dir = home(film), temp = path.join(work, short(film));
  await mkdir(temp, { recursive: true });
  for (const size of sizes) {
    const began = Date.now(), page = await open(film, size), { seconds, poster, rate = 9, fps: FPS, small } = await page.evaluate(() => window.film);
    const raw = path.join(temp, "music.wav"), silent = path.join(temp, `${size}.mp4`), total = Math.round(seconds * FPS);
    await writeFile(raw, Buffer.from(await page.evaluate(() => window.sound()), "base64"));
    const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(FPS), "-i", "-", "-vf", `scale=${small ? (size === "tall" ? "720:1280:" : "1280:720:") : ""}out_color_matrix=bt709:out_range=tv`, "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-maxrate", `${rate}M`, "-bufsize", `${rate * 2}M`, "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", silent], { stdio: ["pipe", "inherit", "inherit"] });
    for (let i = 0; i < total; i++) if (!ff.stdin.write(await grab(page, i / FPS))) await new Promise((ok) => ff.stdin.once("drain", ok));
    ff.stdin.end();
    const code = await new Promise((ok) => ff.on("close", ok));
    if (code) throw new Error(`ffmpeg stopped with ${code}`);
    // Measure the loudness first, then set it exactly to -14 LUFS. Saving as AAC can add a little to the peaks,
    // so check the finished file, and leave more room if a peak is over -1 dB.
    const out = path.join(dir, size === "tall" ? "sample-vertical.mp4" : "sample.mp4");
    for (const top of [-2.2, -3.2, -4.5]) {
      const log = await listen(raw, `loudnorm=I=-14:TP=${top}:LRA=11:print_format=json`);
      const m = JSON.parse(log.slice(log.lastIndexOf("{"), log.lastIndexOf("}") + 1));
      const level = `loudnorm=I=-14:TP=${top}:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`;
      ffmpeg("-i", silent, "-i", raw, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", `${level},aresample=48000`, "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", String(seconds), out);
      if (Number((await listen(out, "ebur128=peak=true")).match(/Peak:\s+(-?[\d.]+)/)[1]) <= -1) break;
      if (top === -4.5) throw new Error(`${film} ${size}: the sound has a peak over -1 dB. Make the loudest sound in its music quieter.`);
    }
    if (size === "wide") {
      await writeFile(path.join(dir, "poster.jpg"), await grab(page, poster));
      // A small moving picture for the gallery.
      const frames = path.join(temp, "frames");
      await rm(frames, { recursive: true, force: true });
      await mkdir(frames);
      ffmpeg("-i", silent, "-vf", `fps=${small ? 10 : 15},scale=${small ? 400 : 640}:-2:flags=lanczos`, path.join(frames, "%03d.png"));
      const list = readdirSync(frames).sort().map((f) => path.join(frames, f));
      // A light, silent version for the cards on the website.
      ffmpeg("-i", silent, "-an", "-vf", `fps=30,scale=${small ? 800 : 960}:-2:flags=lanczos`, "-c:v", "libx264", "-preset", "slow", "-crf", "27", "-maxrate", "900k", "-bufsize", "1800k", "-pix_fmt", "yuv420p", "-movflags", "+faststart", path.join(dir, "card.mp4"));
      execFileSync("img2webp", ["-loop", "0", "-lossy", "-q", small ? "50" : "62", "-m", "4", "-d", small ? "100" : "67", ...list, "-o", path.join(dir, "preview.webp")], { stdio: "ignore" });
    }
    // For the phone pages: a cover, and the first picture, which shows while the video loads.
    if (size === "tall") for (const [name, at] of [["poster", poster], ["start", 0]]) ffmpeg("-ss", String(at), "-i", silent, "-frames:v", "1", "-vf", "scale=540:-2", "-q:v", "4", path.join(dir, `${name}-vertical.jpg`));
    await page.close();
    console.log(`${film} ${size}: ${seconds}s in ${Math.round((Date.now() - began) / 1000)}s`);
  }
};

try {
  const wanted = args[0] === "all" ? all : args[0] === "stories" ? all.filter((f) => f.includes("/") && (mode !== "film" || existsSync(path.join(home(f), "sample.mp4")))) : all.filter((f) => short(f) === args[0] || short(f).startsWith(args[0] ?? "-"));
  if (!["look", "film", "pictures"].includes(mode) || !wanted.length) throw new Error(`Use: node kit/render.mjs look|film|pictures|play <style>\nStyles: ${all.join(", ")}`);
  for (const film of wanted) await (mode === "film" ? render(film) : mode === "pictures" ? pictures(film) : look(film, args.slice(1).map(Number)));
} finally {
  await browser.close();
  server.close();
}
