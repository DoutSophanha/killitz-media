// node kit/sheet.mjs <out> <story> <story> ... : five moments of every story, wide and tall, in work/<out>.jpg. One browser for all of them.
import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { chromium } from "playwright-core";
import { findChrome } from "./chrome.mjs";
process.chdir(new URL("..", import.meta.url).pathname.replaceAll("%20", " "));
const [out, ...ids] = process.argv.slice(2), dir = `work/sheet-${out}`, types = { js: "text/javascript", html: "text/html", json: "application/json", woff2: "font/woff2" };
const server = createServer((q, r) => { try { const u = decodeURIComponent(q.url.split("?")[0]), f = u === "/" ? "kit/index.html" : `.${u}`; const d = readFileSync(f); r.writeHead(200, { "content-type": types[f.split(".").at(-1)] ?? "application/octet-stream" }).end(d); } catch { r.writeHead(404).end(); } });
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const b = await chromium.launch({ executablePath: findChrome(), args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] });
rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
const rows = [], times = (process.env.T ?? "0.4,1.7,3,4.3,5.6").split(",").map(Number);
for (const id of ids) {
  for (const tall of process.env.WIDE ? [0] : [0, 1]) {
    const p = await b.newPage(); p.on("pageerror", (e) => console.log(id, e.message)); p.on("console", (m) => ["error", "warning"].includes(m.type()) && !/404|GPU stall/.test(m.text()) && console.log(id, m.text().slice(0, 200)));
    await p.goto(`http://127.0.0.1:${server.address().port}/?film=stories/${id}&samples=1${tall ? "&tall" : ""}`);
    try { await p.waitForFunction(() => document.title === "ready", null, { timeout: 15000 }); for (const [i, t] of times.entries()) writeFileSync(`${dir}/${id}-${tall}-${i}.jpg`, Buffer.from(await p.evaluate((x) => window.picture(x), t), "base64")); } catch (e) { console.log(id, "failed", e.message.slice(0, 200)); }
    await p.close();
  }
  if (process.env.WIDE) { try { execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", "1", "-i", `${dir}/${id}-0-%d.jpg`, "-vf", `scale=-2:270,tile=${times.length}x1:padding=4`, "-frames:v", "1", `${dir}/row-${id}.png`]); rows.push(`${dir}/row-${id}.png`); } catch { } continue; }
  try { execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...[0, 1].flatMap((k) => ["-framerate", "1", "-i", `${dir}/${id}-${k}-%d.jpg`]), "-filter_complex", `[0]scale=-2:190,tile=${times.length}x1:padding=4[a];[1]scale=-2:190,tile=${times.length}x1:padding=4[c];[a][c]hstack`, "-frames:v", "1", `${dir}/row-${id}.png`]); rows.push(`${dir}/row-${id}.png`); } catch { }
}
await b.close(); server.close();
execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...rows.flatMap((r) => ["-i", r]), ...(rows.length > 1 ? ["-filter_complex", `vstack=inputs=${rows.length}`] : []), "-frames:v", "1", "-q:v", "3", `work/${out}.jpg`]);
console.log(rows.length, "rows");
