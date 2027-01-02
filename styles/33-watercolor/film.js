// Watercolor: a quiet story painted with water and a few colors. Sample: Reedhouse, a made-up restaurant on a river.
import { clamp, ease, mix, rand, signoff, span, words } from "../../kit/util.js";
import { grain, overlay, piece } from "../../kit/paper.js";

const PAPER = "#fbf6ea", INK = "#22405a";

/** Makes the edge of a shape uneven, the way water runs on rough paper. */
const rough = (pts, much, rounds, seed) => {
  let p = pts;
  for (let r = 0; r < rounds; r++) p = p.flatMap((a, i) => { const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = (rand(seed + i * 3.7 + r * 91) - 0.5) * much * l * 2; return [a, [(a[0] + b[0]) / 2 - ((b[1] - a[1]) / (l || 1)) * k, (a[1] + b[1]) / 2 + ((b[0] - a[0]) / (l || 1)) * k]]; });
  return p;
};
const trace = (q, p) => { q.beginPath(); p.forEach(([x, y], i) => q[i ? "lineTo" : "moveTo"](x, y)); q.closePath(); };
const oval = (x, y, rx, ry = rx, n = 14, turn = 0) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283, u = Math.cos(a) * rx, v = Math.sin(a) * ry; return [x + u * Math.cos(turn) - v * Math.sin(turn), y + u * Math.sin(turn) + v * Math.cos(turn)]; });
/** One wash of paint: many thin layers, a darker rim where the water dried, and a few pale blooms. `body` hides what is behind it. */
const wash = (q, pts, color, { a = 0.75, much = 0.09, seed = 1, rim = 0.35, body = 1, bloom = 3 } = {}) => {
  const base = rough(pts, much, 3, seed), xs = base.map((p) => p[0]), ys = base.map((p) => p[1]), x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys), size = Math.max(x2 - x1, y2 - y1);
  if (body) { q.fillStyle = PAPER; q.globalAlpha = body; trace(q, base); q.fill(); }
  q.fillStyle = color;
  q.globalAlpha = 1 - (1 - a) ** (1 / 7);
  for (let i = 0; i < 7; i++) { trace(q, rough(base, much * 0.55, 1, seed + i * 17)); q.fill(); }
  q.save();
  trace(q, base);
  q.clip();
  for (let i = 0; i < bloom * 2; i++) { const x = mix(x1, x2, rand(seed + i * 5.3)), y = mix(y1, y2, rand(seed * 2 + i * 7.9)), r = size * (0.14 + rand(seed + i) * 0.24), g = q.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, i % 2 ? color : PAPER); g.addColorStop(0.75, i % 2 ? color : PAPER); g.addColorStop(1, "rgba(255,255,255,0)"); q.globalAlpha = i % 2 ? 0.13 : 0.15; q.fillStyle = g; q.fillRect(x1, y1, x2 - x1, y2 - y1); }
  q.globalAlpha = rim;
  q.strokeStyle = color;
  q.lineWidth = Math.max(2.5, size * 0.012);
  trace(q, base);
  q.stroke();
  q.restore();
  q.globalAlpha = 1;
};
/** A brush stroke that is thick in the middle and thin at the ends. */
const brush = (q, pts, w, color, a = 0.85, seed = 1) => { const n = pts.length, left = [], right = []; pts.forEach(([x, y], i) => { const p = pts[Math.max(0, i - 1)], r = pts[Math.min(n - 1, i + 1)], l = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, k = (w / 2) * (0.35 + 0.65 * Math.sin(((i + 0.5) / n) * Math.PI)); left.push([x - ((r[1] - p[1]) / l) * k, y + ((r[0] - p[0]) / l) * k]); right.unshift([x + ((r[1] - p[1]) / l) * k, y - ((r[0] - p[0]) / l) * k]); }); wash(q, left.concat(right), color, { a, much: 0.04, seed, bloom: 0, body: 0.5, rim: 0.25 }); };

export default {
  seconds: 15,
  bpm: 76,
  poster: 7.5,
  grain: 0.008,
  make: (env) => {
    const { W, H, tall, cx } = env, paper = grain(W, H, 60, 2600), wide = W + 400, line = tall ? 1010 : 640, k = tall ? 1.18 : 1.05;
    // ---- Painted once ----
    const sky = (top, mid, low, seed) => piece(wide, H + 100, (q, w, h) => { q.fillStyle = PAPER; q.fillRect(-w / 2, -h / 2, w, h); const y0 = -h / 2; for (let i = 0; i < 26; i++) { const v = rand(seed + i * 2.3), y = y0 + v * (line + 70), r = w * (0.16 + rand(seed + i) * 0.2), c = v < 0.36 ? top : v < 0.7 ? mid : low; wash(q, oval(mix(-w / 2, w / 2, rand(seed + i * 9.1)), y, r, r * (tall ? 0.46 : 0.3), 12), c, { a: 0.26, much: 0.16, seed: seed + i, body: 0, rim: 0.05, bloom: 1 }); } });
    const ridge = (color, h, seed, a = 0.7) => piece(wide, 620, (q, w) => { const p = []; for (let u = -w / 2 - 40; u <= w / 2 + 40; u += 90) p.push([u, 290 - h * (0.5 + 0.32 * Math.sin(u * 0.0042 + seed) + 0.18 * Math.sin(u * 0.011 + seed * 3))]); wash(q, [...p, [w / 2 + 60, 300], [-w / 2 - 60, 300]], color, { a, seed, body: 0.5, much: 0.07 }); });
    const river = (c1, c2, seed) => piece(wide, H - line + 160, (q, w, h) => { q.fillStyle = PAPER; q.fillRect(-w / 2, -h / 2 + 20, w, h); wash(q, [[-w / 2 - 30, -h / 2 + 16], [0, -h / 2 + 20], [w / 2 + 30, -h / 2 + 16], [w / 2 + 30, h / 2 + 30], [-w / 2 - 30, h / 2 + 30]], c1, { a: 0.5, much: 0.006, seed, rim: 0.2, bloom: 5 }); for (let i = 0; i < 24; i++) { const v = rand(seed + i * 3.1), y = mix(-h / 2 + 50, h / 2, v), l = mix(90, 420, v) * (0.6 + rand(i) * 0.7), x = mix(-w / 2, w / 2, rand(seed + i * 7)); wash(q, oval(x, y, l, mix(6, 24, v), 12), i % 3 ? c2 : PAPER, { a: 0.35, much: 0.06, seed: i, body: 0, rim: 0.12, bloom: 0 }); } });
    const palm = (h, color, seed) => piece(h * 1.1, h * 1.25, (q) => { const y = h * 0.6, bend = (rand(seed) - 0.5) * h * 0.16; brush(q, [[0, y], [bend * 0.4, y - h * 0.3], [bend, y - h * 0.68]], h * 0.05, "#6f5a50", 0.8, seed); for (let i = 0; i < 13; i++) { const a = -3.5 + (i / 12) * 3.9, r = h * (0.27 + rand(seed + i) * 0.08); brush(q, [[bend, y - h * 0.68], [bend + Math.cos(a) * r * 0.6, y - h * 0.7 + Math.sin(a) * r * 0.66], [bend + Math.cos(a) * r, y - h * 0.66 + Math.sin(a) * r * 0.8]], h * 0.06, color, 0.75, seed + i); } });
    const reeds = (w, h, color, seed) => piece(w, h * 1.2, (q) => { for (let i = 0; i < w / 15; i++) { const x = (rand(seed + i * 1.9) - 0.5) * w * 0.9, l = h * (0.45 + rand(seed + i) * 0.55), b = (rand(i * 3 + seed) - 0.5) * 130; brush(q, [[x, h * 0.6], [x + b * 0.25, h * 0.6 - l * 0.6], [x + b, h * 0.6 - l]], 13, i % 3 ? color : "#8ba36b", 0.7, i); if (i % 5 === 0) brush(q, [[x + b * 0.9, h * 0.6 - l - 50], [x + b, h * 0.6 - l + 20]], 22, "#8a5a3c", 0.85, i); } });
    const dawn = sky("#9cc3d9", "#f6c9ae", "#fbdc9d", 3), dusk = sky("#4c5f9a", "#c9749a", "#f59a62", 40);
    const day = { ridges: [ridge("#a9bfd0", 330, 1, 0.6), ridge("#7fa39f", 210, 4, 0.7)], water: river("#8fbccb", "#4f8ea6", 5) }, night = { ridges: [ridge("#8c75ab", 330, 1, 0.65), ridge("#54527f", 210, 4, 0.78)], water: river("#7b78b0", "#434a86", 9) };
    const sun = piece(300, 300, (q) => wash(q, oval(0, 0, 84), "#f2703d", { a: 0.72, much: 0.05, seed: 8 })), moon = piece(300, 300, (q) => wash(q, oval(0, 0, 66), "#ffe6a8", { a: 0.9, much: 0.05, seed: 5 }));
    const palms = [palm(430, "#4f7d5e", 2), palm(330, "#6b9370", 6), palm(480, "#3f4a70", 9), palm(340, "#4c5480", 4)];
    const grass = [reeds(820, tall ? 430 : 330, "#587f52", 3), reeds(700, tall ? 360 : 280, "#45694c", 11), reeds(820, tall ? 430 : 330, "#39446b", 3)];

    const hull = piece(760, 220, (q) => { wash(q, [[-340, -66], [-250, -22], [0, -8], [250, -22], [350, -76], [290, 32], [190, 62], [-180, 62], [-280, 32]], "#8d4a2c", { a: 0.86, much: 0.035, seed: 6 }); brush(q, [[-318, -46], [-170, -4], [0, 6], [170, -4], [326, -54]], 15, "#5b2c1d", 0.8, 2); brush(q, [[-255, 26], [0, 40], [255, 24]], 9, "#5b2c1d", 0.5, 3); });
    const man = piece(330, 440, (q) => {
      wash(q, [[-56, -40], [-20, -74], [34, -72], [64, -32], [74, 60], [84, 160], [-84, 160], [-72, 50]], "#2f6f8f", { a: 0.85, much: 0.05, seed: 3 });
      brush(q, [[-60, 120], [20, 92], [112, 118], [122, 170]], 56, "#34465f", 0.85, 5);
      wash(q, oval(12, -104, 34, 38), "#b9744c", { a: 0.85, seed: 5 });
      q.fillStyle = INK; q.globalAlpha = 0.9; q.beginPath(); q.arc(27, -102, 3.6, 0, 7); q.fill(); q.strokeStyle = "#7a3f28"; q.lineWidth = 3; q.beginPath(); q.arc(22, -92, 11, 0.5, 2.1); q.stroke(); q.globalAlpha = 1;
      wash(q, [[-32, -92], [-18, -64], [30, -66], [18, -78], [-8, -84]], "#f1eee6", { a: 0.9, much: 0.08, seed: 9, rim: 0.2, body: 1 });
      wash(q, [[-82, -116], [8, -186], [102, -112], [52, -122], [10, -126], [-36, -124]], "#dba54a", { a: 0.88, much: 0.03, seed: 12 });
      brush(q, [[-66, -117], [10, -134], [88, -114]], 7, "#9a6a25", 0.6, 4);
      wash(q, [[-52, -52], [0, -38], [56, -50], [48, -28], [0, -20], [-48, -32]], "#d8563d", { a: 0.9, much: 0.06, seed: 21 });
    });
    const arm = piece(360, 120, (q) => { brush(q, [[0, 0], [50, 6], [96, 0]], 42, "#2a6482", 0.9, 4); brush(q, [[86, 0], [120, -4], [150, -6]], 24, "#b9744c", 0.9, 6); });
    const fish = piece(190, 90, (q) => { wash(q, [[-62, 0], [-30, -21], [18, -24], [58, -6], [64, 2], [20, 20], [-30, 16]], "#7fa9b8", { a: 0.85, much: 0.05, seed: 2 }); wash(q, [[-56, 0], [-88, -24], [-78, 0], [-88, 22]], "#e0704a", { a: 0.85, much: 0.07, seed: 7 }); brush(q, [[-40, 4], [0, 9], [44, 5]], 9, "#f0a07c", 0.7, 2); q.fillStyle = INK; q.beginPath(); q.arc(44, -6, 4, 0, 7); q.fill(); });
    const BIRD = "#7c93ad";
    const body = piece(330, 400, (q) => { brush(q, [[-4, 30], [0, 100], [-6, 186]], 9, "#c98b3c", 0.9, 1); brush(q, [[22, 30], [20, 100], [26, 186]], 9, "#c98b3c", 0.9, 2); wash(q, [[-52, -46], [-10, -62], [40, -36], [76, 20], [118, 84], [40, 54], [-20, 40], [-58, 0]], BIRD, { a: 0.85, much: 0.05, seed: 4 }); brush(q, [[-10, -34], [40, 2], [110, 78]], 30, "#4d6480", 0.7, 6); });
    const neck = piece(300, 420, (q) => { brush(q, [[6, 20], [-34, -24], [4, -76], [-20, -128], [-26, -150]], 29, "#dfe6ea", 0.95, 3); brush(q, [[6, 20], [-34, -24], [4, -76], [-20, -128], [-26, -150]], 13, "#a9bac8", 0.5, 8); wash(q, oval(-36, -154, 27, 18), "#eef1f0", { a: 0.95, seed: 2 }); brush(q, [[-46, -158], [-86, -150], [-130, -142]], 15, "#e39a2e", 0.95, 4); brush(q, [[-50, -166], [-16, -172], [34, -152]], 11, "#2f4059", 0.9, 5); q.fillStyle = INK; q.beginPath(); q.arc(-46, -157, 3.6, 0, 7); q.fill(); });
    const glide = piece(520, 200, (q) => { brush(q, [[40, 10], [140, 26], [226, 30]], 9, "#c98b3c", 0.9, 1); wash(q, [[-90, -10], [-40, -32], [40, -22], [110, 12], [40, 30], [-50, 24]], BIRD, { a: 0.85, much: 0.05, seed: 4 }); brush(q, [[-70, -4], [-116, 22], [-130, -14], [-152, -18]], 27, "#dfe6ea", 0.95, 3); brush(q, [[-150, -18], [-196, -10], [-226, -6]], 13, "#e39a2e", 0.95, 4); brush(q, [[-156, -26], [-120, -32], [-84, -22]], 10, "#2f4059", 0.9, 5); q.fillStyle = INK; q.beginPath(); q.arc(-152, -19, 3.4, 0, 7); q.fill(); });
    const wing = (c, s) => piece(330, 560, (q) => { wash(q, [[-52, 12], [44, 12], [92, -90], [128, -232], [60, -190], [6, -130], [-36, -60]], c, { a: 0.85, much: 0.05, seed: s }); for (let i = 0; i < 4; i++) brush(q, [[20 + i * 10, -70 - i * 20], [70 + i * 12, -140 - i * 18], [104 + i * 6, -200 - i * 8]], 20, "#3f5470", 0.55, i + s); });
    const wings = [wing("#5d7591", 3), wing(BIRD, 8)];
    const post = piece(130, 460, (q) => { brush(q, [[0, -190], [3, 0], [-2, 210]], 46, "#7a5a44", 0.9, 3); brush(q, [[-16, -184], [18, -186]], 20, "#a98763", 0.8, 4); });
    const inn = piece(1000, 760, (q) => {
      for (const [u, l] of [[-330, 290], [-170, 300], [0, 290], [170, 300], [330, 290]]) brush(q, [[u, 60], [u + 3, 180], [u - 2, l]], 26, "#5a3a33", 0.9, u);
      wash(q, [[-330, -140], [330, -140], [330, 70], [-330, 70]], "#b86b43", { a: 0.85, much: 0.014, seed: 2 });
      for (const u of [-230, -80, 78, 232]) { wash(q, [[u - 50, -104], [u + 50, -104], [u + 50, 16], [u - 50, 16]], "#ffd873", { a: 0.95, much: 0.03, seed: u, rim: 0.5 }); brush(q, [[u, -104], [u, 16]], 7, "#7a3f28", 0.8, 2); }
      wash(q, [[-420, 62], [420, 62], [420, 92], [-420, 92]], "#70402f", { a: 0.9, much: 0.012, seed: 8 });
      wash(q, [[-430, -126], [-250, -292], [0, -322], [250, -292], [430, -126], [0, -148]], "#54406c", { a: 0.88, much: 0.025, seed: 5 });
      for (let i = 0; i < 9; i++) brush(q, [[-200 + i * 50, -284], [-310 + i * 78, -148]], 9, "#3d2d55", 0.5, i);
      for (const [u, c, s] of [[-165, "#3b5f86", 1], [-118, "#d8563d", 2], [12, "#e2a63d", 3], [150, "#4f8a78", 4], [196, "#8a5a8c", 5]]) { wash(q, [[u - 17, 62], [u - 15, 8], [u + 15, 8], [u + 17, 62]], c, { a: 0.95, seed: s }); wash(q, oval(u, -10, 13), s % 2 ? "#b9744c" : "#8d5438", { a: 0.9, seed: s }); }
    });
    const lantern = piece(140, 170, (q) => { const g = q.createRadialGradient(0, 0, 8, 0, 0, 68); g.addColorStop(0, "rgba(255,190,80,.75)"); g.addColorStop(1, "rgba(255,190,80,0)"); q.fillStyle = g; q.fillRect(-70, -85, 140, 170); wash(q, oval(0, 0, 21, 27), "#ff8a3c", { a: 0.95, seed: 3 }); });

    /** Draws a picture with its feet at x, y. `mirror` is for the water. */
    const show = (q, p, x, y, s = 1, { turn = 0, a = 1, sx = 1, sy = 1, ox = 0, oy = 0 } = {}) => { if (a <= 0) return; q.save(); q.globalAlpha *= a; q.translate(x, y); q.rotate(turn); q.scale(s * sx, s * sy); q.drawImage(p, -p.w / 2 + ox, -p.h / 2 + oy, p.w, p.h); q.restore(); };
    const boat = (q, t, x, y, s, mood) => {
      q.save(); q.translate(x, y); q.rotate(Math.sin(t * 1.5) * 0.016); q.scale(s, s);
      if (mood) show(q, man, -60, -118, 1, { turn: mood.lean });
      const sh = [-34, -148], hand = [sh[0] + Math.cos(mood?.arm ?? 0) * 148, sh[1] + Math.sin(mood?.arm ?? 0) * 148];
      if (mood) mood.load?.(hand);
      show(q, hull, 0, 0, 1);
      if (mood) show(q, arm, ...sh, 1, { turn: mood.arm, ox: 0 });
      q.restore();
      return hand;
    };
    const hang = (q, x, y, t, s = 1) => { q.strokeStyle = INK; q.lineWidth = 2.5; q.beginPath(); q.moveTo(x, y); q.lineTo(x, y + 44); q.stroke(); show(q, fish, x, y + 104, s, { turn: -1.5 + Math.sin(t * 5) * 0.12 }); };
    const ripples = (q, t, c, n = 16) => { q.lineCap = "round"; for (let i = 0; i < n; i++) { const v = rand(i * 2.7), y = line + 46 + v * (H - line) * 0.8, l = mix(50, 190, v), x = ((rand(i * 5.1) * (W + 400) + t * mix(14, 40, v)) % (W + 400)) - 200, a = 0.5 + 0.5 * Math.sin(t * 1.4 + i * 2); q.globalAlpha = 0.55 * a; q.strokeStyle = c; q.lineWidth = mix(3, 9, v); q.beginPath(); q.moveTo(x - l, y); q.quadraticCurveTo(x, y - mix(4, 12, v), x + l, y); q.stroke(); } q.globalAlpha = 1; };

    const sheet = () => { const c = Object.assign(document.createElement("canvas"), { width: W, height: H }); return [c, c.getContext("2d")]; };
    const [one, q1] = sheet(), [two, q2] = sheet();
    // Wet paint spreads: a few uneven pools that grow until they meet.
    const pools = [[0.5, 0.52, 1], [0.24, 0.62, 0.62], [0.78, 0.4, 0.7], [0.35, 0.24, 0.5], [0.68, 0.8, 0.6]].map(([x, y, s], i) => ({ x: x * W, y: y * H, s, p: rough(oval(0, 0, 1, 1, 18), 0.17, 4, i * 9 + 2) }));
    const wet = (q, amount) => { if (amount >= 1) return; const reach = Math.hypot(W, H) * 0.72; q.globalCompositeOperation = "destination-in"; q.filter = "blur(5px)"; q.fillStyle = "#000"; q.beginPath(); for (const o of pools) { const r = Math.max(0, amount * 1.25 - (1 - o.s) * 0.25) * reach * mix(o.s, 1, amount); o.p.forEach(([u, v], i) => q[i ? "lineTo" : "moveTo"](o.x + u * r, o.y + v * r)); q.closePath(); } q.fill("nonzero"); q.filter = "none"; q.globalCompositeOperation = "source-over"; };

    const bx = tall ? 430 : 770, by = line + (tall ? 150 : 130), px = tall ? 870 : 1330, top = by - (tall ? 232 : 205), bs = tall ? 0.98 : 0.94;
    const scene1 = (q, t) => {
      const slide = mix(40, -40, t / 11), s = (n) => slide * n;
      show(q, dawn, cx + s(0.2), H / 2);
      show(q, sun, cx + (tall ? 190 : 430), line - (tall ? 330 : 250) - t * 7, tall ? 1.35 : 1.1);
      show(q, day.ridges[0], cx + s(0.6), line - 275);
      show(q, day.ridges[1], cx + s(1.2) + 200, line - 272, 1, { sy: 0.85 });
      show(q, palms[1], (tall ? 90 : 250) + s(1.8), line - 170, k); show(q, palms[0], (tall ? 240 : 430) + s(2), line - 222, k); show(q, palms[1], (tall ? 1010 : 1720) + s(1.9), line - 168, k * 0.94);
      show(q, day.water, cx + s(1), line + (H - line) / 2 + 60);
      // What stands above the water is also in it, upside down and paler.
      q.save(); q.globalAlpha = 0.26; show(q, sun, cx + (tall ? 190 : 430), line + 170 + t * 4, 1.1, { sy: 1.9 }); show(q, palms[0], (tall ? 240 : 430) + s(2), line + 170, k, { sy: -0.7 }); show(q, hull, bx, by + 96 * bs, bs, { sy: -0.8 }); show(q, man, bx - 56, by + 200 * bs, bs, { sy: -0.8 }); q.restore();
      ripples(q, t, "rgba(255,252,240,.9)");
      // Two fish come out of the water. One goes to the friend on the post.
      const pull = ease.inOut(span(t, 0.5, 2)), take = ease.inOut(span(t, 3.4, 4.3)), aim = ease.inOut(span(t, 6.6, 7.05)), toss = span(t, 7.22, 8.0), rest = ease.inOut(span(t, 7.5, 8.3));
      const armTurn = mix(mix(mix(0.62, -0.72, pull), 0.2, take), -1.05, aim) + rest * 1.1 - Math.sin(span(t, 7.0, 7.4) * Math.PI) * 0.5;
      const lean = mix(0.07, -0.03, pull) + aim * 0.04;
      boat(q, t, bx, by + Math.sin(t * 1.5) * 5, bs, { arm: armTurn, lean, load: ([hx, hy]) => { if (take < 1 && t > 0) { if (take < 0.5) { hang(q, hx - 3, hy, t); hang(q, hx + 30, hy - 6, t + 1, 0.9); } } } });
      if (take >= 0.5) show(q, fish, bx + 132 * bs, by - 30 * bs, bs * 0.9, { turn: -0.18, a: 1 });
      if (take >= 0.5 && t < 7.22) { const a = armTurn, hx = bx + (-34 + Math.cos(a) * 150) * bs, hy = by + (-148 + Math.sin(a) * 150) * bs; show(q, fish, hx + 12, hy + 4, bs * 0.9, { turn: a + 0.3 }); }
      show(q, hull, bx, by + Math.sin(t * 1.5) * 5, bs, { a: 0 });
      // The heron arrives, waits, catches, says thank you with its head.
      show(q, post, px, top + 196, 1);
      const inK = span(t, 4.5, 6.35), e = ease.out(inK), hx = mix(W + 320, px + 10, e), hy = mix(top - 540, top - 190, ease.inOut(inK)) - Math.sin(inK * Math.PI) * 30, land = span(t, 6.25, 6.45), leave = span(t, 9.5, 9.6);
      const bird = tall ? 0.98 : 0.95, fly = (x, y, a, flap) => { if (a <= 0) return; show(q, wings[0], x + 22, y - 8, bird, { a, sy: flap, oy: -130, ox: 20 }); show(q, glide, x, y, bird, { a }); show(q, wings[1], x - 4, y + 2, bird, { a, sy: flap * 0.94, oy: -130, ox: 10 }); };
      if (inK > 0) fly(hx, hy, 1 - land, mix(Math.cos(t * 8.5) * 0.95, 0.9, span(t, 6, 6.3)));
      const gulp = span(t, 7.95, 8.15) * (1 - span(t, 8.35, 8.6)), bow = Math.sin(span(t, 8.7, 9.4) * Math.PI), look = -0.12 + Math.sin(t * 2) * 0.03;
      const nt = look + gulp * 0.55 - bow * 0.5;
      if (land > 0) { show(q, neck, px - 26, top - 226 * bird, bird, { a: land, turn: nt }); show(q, body, px + 6, top - 186 * bird, bird, { a: land }); }
      // The fish flies from hand to beak.
      const from = [bx + 50 * bs, by - 300 * bs], to = [px - 26 - 130 * bird, top - 226 * bird - 150 * bird];
      if (toss > 0 && toss < 1) show(q, fish, mix(from[0], to[0], toss), mix(from[1], to[1], toss) - Math.sin(toss * Math.PI) * (tall ? 150 : 150), bs * 0.9, { turn: -0.6 + toss * 5.4 });
      if (toss >= 1 && t < 8.3) { const a = nt, r = bird * 150, bxk = px - 26 + Math.cos(a) * -126 * bird + Math.sin(a) * r, byk = top - 226 * bird + Math.sin(a) * -126 * bird - Math.cos(a) * r; show(q, fish, bxk, byk, bs * 0.9 * (1 - span(t, 8.12, 8.3)), { turn: a + 1.5 }); }
      show(q, grass[0], (tall ? 90 : 170) + s(4), H - (tall ? 250 : 80), 1, { turn: Math.sin(t * 1.1) * 0.02 }); show(q, grass[1], (tall ? 980 : 1740) + s(4), H - (tall ? 210 : 60), 1, { turn: Math.sin(t * 1.1 + 1) * 0.02 });
    };
    const scene2 = (q, t) => {
      const slide = mix(30, -20, span(t, 9.3, 15)), ix = tall ? cx : 1410, iy = tall ? 900 : 560, is = tall ? 1.06 : 0.98;
      show(q, dusk, cx + slide * 0.2, H / 2);
      show(q, moon, tall ? 820 : 300, tall ? 690 : 200, 1);
      show(q, night.ridges[0], cx + slide * 0.5, line - 275); show(q, night.ridges[1], cx + 260 + slide, line - 272, 1, { sy: 0.85 });
      show(q, palms[2], (tall ? 70 : 860) + slide, line - 232, k); show(q, palms[3], (tall ? 1000 : 1830) + slide, line - 176, k);
      show(q, night.water, cx + slide, line + (H - line) / 2 + 60);
      q.save(); q.globalAlpha = 0.3; show(q, inn, ix, iy + 560 * is, is, { sy: -0.62 }); q.restore();
      ripples(q, t, "rgba(255,214,140,.95)", 20);
      show(q, inn, ix, iy, is);
      for (let i = 0; i < 7; i++) { const u = (i / 6 - 0.5) * 780 * is; show(q, lantern, ix + u, iy + (-96 + Math.cos((i / 6 - 0.5) * Math.PI) * 26) * is, is * (0.82 + 0.06 * Math.sin(t * 3 + i * 2)), { turn: Math.sin(t * 1.6 + i) * 0.07, a: ease.out(span(t, 10.3 + i * 0.1, 10.7 + i * 0.1)) }); }
      show(q, hull, ix - (tall ? 250 : 560), iy + 330 * is + Math.sin(t * 1.5) * 4, 0.56, { turn: Math.sin(t * 1.5) * 0.016 });
      // The friend is there too.
      show(q, neck, ix + 330 * is, iy - (322 + 30) * is, 0.42, { turn: Math.sin(t * 1.4) * 0.08, a: 1 }); show(q, body, ix + 344 * is, iy - 332 * is, 0.42);
      show(q, grass[2], (tall ? 60 : 60) + slide * 2, H - (tall ? 190 : 40), 1, { turn: Math.sin(t * 1.1) * 0.02 });
    };
    let drawn = -1;
    return (ctx, t, sub) => {
      if (drawn !== t) {
        drawn = t;
        if (t < 11) { q1.clearRect(0, 0, W, H); scene1(q1, t); wet(q1, mix(0.52, 1, ease.out(span(t, -0.1, 1.7)))); }
        if (t > 9.3) { q2.clearRect(0, 0, W, H); scene2(q2, t); wet(q2, ease.inOut(span(t, 9.35, 10.9))); }
      }
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, W, H);
      if (t < 11) ctx.drawImage(one, 0, 0);
      if (t > 9.3) ctx.drawImage(two, 0, 0);
      // The evening gets a little deeper where the words will be.
      const deep = ease.inOut(span(t, 10.7, 11.5)) * 0.62;
      if (deep) { ctx.globalCompositeOperation = "multiply"; for (const [x0, y0, x1, y1] of tall ? [[0, 0, 0, 760], [0, H, 0, 1180]] : [[0, 0, 1060, 0], [0, H, 0, 860]]) { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(70,60,130,${deep})`); g.addColorStop(0.55, `rgba(70,60,130,${deep * 0.8})`); g.addColorStop(1, "rgba(70,60,130,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } ctx.globalCompositeOperation = "source-over"; }
      const o = { x: tall ? cx : 110, align: tall ? "center" : "left", y: tall ? 330 : 180, size: tall ? 104 : 88, color: INK, family: "Fraunces", track: -0.02, lead: 1.1, gap: 0.12 };
      words(ctx, t, "Every morning,\nhe caught two.", { ...o, at: 0.35, out: 4.3 });
      words(ctx, t, "One was\nnever for him.", { ...o, at: 5.3, out: 9.2 });
      const e = tall ? { ...o, y: 370, color: "#fff8e6" } : { ...o, align: "left", x: 110, y: 470, color: "#fff8e6" };
      words(ctx, t, "Reedhouse", { ...e, size: tall ? 200 : 156, at: 11.1 });
      words(ctx, t, "Dinner from a kind river.", { ...e, y: tall ? 470 : 560, size: tall ? 74 : 60, at: 11.8 });
      overlay(ctx, paper, 0.75);
      signoff(ctx, env, t, 13.3, "#fff8e6");
    };
  },
  music: (m) => {
    // A slow piano by the water. 19 beats.
    m.pad(0, [45, 52, 57, 60, 64], 5, 0.8, 800);
    m.every(0, 5.5, 0.5, (b, i) => m.keys(b, [69, 72, 76, 72, 77, 76, 72, 69, 72, 76, 79][i], i % 2 ? 0.55 : 0.85));
    for (const b of [1.1, 2.2, 2.6]) m.pop(b, 0.5, 74);
    m.every(0, 5, 2, (b, i) => m.bass(b, [45, 41, 48][i], 1.6, 0.8));
    for (let i = 0; i < 7; i++) m.brush(5.7 + i * 0.37, 0.6);
    m.pad(5.5, [41, 53, 57, 60, 64], 4, 0.8, 900);
    m.every(5.6, 9, 0.5, (b, i) => m.keys(b, [77, 81, 84, 81, 79, 76, 72][i], i % 2 ? 0.55 : 0.85));
    m.bass(5.6, 41, 1.8, 0.8); m.bass(7.6, 43, 1.8, 0.8);
    m.whoosh(9.6, 0.5, 0.4);
    m.pop(10.1, 1, 79);
    m.bell(10.3, 84, 0.9); m.bell(10.8, 88, 0.6);
    m.pad(9.5, [43, 50, 55, 59, 62], 3, 0.8, 1000);
    m.every(10, 12, 0.5, (b, i) => m.keys(b, [79, 83, 86, 83][i], 0.7));
    m.whoosh(12.6, 1.4, 0.35);
    m.pad(12.4, [48, 55, 60, 64, 67], 6.6, 1, 1500);
    m.bass(13, 48, 2, 0.9); m.bass(15, 41, 1.5, 0.9); m.bass(16.5, 48, 2.5, 0.9);
    m.every(13, 17, 0.5, (b, i) => m.keys(b, [72, 76, 79, 84, 81, 77, 76, 72][i], i % 2 ? 0.6 : 0.9));
    m.every(13, 17, 1, (b) => m.brush(b + 0.5, 0.6));
    for (let i = 0; i < 7; i++) m.bell(13.05 + i * 0.13, 84 + [0, 2, 4, 7, 9, 12, 14][i], 0.35);
    m.roll(17, [60, 67, 72, 76, 84], "keys", 0.9, 0.14);
  },
};
