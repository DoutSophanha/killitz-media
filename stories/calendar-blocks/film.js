// The days of a week fall like blocks in a game, and everything fits.
import { dot, ease, glow, line, mix, rand, sky, span, story, tune, walker } from "../../kit/story.js";
import { box, spring } from "../../kit/util.js";

// Every letter is one plan. Read it like the calendar: seven days wide, five rows high.
const MAP = ["AABBBCC", "ADDBECC", "FDDEEEG", "FHHIIGG", "FFHHIIG"], ORDER = "FHIGDEACB", C = { A: "#ffc233", B: "#ff5d73", C: "#35c9a5", D: "#6c8cff", E: "#ffc233", F: "#ff5d73", G: "#ff8a3d", H: "#35c9a5", I: "#b57bff" };
const icon = (ctx, k, x, y, s) => { const w = "#fff"; if (k === "A") { dot(ctx, x, y, s * 0.17, w); for (let i = 0; i < 8; i++) line(ctx, [[x + Math.cos(i * 0.785) * s * 0.25, y + Math.sin(i * 0.785) * s * 0.25], [x + Math.cos(i * 0.785) * s * 0.33, y + Math.sin(i * 0.785) * s * 0.33]], w, 6); } else if (k === "B") { ctx.fillStyle = w; ctx.beginPath(); ctx.moveTo(x, y + s * 0.28); ctx.bezierCurveTo(x - s * 0.5, y - s * 0.06, x - s * 0.2, y - s * 0.38, x, y - s * 0.12); ctx.bezierCurveTo(x + s * 0.2, y - s * 0.38, x + s * 0.5, y - s * 0.06, x, y + s * 0.28); ctx.fill(); } else if (k === "C" || k === "H") { box(ctx, x - s * 0.24, y - s * 0.16, s * 0.38, s * 0.36, [4, 4, 14, 14], w); ctx.strokeStyle = w; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x + s * 0.15, y - s * 0.02, s * 0.1, -1.5, 1.5); ctx.stroke(); } else if (k === "D" || k === "I") { dot(ctx, x - s * 0.14, y + s * 0.18, s * 0.11, w); line(ctx, [[x - s * 0.05, y + s * 0.18], [x - s * 0.05, y - s * 0.24], [x + s * 0.2, y - s * 0.16]], w, 7); } else { line(ctx, [[x - s * 0.18, y], [x + s * 0.18, y]], w, 8); for (const q of [-1, 1]) { line(ctx, [[x + q * s * 0.16, y - s * 0.19], [x + q * s * 0.16, y + s * 0.19]], w, 13); line(ctx, [[x + q * s * 0.28, y - s * 0.1], [x + q * s * 0.28, y + s * 0.1]], w, 12); } } };
export default story({
  line: "It all fits.", glowing: false, bpm: 128, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "groove", key: 45, scale: "minor" }); for (let i = 0; i < 9; i++) m.wood(s(0.25 + i * 0.4), 64 + i * 2, 0.9); m.roll(s(3.9), [72, 76, 79, 84], "bell", 0.8, 0.06); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const s = tall ? 124 : 118, bw = s * 7, bh = s * 5, bx = tall ? (W - bw) / 2 : W * 0.55 - bw / 2 + 90, by = tall ? 560 : 322, full = span(t, 3.95, 4.5), floor = tall ? 1400 : 934;
    sky(ctx, W, H, "#1a1147", "#33207a", "#5a35a8"); for (let i = 0; i < 46; i++) { const a = rand(i) * W, b = ((rand(i * 3) * H + t * (30 + rand(i * 7) * 50)) % (H + 80)) - 40, q = 10 + rand(i * 5) * 26; ctx.globalAlpha = 0.1; box(ctx, a, b, q, q, 6, "#fff"); } ctx.globalAlpha = 1;
    glow(ctx, bx + bw / 2, by + bh / 2, bw * 0.95, "150,110,255", 0.4 + Math.sin(full * Math.PI) * 0.4); ctx.fillStyle = "#130b38"; ctx.fillRect(0, floor, W, H);
    box(ctx, bx - 26, by - 78, bw + 52, bh + 104, 40, "#fff"); box(ctx, bx - 26, by - 78, bw + 52, 62, [40, 40, 0, 0], "#ff5d73"); for (let i = 0; i < 7; i++) dot(ctx, bx + s * (i + 0.5), by - 47, 9, "#fff"); for (const q of [0.2, 0.8]) box(ctx, bx + bw * q - 11, by - 112, 22, 62, 11, "#c9b8ff");
    box(ctx, bx - 4, by - 4, bw + 8, bh + 8, 14, "#ece7fb"); for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) box(ctx, bx + c * s + 5, by + r * s + 5, s - 10, s - 10, 16, "#dcd4f5");
    [...ORDER].forEach((k, i) => {
      const at = -0.02 + i * 0.4, q = span(t, at, at + 0.62) ** 1.15, off = -(1 - q) * (by + 260), land = spring(t, at + 0.62, 14, 0.5), cells = MAP.flatMap((row, r) => [...row].map((x, c) => [x, r, c])).filter(([x]) => x === k); if (t < at) return;
      if (q < 1 && i) { ctx.globalAlpha = 0.28; for (const [, r, c] of cells) box(ctx, bx + c * s + 8, by + r * s + 8, s - 16, s - 16, 14, C[k]); ctx.globalAlpha = 1; }
      ctx.save(); ctx.translate(0, off + (t > at + 0.62 ? (1 - land) * 12 : 0)); const has = (r, c) => MAP[r]?.[c] === k; ctx.beginPath(); for (const [, r, c] of cells) { ctx.roundRect(bx + c * s + 4, by + r * s + 4, s - 8, s - 8, 20); if (has(r, c + 1)) ctx.rect(bx + c * s + s / 2, by + r * s + 4, s, s - 8); if (has(r + 1, c)) ctx.rect(bx + c * s + 4, by + r * s + s / 2, s - 8, s); if (has(r, c + 1) && has(r + 1, c) && has(r + 1, c + 1)) ctx.rect(bx + c * s + s / 2, by + r * s + s / 2, s, s); } ctx.fillStyle = C[k]; ctx.save(); if (q < 1) Object.assign(ctx, { shadowColor: "rgba(20,5,70,.45)", shadowBlur: 34, shadowOffsetY: 20 }); ctx.fill(); ctx.restore();
      const [, r0, c0] = cells[Math.floor(cells.length / 2)]; icon(ctx, k, bx + (c0 + 0.5) * s, by + (r0 + 0.5) * s, s); ctx.restore();
    });
    const wave = span(t, 4, 4.8); if (wave > 0 && wave < 1) { ctx.save(); ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip(); ctx.globalAlpha = 0.5 * (1 - wave); ctx.fillStyle = "#fff"; ctx.beginPath(); const q = bx - 300 + wave * (bw + 500); ctx.moveTo(q, by); ctx.lineTo(q + 200, by); ctx.lineTo(q, by + bh); ctx.lineTo(q - 200, by + bh); ctx.fill(); ctx.restore(); }
    // The person who moves the blocks, and who sits down when the week is ready.
    const px = tall ? 250 : 330, ph = tall ? 250 : 400, sit = ease.inOut(span(t, 3.95, 4.4)), beat = (t / 0.4) % 1; ctx.fillStyle = "rgba(0,0,0,.25)"; ctx.beginPath(); ctx.ellipse(px, floor + 8, ph * 0.3, 14, 0, 0, 7); ctx.fill();
    walker(ctx, px, floor + 6, ph, { stand: true, coat: "#ffc233", pants: "#6c8cff", skin: "#c98a5e", hair: "#1d0f2e", shoes: "#fff", hand: sit ? [mix(30, 15, sit), mix(-86, -107, sit)] : [30, -98 + beat * 24], hand2: sit ? [mix(16, -17, sit), mix(-60, -106, sit)] : [20, -62] });
  },
});
