// A hotel at night. One window after another lights up, and each one tells a small story.
import { corners, dot, ease, glow, line, mix, poly, puff, rand, sky, span, stars, story, towers, tree, tune, walker } from "../../kit/story.js";
import { box } from "../../kit/util.js";

const INK = "#2a1440", man = (ctx, x, y, h, o = {}) => walker(ctx, x, y, h, { stand: true, coat: INK, pants: INK, skin: INK, hair: INK, shoes: INK, ...o }), note = (c, x, y, s = 1) => { dot(c, x, y, 7 * s, INK); line(c, [[x + 6 * s, y], [x + 6 * s, y - 26 * s], [x + 18 * s, y - 20 * s]], INK, 4 * s); };
// Window stories: 150 wide, 170 high, floor at 0, middle at 0. Everything is a dark shape in front of warm light.
const TALES = [
  (c, t) => { man(c, -16, 0, 124, { hand: [26, -70 + Math.sin(t * 9) * 4], hand2: [-14, -58] }); c.save(); c.translate(6, -66); c.rotate(-0.5); c.fillStyle = "#8a3b1e"; c.beginPath(); c.ellipse(-14, 0, 22, 16, 0, 0, 7); c.fill(); box(c, 0, -4, 46, 8, 3, "#8a3b1e"); c.restore(); note(c, 42, -118 + Math.sin(t * 3) * 6); note(c, -56, -130 - Math.sin(t * 3) * 6, 0.8); },
  (c, t) => { const u = Math.abs(Math.sin(t * 4)); box(c, -68, -28, 136, 28, 6, INK); box(c, -72, -64, 10, 64, 4, INK); box(c, 30, -40, 34, 14, 6, "#fff3dd"); man(c, -6, -30 - u * 34, 74, { hand: [20, -108], hand2: [-20, -106] }); },
  (c, t) => { const a = Math.sin(t * 2.4) * 0.12; c.save(); c.rotate(a); man(c, -19, 0, 122, { hand: [27, -82], hand2: [22, -98] }); man(c, 19, 0, 114, { dir: -1, long: true, hand: [24, -84], hand2: [22, -100] }); c.restore(); },
  (c, t) => { box(c, -76, -30, 152, 30, 0, INK); c.fillStyle = INK; c.beginPath(); c.ellipse(4, -46, 30, 24, 0, 0, 7); c.fill(); dot(c, -24, -76, 19, INK); poly(c, [[-41, -82], [-38, -106], [-24, -92]], INK); poly(c, [[-8, -84], [-10, -106], [-24, -92]], INK); const q = Math.sin(t * 2.5) * 12; line(c, [[30, -36], [52, -50], [48 + q, -82]], INK, 9); dot(c, -31, -78, 3.5, "#ffd15c"); dot(c, -17, -78, 3.5, "#ffd15c"); },
  (c, t) => { box(c, -66, -52, 126, 50, [8, 8, 30, 30], INK); box(c, -56, -6, 12, 8, 2, INK); box(c, 38, -6, 12, 8, 2, INK); dot(c, -36, -76, 17, INK); line(c, [[-20, -60], [2, -84]], INK, 9); for (let i = 0; i < 7; i++) dot(c, -54 + i * 17, -52 - (i % 2) * 8, 13 - (i % 3) * 2, "#fff8ea"); for (let i = 0; i < 4; i++) { const q = (t * 0.5 + i / 4) % 1; c.globalAlpha = 1 - q; dot(c, 10 + i * 14, -70 - q * 70, 5 + i, "#fff8ea"); c.globalAlpha = 1; } box(c, 48, -96, 6, 44, 3, INK); },
  (c, t) => { box(c, 0, -58, 62, 8, 2, INK); box(c, 26, -52, 8, 52, 2, INK); box(c, 40, -112, 6, 54, 2, INK); poly(c, [[24, -102], [62, -102], [54, -132], [32, -132]], "#ff5a4d"); man(c, -30, 0, 118, { hand: [20, -62], hand2: [22, -58] }); poly(c, [[-14, -74], [8, -82], [8, -62], [-14, -56]], "#fff8ea"); },
  (c, t) => { man(c, -34, 0, 122, { hand: [26, -94], hat: (q) => q.fillRect(-10, -108, 20, 9) }); c.save(); c.translate(16, -122); box(c, -32, 2, 64, 7, 3, INK); c.beginPath(); c.fillStyle = "#fff8ea"; c.arc(0, 2, 24, Math.PI, 0); c.fill(); dot(c, 0, -25, 4, INK); c.restore(); },
  (c, t) => { box(c, 0, -46, 56, 46, 8, "#b3402c"); box(c, 16, -58, 24, 14, 5, INK); man(c, -30, 0, 122, { hand: [24, -102 + Math.sin(t * 8) * 5] }); },
  (c, t) => { man(c, 0, 0, 120, { hand: [26, -96 + Math.sin(t * 6) * 6], hand2: [-26, -96 - Math.sin(t * 6) * 6] }); for (const q of [-1, 1]) { box(c, q * 34 - 4, -128 - q * Math.sin(t * 6) * 6, 8, 30, 4, INK); } },
];
export default story({
  line: "Every room, a story.", ink: "#fff1d6", bpm: 92, poster: 5, glowing: false,
  music: (m, s) => { tune(m, { mood: "night", key: 48, scale: "dream" }); for (let i = 0; i < 15; i++) { m.click(s(0.5 + i * 0.23), 0.6); m.bell(s(0.5 + i * 0.23), 72 + [0, 4, 7, 11, 12][i % 5], 0.4); } },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const cols = tall ? 4 : 7, rows = tall ? 5 : 3, sx = tall ? 222 : 214, sy = tall ? 192 : 196, g = tall ? 1560 : 940, top = tall ? 490 : 306, cx = W / 2, bw = cols * sx + 50, near = ease.inOut(span(t, 1.1, 2.3)) * (1 - ease.inOut(span(t, 3.3, 4.2))), z = 1 + near * (tall ? 0.95 : 1.05);
    sky(ctx, W, H, "#151242", "#43247a", "#a03f86"); stars(ctx, W, H * 0.5, t, 120); dot(ctx, W * 0.9, H * (tall ? 0.1 : 0.17), 52, "#ffe9b8"); glow(ctx, W * 0.9, H * (tall ? 0.1 : 0.17), 280, "255,225,170", 0.45);
    const fx = cx + (tall ? -110 : -214) * 1, fy = top + sy * (tall ? 2 : 1.45); ctx.translate(mix(0, W / 2 - fx * z, near), mix(0, (tall ? 930 : 560) - fy * z, near)); ctx.scale(z, z); towers(ctx, W, g, { color: "#2f1c66", n: 3, min: 160, max: tall ? 900 : 560, wide: 170, on: 0.05, light: "#7b5bb8", cell: 36 });
    ctx.fillStyle = "#1a0f38"; ctx.fillRect(-900, g, W + 1800, 900); const wall = "#e2583e", dark = "#b53d35";
    box(ctx, cx - bw / 2, top - 34, bw, g - top + 34, [26, 26, 0, 0], wall); box(ctx, cx - bw / 2 - 24, top - 46, bw + 48, 26, 8, "#ffd9a0"); for (let r = 1; r <= rows; r++) { ctx.fillStyle = dark; ctx.fillRect(cx - bw / 2, top + r * sy - 2, bw, 9); } for (const s of [-1, 1]) { ctx.fillStyle = dark; ctx.fillRect(s < 0 ? cx - bw / 2 : cx + bw / 2 - 16, top - 20, 16, g - top + 20); }
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const n = r * cols + c, x = cx + (c - (cols - 1) / 2) * sx, y = top + (r + 1) * sy - 14, first = n === (tall ? 9 : 9), order = first ? 0 : 1 + Math.floor(rand(n * 3.3 + 2) * 18), on = span(t, first ? 0.3 : 1.15 + order * 0.155, first ? 0.45 : 1.3 + order * 0.155), k = (c * 2 + r * 5 + (tall ? r : 0)) % 9, col = ["#ffc64d", "#ff9d5c", "#ffdf8f", "#ffb3a0", "#ffd05e"][(n * 3) % 5];
      box(ctx, x - 84, y - 166, 168, 166, [60, 60, 0, 0], dark); ctx.save(); box(ctx, x - 74, y - 156, 148, 156, [52, 52, 0, 0], "#34205f"); ctx.clip(); ctx.translate(x, y); if (on > 0) { ctx.globalAlpha = on; ctx.fillStyle = col; ctx.fillRect(-90, -180, 180, 190); dot(ctx, 0, -70, 84, "rgba(255,255,255,.2)"); TALES[k](ctx, t + n); ctx.globalAlpha = 1; } for (const s of [-1, 1]) { ctx.fillStyle = on > 0.5 ? "#fff1d6" : "#4b2f7d"; ctx.beginPath(); ctx.moveTo(s * 76, -160); ctx.lineTo(s * 44, -160); ctx.quadraticCurveTo(s * 52, -100, s * 76, -74); ctx.fill(); } ctx.restore();
      box(ctx, x - 90, y - 6, 180, 14, 5, "#ffd9a0"); if (on > 0) glow(ctx, x, y - 70, 170, "255,180,90", 0.22 * on); if (n % 3 === 1) for (let i = 0; i < 6; i++) dot(ctx, x - 62 + i * 25, y - 9 - (i % 2) * 5, 13, i % 2 ? "#2fa57f" : "#1f8267");
    }
    const dy = top + rows * sy; if (g - dy > 20) { ctx.fillStyle = dark; ctx.fillRect(cx - bw / 2, dy + 6, bw, g - dy); } for (const q of [-1, 1]) { tree(ctx, cx + q * (bw / 2 + (tall ? 46 : 100)), g, 190, "#24614f", "#1a0f38", "pine"); } ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (tall) { const l = ctx.createLinearGradient(0, 1400, 0, 1560); l.addColorStop(0, "rgba(26,15,56,0)"); l.addColorStop(0.4, `rgba(26,15,56,${0.95 * (1 - near)})`); ctx.fillStyle = l; ctx.fillRect(0, 1400, W, H); } corners(ctx, W, H, 0.25, "15,8,45");
  },
});
