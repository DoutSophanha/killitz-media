// Language lessons: four short sentences that rhyme, a flat animal that acts them out, and every word with its meaning under it.
import { box, clamp, dot, ease, font, mix, move, signoff, spring } from "./util.js";

const TAU = Math.PI * 2, LONG = 2, BPM = 120;
export const shape = (x, color, path) => { x.beginPath(); path(x); x.fillStyle = color; x.fill(); };
export const oval = (x, px, py, a, b, color, turn = 0) => shape(x, color, (p) => p.ellipse(px, py, a, b, turn, 0, TAU));
export const thick = (x, points, width, color) => {
  Object.assign(x, { strokeStyle: color, lineWidth: width, lineCap: "round", lineJoin: "round" });
  x.beginPath();
  x.moveTo(...points[0]);
  if (points.length === 3) x.quadraticCurveTo(...points[1], ...points[2]);
  else points.slice(1).forEach((p) => x.lineTo(...p));
  x.stroke();
};
/** Draws something at a place, with its own size and turn. */
export const at = (x, px, py, size, f, turn = 0, flip = 1) => { x.save(); x.translate(px, py); x.rotate(turn); x.scale(size * flip, size); f(x); x.restore(); };
/** Up and down on every beat, from 0 to 1. */
export const beat = (t, per = 1) => Math.abs(Math.sin((t * BPM * per * Math.PI) / 60));

const EARS = {
  cat: (x, c) => { for (const s of [-1, 1]) { shape(x, c.fur, (p) => { p.moveTo(s * 168, -520); p.lineTo(s * 150, -712); p.quadraticCurveTo(s * 138, -726, s * 120, -712); p.lineTo(s * 20, -606); }); shape(x, c.soft, (p) => { p.moveTo(s * 138, -590); p.lineTo(s * 134, -672); p.lineTo(s * 74, -610); }); } },
  mouse: (x, c) => { for (const s of [-1, 1]) { dot(x, s * 158, -632, 92, c.fur); dot(x, s * 158, -632, 56, c.soft); } },
  hare: (x, c, p) => { for (const s of [-1, 1]) { const a = s * (0.12 + (p.ear ?? 0) * 0.3); at(x, s * 80, -590, 1, (q) => { oval(q, 0, -120, 48, 150, c.fur); oval(q, 0, -116, 24, 110, c.soft); }, a); } },
  frog: (x, c) => { for (const s of [-1, 1]) dot(x, s * 92, -612, 70, c.fur); },
  dog: (x, c) => { for (const s of [-1, 1]) oval(x, s * 180, -500, 46, 110, c.dark, s * -0.16); },
  duck: (x, c) => { for (const s of [-1, 0, 1]) thick(x, [[0, -600], [s * 12, -650], [s * 40, -672]], 26, c.fur); },
};
const FACE = {
  cat: (x, c) => { oval(x, 0, -398, 92, 56, c.pale); for (const s of [-1, 0, 1]) thick(x, [[s * 42, -612], [s * 38, -572]], 20, c.dark); for (const s of [-1, 1]) for (const k of [0, 1]) thick(x, [[s * 128, -412 + k * 28], [s * 196, -420 + k * 42]], 7, c.dark); oval(x, 0, -428, 19, 13, "#ff7f8e"); },
  mouse: (x, c) => { oval(x, 0, -396, 82, 52, c.pale); oval(x, 0, -430, 26, 20, "#ff7f8e"); for (const s of [-1, 1]) thick(x, [[s * 92, -402], [s * 190, -414]], 6, c.dark); },
  hare: (x, c, p) => { oval(x, 0, -392, 88, 56, c.pale); oval(x, 0, -424, 30 * (p.nose ?? 1), 23 * (p.nose ?? 1), "#ff6f86"); },
  frog: (x, c) => { oval(x, 0, -380, 128, 54, c.pale); for (const s of [-1, 1]) dot(x, s * 16, -432, 6, c.dark); },
  dog: (x, c) => { oval(x, 78, -492, 74, 84, c.dark); oval(x, 0, -396, 96, 62, c.pale); oval(x, 0, -432, 36, 25, "#33272a"); },
  duck: () => {},
};
/**
 * One animal, about 640 high, standing on 0, 0. `c` has kind, fur, dark, pale, soft, shirt, pants and shoes, and `on(x, p)` draws clothes on top.
 * Pose: hands [[x, y], [x, y]], look [x, y], mouth (smile, open, wow, flat, grin), hop, tip, walk (turns), shut (eyes, 0 to 1).
 */
export const animal = (x, c, p = {}) => {
  const { hands = [[-165, -190], [165, -190]], look = [0, 0], mouth = "smile", hop = 0, tip = 0, walk, shut = 0, squash = 0 } = p;
  x.save();
  oval(x, 0, 0, 170 - hop * 0.5, 20, "rgba(20,20,50,.16)");
  x.translate(0, -hop);
  x.scale(1 + squash * 0.06, 1 - squash * 0.06);
  for (const s of [-1, 1]) { const a = walk === undefined ? null : walk * TAU + (s > 0 ? Math.PI : 0), fx = a === null ? s * 62 : Math.sin(a) * 100, fy = a === null ? 0 : -Math.max(0, Math.cos(a)) * 62; thick(x, [[s * 52, -150], [fx, fy - 30]], 66, c.pants ?? c.fur); thick(x, [[fx, fy - 22], [fx + (a === null ? s * 24 : 34), fy - 22]], 44, c.shoes ?? c.dark); }
  x.rotate(tip);
  if (c.tail) c.tail(x, p);
  const arm = (s) => { const h = hands[s > 0 ? 1 : 0], from = [s * 92, -284]; thick(x, [from, [(from[0] + h[0]) / 2 + s * 34, (from[1] + h[1]) / 2 + 30], h], 56, c.shirt ?? c.fur); dot(x, h[0], h[1], 37, c.fur); };
  if (!p.front) { arm(-1); arm(1); }
  box(x, -124, -340, 248, 226, 76, c.shirt ?? c.fur);
  c.chest?.(x, p);
  EARS[c.kind](x, c, p);
  box(x, -172, -622, 344, 304, 108, c.fur);
  FACE[c.kind](x, c, p);
  const wide = c.kind === "frog" ? 92 : 74, high = c.kind === "frog" ? -606 : -500;
  for (const s of [-1, 1]) {
    if (shut > 0.6) { thick(x, [[s * wide - 36, high + 4], [s * wide, high - 24], [s * wide + 36, high + 4]], 13, "#2c2436"); continue; }
    dot(x, s * wide, high, 54, "#fff");
    dot(x, s * wide + clamp(look[0], -1, 1) * 22, high + clamp(look[1], -1, 1) * 22, 27, "#2c2436");
    dot(x, s * wide + clamp(look[0], -1, 1) * 22 + 9, high + clamp(look[1], -1, 1) * 22 - 10, 8, "#fff");
  }
  const my = c.kind === "duck" ? -412 : -386;
  if (c.kind === "duck") { const o = mouth === "open" || mouth === "wow" ? 26 : 4; oval(x, 0, my + o, 74, 26, "#e0701c"); oval(x, 0, my - 8, 88, 30, "#ff9a2e"); } else if (mouth === "open" || mouth === "wow") { oval(x, 0, my + 12, mouth === "wow" ? 24 : 42, 27, "#7d2338"); oval(x, 0, my + 26, mouth === "wow" ? 13 : 25, 11, "#ff7f8e"); } else if (mouth === "grin") { shape(x, "#fff", (q) => { q.moveTo(-66, my - 8); q.quadraticCurveTo(0, my + 74, 66, my - 8); q.closePath(); }); thick(x, [[-66, my - 8], [0, my + 66], [66, my - 8]], 9, "#2c2436"); thick(x, [[-66, my - 8], [66, my - 8]], 9, "#2c2436"); } else thick(x, [[-30, my], [0, my + (mouth === "flat" ? 0 : 28)], [30, my]], 10, "#2c2436");
  c.on?.(x, p);
  if (p.front) { arm(-1); arm(1); }
  p.hold?.(x);
  x.restore();
};

/** The words of one sentence: [word, meaning] pairs. A word without a meaning stands alone. */
const sentence = (ctx, env, list, t, { y, size, family, track, deep = 0, note = 0.47, edge = 0.17, ink = "#25203a" }) => {
  const small = size * note, low = size * (0.36 + deep), gap = size * 0.34, max = env.W * (env.tall ? 0.9 : 0.94), face = `${family}`;
  const parts = list.map(([word, means], i) => { font(ctx, size, 800, face, track); const a = ctx.measureText(word).width; font(ctx, small, 600, face, 0); const b = means ? ctx.measureText(means).width + small * 1.1 : 0; return { word, means, i, a, b, w: Math.max(a, b) }; });
  const all = parts.reduce((n, p) => n + p.w + gap, -gap), many = Math.ceil(all / max), rows = [[]];
  let wide = 0;
  for (const p of parts) { if (rows.at(-1).length && (wide + p.w > max || (many > rows.length && wide > all / many - p.w * 0.4))) { rows.push([]); wide = 0; } rows.at(-1).push(p); wide += p.w + gap; }
  const step = Math.min(0.24, 1.15 / list.length);
  rows.forEach((row, r) => {
    let left = env.W / 2 - (row.reduce((n, p) => n + p.w + gap, -gap)) / 2;
    for (const p of row) {
      const k = spring(t, 0.06 + p.i * step, 13, 0.3), cx = left + p.w / 2, cy = y + r * size * (1.98 + deep * 1.5 + (note - 0.47) * 1.6);
      left += p.w + gap;
      if (k <= 0) continue;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(mix(0.5, 1, k), mix(0.5, 1, k));
      ctx.globalAlpha = clamp(k * 2);
      Object.assign(ctx, { textAlign: "center", textBaseline: "alphabetic", lineJoin: "round" });
      if (p.means) { box(ctx, -p.b / 2, low, p.b, small * 1.62, small * 0.5, "#fff"); font(ctx, small, 600, face, 0); ctx.fillStyle = ink; ctx.fillText(p.means, 0, low + small * (note > 0.5 ? 1.02 : 1.15)); }
      font(ctx, size, 800, face, track);
      ctx.strokeStyle = deep ? "#fff" : ink; ctx.lineWidth = size * edge; ctx.strokeText(p.word, 0, 0);
      if (deep) { ctx.strokeStyle = ink; ctx.lineWidth = size * 0.035; ctx.strokeText(p.word, 0, 0); }
      ctx.fillStyle = deep ? ink : "#fff"; ctx.fillText(p.word, 0, 0);
      ctx.restore();
    }
  });
};

/**
 * A lesson of 10 seconds: four scenes of 2 seconds and an end with the rhyming words.
 * scenes: [{ say: [[word, meaning]…], back, floor, draw(x, t, sub) }]. `end`: { back, floor, words, draw }. `deep`, `note` and `edge` are for letters that go far below the line, such as Khmer: more room, bigger meanings, and with `deep` dark letters with a white edge, because thin letters are easier to read that way. In `draw`, 0, 0 is the middle of the floor.
 */
export const lesson = ({ line, scenes, end, key = 48, family = "Geist, 'Khmer Sangam MN', 'Noto Sans Khmer'", track = -0.02, poster = 3.6, deep, note, edge }) => {
  const stop = scenes.length * LONG, all = [...scenes, { ...end, last: true }];
  return {
    line, seconds: stop + 2, fps: 30, small: true, rate: 3, bpm: BPM, poster, grain: 0.008,
    music: (m) => {
      const chords = [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14], [0, 4, 7]];
      chords.forEach((c, i) => {
        const b = i * 4, n = c.map((v) => v + key);
        m.every(b, b + 4, 1, (q, j) => { m.kick(q, j % 2 ? 0.45 : 0.75); j % 2 && m.snap(q, 0.7); m.bass(q, n[0] - 12 + (j === 3 ? 7 : 0), 0.35, 0.75); m.hat(q + 0.5, 0.55); });
        m.every(b + 0.5, b + 4, 1, (q) => n.forEach((v) => m.keys(q, v + 12, 0.34, 0.25)));
        if (i) m.whoosh(b, 0.5, 0.25);
      });
      scenes.forEach(({ say }, i) => say.forEach((p, j) => p[1] && m.pop(i * 4 + (0.08 + j * Math.min(0.24, 1.15 / say.length)) * 2, 0.95, 72 + [0, 2, 4, 7, 9, 12][j % 6])));
      m.roll(stop * 2, [0, 4, 7, 12].map((v) => v + key + 24), "bell", 0.7, 0.12);
    },
    make: (env) => {
      const { W, H, tall } = env, floor = tall ? 1590 : 985, size = tall ? 1.1 : 0.8;
      const scene = (ctx, s, t, sub) => {
        ctx.fillStyle = s.back;
        ctx.fillRect(0, 0, W, H);
        const low = s.last ? (tall ? 1390 : 915) : floor, big = s.last ? (tall ? 0.9 : 0.66) : size;
        ctx.fillStyle = s.floor;
        ctx.fillRect(0, low - 70 * big, W, H);
        ctx.save();
        ctx.translate(W / 2, low);
        ctx.scale(big, big);
        s.draw(ctx, t, sub, tall);
        ctx.restore();
        if (!s.last) return sentence(ctx, env, s.say, t, { y: tall ? 310 : 150, size: tall ? 104 : 96, family, track, deep, note, edge });
        ctx.save();
        Object.assign(ctx, { textAlign: "center", lineJoin: "round" });
        font(ctx, tall ? 84 : 78, 800, "Geist", -0.03);
        const k = move(t, 0.02, 0.4, ease.out);
        ctx.globalAlpha = k; ctx.fillStyle = "#25203a";
        ctx.fillText(line, W / 2, (tall ? 260 : 120) + (1 - k) * 24);
        ctx.restore();
        sentence(ctx, env, s.words, t - 0.2, { y: tall ? 410 : 250, size: tall ? 92 : 78, family, track, deep, note, edge });
        signoff(ctx, env, t, 0.45, "#25203a");
      };
      return (ctx, t, sub) => {
        const i = Math.min(all.length - 1, Math.floor(t / LONG)), u = t - i * LONG, k = ease.soft(clamp(u / 0.28));
        if (i && k < 1) {
          scene(ctx, all[i - 1], LONG + u, sub);
          ctx.beginPath();
          ctx.arc(W / 2, H * 0.6, k * Math.hypot(W, H) * 0.72, 0, TAU);
          ctx.clip();
        }
        scene(ctx, all[i], u, sub);
      };
    },
  };
};
