// Real-looking paper: torn edges, printed dots, shadows, tape. Every piece is made once and then moved around.
import { clamp, font, mix, rand } from "./util.js";

/** A canvas with its middle at 0, 0. `f` draws on it. Use `show` to place it. */
export const piece = (w, h, f, sharp = 1) => {
  const c = Object.assign(document.createElement("canvas"), { width: Math.ceil(w * sharp), height: Math.ceil(h * sharp) }), x = c.getContext("2d");
  x.scale(sharp, sharp);
  x.translate(w / 2, h / 2);
  f(x, w, h);
  return Object.assign(c, { w, h });
};
export const show = (ctx, p, x = 0, y = 0, turn = 0, size = 1, tall = size) => {
  if (!size) return;
  ctx.save();
  ctx.translate(x, y);
  if (turn) ctx.rotate(turn);
  ctx.scale(size, tall);
  ctx.drawImage(p, -p.w / 2, -p.h / 2, p.w, p.h);
  ctx.restore();
};
/** A closed line through points, with small bumps, like paper torn by hand. Bumps of 0 give a scissor cut. */
export const torn = (points, n = 1, rough = 5, step = 9) => {
  const p = new Path2D();
  let k = 0;
  points.forEach(([ax, ay], i) => {
    const [bx, by] = points[(i + 1) % points.length], l = Math.hypot(bx - ax, by - ay), m = Math.max(1, Math.round(l / step)), nx = (by - ay) / (l || 1), ny = (ax - bx) / (l || 1);
    for (let j = 0; j < m; j++, k++) {
      const u = j / m, wave = (Math.sin(k * 0.31 + n * 5) + Math.sin(k * 0.13 + n * 9) * 1.4) * rough * 0.7 + (rand(k * 1.7 + n * 31) - 0.5) * rough * 1.3, d = j ? wave : 0;
      p[k ? "lineTo" : "moveTo"](mix(ax, bx, u) + nx * d, mix(ay, by, u) + ny * d);
    }
  });
  p.closePath();
  return p;
};
export const rect = (w, h, x = 0, y = 0) => [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]];
/** Lays one piece of paper down: far shadow, near shadow, color, light edge. */
export const lay = (x, path, color, { high = 1, edge = "rgba(255,255,255,.35)", shade = "30,20,15" } = {}) => {
  x.save();
  x.fillStyle = color;
  Object.assign(x, { shadowColor: `rgba(${shade},.3)`, shadowBlur: 26 * high, shadowOffsetX: 4 * high, shadowOffsetY: 13 * high });
  if (high) x.fill(path);
  Object.assign(x, { shadowColor: `rgba(${shade},.34)`, shadowBlur: 4, shadowOffsetX: 1, shadowOffsetY: 3 });
  x.fill(path);
  x.restore();
  if (edge) {
    x.save();
    x.clip(path);
    x.strokeStyle = edge;
    x.lineWidth = 3;
    x.stroke(path);
    x.restore();
  }
};
/** Colored paper that was torn: the white inside of the paper shows along the edge. */
export const scrap = (x, points, color, n = 1, { rough = 6, white = 7, high = 1, inside } = {}) => {
  lay(x, torn(points, n, rough), "#fbf7ee", { high, edge: null });
  const mx = points.reduce((a, p) => a + p[0], 0) / points.length, my = points.reduce((a, p) => a + p[1], 0) / points.length;
  const inner = torn(points.map(([a, b]) => { const l = Math.hypot(a - mx, b - my) || 1; return [a - ((a - mx) / l) * white, b - ((b - my) / l) * white]; }), n + 3, rough * 0.9);
  x.save();
  x.clip(inner);
  x.fillStyle = color;
  x.fill(inner);
  inside?.(x);
  x.restore();
};
/** Turns a grey drawing into printed dots, like a photo in an old magazine. Keeps its outline. */
export const printed = (src, { cell = 5, ink = "#1c1a1d", paper = "#efe8da", turn = 0.5 } = {}) => {
  const { width: w, height: h } = src, data = src.getContext("2d").getImageData(0, 0, w, h).data;
  const c = Object.assign(document.createElement("canvas"), { width: w, height: h }), x = c.getContext("2d"), cos = Math.cos(turn), sin = Math.sin(turn), r = Math.hypot(w, h) / 2;
  x.fillStyle = paper;
  x.fillRect(0, 0, w, h);
  x.fillStyle = ink;
  x.beginPath();
  for (let v = -r; v < r; v += cell) for (let u = -r; u < r; u += cell) {
    const px = w / 2 + u * cos - v * sin, py = h / 2 + u * sin + v * cos, i = (Math.round(py) * w + Math.round(px)) * 4;
    if (px < 0 || py < 0 || px >= w || py >= h || !data[i + 3]) continue;
    const dark = 1 - (data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255, s = cell * 0.74 * Math.sqrt(clamp(dark));
    if (s > 0.4) { x.moveTo(px + s, py); x.arc(px, py, s, 0, 7); }
  }
  x.fill();
  x.globalCompositeOperation = "destination-in";
  x.drawImage(src, 0, 0);
  return Object.assign(c, { w: src.w, h: src.h });
};
/** Cuts a picture out with scissors: a white border around it, and a shadow. */
export const sticker = (src, border = 6, high = 0.8, color = "#fbf7ee") => {
  const m = border + 40, sharp = src.width / src.w;
  return piece(src.w + m * 2, src.h + m * 2, (x) => {
    const back = piece(src.w + m * 2, src.h + m * 2, (b) => {
      for (let i = 0; i < 28; i++) b.drawImage(src, -src.w / 2 + Math.cos(i * 0.2244) * border, -src.h / 2 + Math.sin(i * 0.2244) * border, src.w, src.h);
      b.globalCompositeOperation = "source-in";
      b.fillStyle = color;
      b.fillRect(-src.w, -src.h, src.w * 2, src.h * 2);
    }, sharp);
    x.save();
    Object.assign(x, { shadowColor: "rgba(30,20,15,.42)", shadowBlur: 20 * high * sharp, shadowOffsetX: 4 * high * sharp, shadowOffsetY: 10 * high * sharp });
    x.drawImage(back, -back.w / 2, -back.h / 2, back.w, back.h);
    x.restore();
    x.drawImage(src, -src.w / 2, -src.h / 2, src.w, src.h);
  }, sharp);
};
export const tape = (x, px, py, w, h, turn, color = "rgba(250,226,150,.72)") => {
  x.save();
  x.translate(px, py);
  x.rotate(turn);
  lay(x, torn(rect(w, h), px + py, 1.5, 5), color, { high: 0.1, edge: null });
  x.restore();
};
/** Rows of made-up news text: words without letters. */
export const news = (x, w, h, size = 9, ink = "rgba(40,36,34,.62)", n = 1) => {
  x.fillStyle = ink;
  const cols = Math.max(1, Math.round(w / 190)), cw = w / cols;
  for (let c = 0; c < cols; c++) for (let y = -h / 2 + size, r = 0; y < h / 2; y += size * 1.75, r++) for (let a = 0, i = 0; a < cw - 26; i++) {
    const l = Math.min(cw - 26 - a, 8 + rand(n + c * 91 + r * 13 + i * 3) * 30);
    if (!(r % 9 === 8)) x.fillRect(-w / 2 + c * cw + a, y, l, size * 0.62);
    a += l + 5;
  }
};
/** The grain that lies over every picture made of paper. */
export const grain = (W, H, strong = 46, hairs = 2600) => {
  const c = Object.assign(document.createElement("canvas"), { width: W, height: H }), x = c.getContext("2d"), d = x.createImageData(W, H);
  for (let i = 0; i < W * H; i++) { const v = 128 + (rand(i * 0.37) - 0.5) * strong; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; }
  x.putImageData(d, 0, 0);
  x.lineWidth = 1.1;
  for (let i = 0; i < hairs; i++) {
    const px = rand(i) * W, py = rand(i + 0.5) * H, a = rand(i + 0.2) * 6.3, l = 8 + rand(i + 0.7) * 26;
    x.strokeStyle = rand(i + 0.9) > 0.5 ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.14)";
    x.beginPath();
    x.moveTo(px, py);
    x.quadraticCurveTo(px + Math.cos(a) * l * 0.5 + 3, py + Math.sin(a) * l * 0.5, px + Math.cos(a) * l, py + Math.sin(a) * l);
    x.stroke();
  }
  return c;
};
export const overlay = (ctx, g, alpha = 0.6) => {
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = alpha;
  ctx.drawImage(g, 0, 0);
  ctx.restore();
};
/** A caption on its own strip of torn paper. Draw it with `show`. */
export const strip = (text, size, { back = "#fffaf0", color = "#1c1a1d", family = "Fraunces", track = -0.02, n = 1, rough = 4 } = {}) => {
  const probe = document.createElement("canvas").getContext("2d"), lines = text.split("\n");
  font(probe, size, 600, family, track);
  const w = Math.max(...lines.map((l) => probe.measureText(l).width)) + size * 1.3, h = size * (lines.length * 1.1 + 0.62);
  return piece(w + 90, h + 90, (x) => {
    scrap(x, [[-w / 2, -h / 2 + 5], [w / 2, -h / 2 - 4], [w / 2 - 5, h / 2 - 3], [-w / 2 + 6, h / 2 + 5]], back, n, { rough, white: 5, high: 0.7 });
    font(x, size, 600, family, track);
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillStyle = color;
    lines.forEach((l, i) => x.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.1 + size * 0.04));
  });
};
/** Hands move paper 12 times a second. */
export const step = (t, fps = 12) => Math.floor(t * fps + 1e-6) / fps;
/** A tiny nudge that changes with every step, because no hand puts a thing back in exactly the same place. */
export const nudge = (t, n, size = 1) => { const k = Math.round(t * 12); return [(rand(k * 3.1 + n * 17) - 0.5) * 2.4 * size, (rand(k * 5.3 + n * 29) - 0.5) * 2.4 * size, (rand(k * 7.7 + n * 11) - 0.5) * 0.008 * size]; };
