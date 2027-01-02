// Parts for documentary clips: printed pages, a marker, a red pen, lamp light, dust, film bars and a name line.
import { clamp, dot, ease, font, mix, move, rand, span } from "./util.js";
import { lay, piece, rect, torn } from "./paper.js";

/** The camera flies through stops of [time, x, y, zoom, turn], soft in and soft out. */
export const fly = (ctx, W, H, t, stops) => {
  let i = stops.findIndex((s) => s[0] > t);
  if (i < 0) i = stops.length;
  const a = stops[Math.max(0, i - 1)], b = stops[Math.min(stops.length - 1, i)], k = a === b ? 0 : ease.inOut(span(t, a[0], b[0])), [, x, y, z, turn = 0] = a.map((v, n) => mix(v, b[n] ?? 0, k));
  ctx.translate(W / 2, H / 2);
  ctx.rotate(turn);
  ctx.scale(z, z);
  ctx.translate(-x, -y);
};
/** One sheet of paper with print on it. `f(x, w, h)` draws from the middle. */
export const page = (w, h, f, { color = "#f4eee0", n = 1, rough = 0.7, high = 1.2, sharp = 1.6 } = {}) => piece(w + 120, h + 120, (x) => {
  const edge = torn(rect(w, h), n, rough);
  lay(x, edge, color, { high });
  x.save();
  x.clip(edge);
  f(x, w, h);
  x.restore();
}, sharp);
/** Rows of real text from the left. Gives back the width of every row, so a marker can find its words. */
export const rows = (x, list, left, top, size, { ink = "#26221d", family = "Fraunces", weight = 500, lead = 1.5, track = -0.01 } = {}) => {
  font(x, size, weight, family, track);
  x.fillStyle = ink;
  x.textAlign = "left";
  x.textBaseline = "alphabetic";
  return list.map((row, i) => { x.fillText(row, left, top + i * size * lead); return x.measureText(row).width; });
};
/** A marker that goes over words while k goes from 0 to 1. y is the middle of the words. */
export const marker = (ctx, x, y, w, h, k, color = "#ffe04a") => {
  if (k <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 6, y - h * 0.48);
  ctx.lineTo(x + w * k + 4, y - h * 0.54);
  ctx.lineTo(x + w * k - 4, y + h * 0.46);
  ctx.lineTo(x - 2, y + h * 0.52);
  ctx.fill();
  ctx.restore();
};
/** A ring drawn by hand with a pen. */
export const ring = (ctx, x, y, rx, ry, k, color = "#e0372b", width = 9) => {
  if (k <= 0) return;
  ctx.save();
  Object.assign(ctx, { strokeStyle: color, lineWidth: width, lineCap: "round" });
  ctx.beginPath();
  for (let i = 0; i <= 60 * k; i++) { const a = -2.2 + (i / 60) * 6.9, r = 1 + (i / 60) * 0.09; ctx[i ? "lineTo" : "moveTo"](x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r); }
  ctx.stroke();
  ctx.restore();
};
/** Everything is dark except a round pool of light. */
export const pool = (ctx, W, H, x, y, r, dark = 0.92, rgb = "6,5,8") => {
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r);
  g.addColorStop(0, `rgba(${rgb},0)`);
  g.addColorStop(0.55, `rgba(${rgb},${dark * 0.5})`);
  g.addColorStop(1, `rgba(${rgb},${dark})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
};
/** Makes the top quiet for the words, and the bottom for the logo. */
export const calm = (ctx, W, H, k, rgb = "6,5,8", a = 0.9) => {
  if (k <= 0) return;
  for (const [from, to, s] of [[0, H * 0.46, a], [H, H * 0.78, a * 0.8]]) {
    const g = ctx.createLinearGradient(0, from, 0, to);
    g.addColorStop(0, `rgba(${rgb},${s * k})`);
    g.addColorStop(0.5, `rgba(${rgb},${s * k * 0.72})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, Math.min(from, to), W, Math.abs(to - from));
  }
};
/** Dust that floats in the light. */
export const dust = (ctx, W, H, t, n = 50, rgb = "255,236,200", a = 0.5) => {
  for (let i = 0; i < n; i++) { const z = 0.4 + rand(i * 3) * 1.2; dot(ctx, (rand(i) * W + t * 22 * z + Math.sin(t + i) * 14) % W, (((rand(i * 7) * H - t * 16 * z) % H) + H) % H, 1.4 + z * 2.2, `rgba(${rgb},${a * (0.25 + 0.5 * rand(i * 5)) * (0.7 + 0.3 * Math.sin(t * 2 + i))})`); }
};
/** Black bars like in the cinema. */
export const bars = (ctx, W, H, k = 1, size = 0.09) => {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, W, H * size * k);
  ctx.fillRect(0, H - H * size * k, W, H * size * k + 1);
};
/** Name and job in the corner, as in an interview. */
export const nameline = (ctx, t, at, out, x, y, name, job, color = "#fff", accent = "#ff9d4a", size = 54) => {
  const k = move(t, at, at + 0.5) * (1 - span(t, out, out + 0.2));
  if (k <= 0) return;
  ctx.save();
  ctx.globalAlpha = k;
  ctx.fillStyle = accent;
  ctx.fillRect(x, y - size * 0.95, 7, size * 2 * k);
  const go = (1 - k) * -40;
  font(ctx, size, 650);
  Object.assign(ctx, { fillStyle: color, textAlign: "left", textBaseline: "alphabetic", shadowColor: "rgba(0,0,0,.4)", shadowBlur: 16 });
  ctx.fillText(name, x + 30 + go, y - size * 0.08);
  font(ctx, size * 0.6, 450, "Geist", -0.01);
  ctx.globalAlpha = k * 0.85;
  ctx.fillText(job, x + 30 + go, y + size * 0.78);
  ctx.restore();
};
/** One row of subtitle, word by word. `list` is [word, time]. */
export const subtitle = (ctx, t, list, x, y, size, color = "#fff", accent = "#ffc14a") => {
  font(ctx, size, 600);
  const gap = size * 0.27, w = list.map(([s]) => ctx.measureText(s).width), all = w.reduce((a, b) => a + b + gap, -gap);
  let left = x - all / 2;
  list.forEach(([s, at], i) => {
    ctx.save();
    ctx.globalAlpha = clamp((t - at) * 14);
    const now = t >= at && t < (list[i + 1]?.[1] ?? at + 0.5);
    Object.assign(ctx, { fillStyle: now ? accent : color, textAlign: "left", textBaseline: "alphabetic" });
    ctx.fillText(s, left, y);
    ctx.restore();
    left += w[i] + gap;
  });
};
/** Words as they are spoken, for a whole film: one row on a wide picture, big short rows on a phone. `parts` is a list of sentences of [word, time]. */
export const spoken = (ctx, env, t, parts, { end = 3.8, color, accent = "#ffd84a", shade = "rgba(40,20,10,.85)" } = {}) => {
  if (t >= end) return;
  const size = env.tall ? 108 : 74, rows = [];
  font(ctx, size, 600);
  for (const part of parts) { let row = []; for (const w of part) { if (row.length && ctx.measureText([...row, w].map((q) => q[0]).join(" ")).width > (env.tall ? 860 : 1600)) { rows.push(row); row = []; } row.push(w); } rows.push(row); }
  const now = rows.filter((r) => t >= r[0][1] - 0.02).at(-1);
  if (!now) return;
  ctx.save();
  Object.assign(ctx, { shadowColor: shade, shadowBlur: 20 });
  const strokes = ctx.fillText;
  // A dark edge around every word, so the words stay clear on sand, sky and grass.
  ctx.fillText = (...a) => { Object.assign(ctx, { strokeStyle: "#1d1424", lineWidth: size * 0.15, lineJoin: "round" }); ctx.strokeText(...a); strokes.apply(ctx, a); };
  subtitle(ctx, t, now, env.W / 2, env.H * (env.tall ? 0.8 : 0.93), size, color, accent);
  delete ctx.fillText;
  ctx.restore();
};
