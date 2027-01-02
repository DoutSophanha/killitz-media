// One corner, four years. The camera slides along the line, and the shop changes with the time.
import { dot, ease, glow, mix, rand, sky, span, story, towers, tree, tune, walker } from "../../kit/story.js";
import { label } from "../../kit/ui.js";
import { box } from "../../kit/util.js";
import { calm } from "../../kit/doc.js";

const YEARS = [["1962", ["#e9cfa0", "#f6e7c6"], "#c98a4a", "#7a4a2a"], ["1987", ["#f3a36b", "#ffd9a8"], "#d8553f", "#8a2f2a"], ["2004", ["#7fb3dd", "#d8ecf7"], "#3f7fbf", "#23507f"], ["2026", ["#15122c", "#4a2f78"], "#7540fa", "#2b1a5e"]];
export default story({
  line: "Every year left a mark.", bpm: 104, poster: 2.25,
  music: (m, s) => { tune(m, { mood: "groove", key: 45 }); [0.9, 1.9, 2.9].forEach((a, i) => { m.click(s(a), 1); m.boom(s(a + 0.3), 0.5 + i * 0.15); }); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const go = [0.75, 1.75, 2.75].reduce((a, s) => a + ease.inOut(span(t, s, s + 0.5)), 0), b = H * (tall ? 0.72 : 0.78), D = W * 1.05, big = tall ? 1.2 : 1.12;
    YEARS.forEach(([year, colors, wall, dark], i) => {
      const x0 = (i - go) * D; if (Math.abs(x0) > D) return; ctx.save(); ctx.beginPath(); ctx.rect(x0 - (D - W) / 2, 0, D, H); ctx.clip(); ctx.translate(x0, 0); ctx.save(); ctx.translate(-W * 0.1, 0); ctx.scale(1.2, 1); sky(ctx, W, H, ...colors); ctx.restore(); ctx.fillStyle = colors[0]; const night = i === 3;
      if (night) for (let n = 0; n < 50; n++) dot(ctx, rand(n) * W, rand(n * 3) * H * 0.5, 1.5 + rand(n * 7) * 2, "rgba(255,255,255,.6)"); else glow(ctx, W * 0.8, H * 0.25, 360, "255,250,225", 0.8);
      ctx.save(); ctx.translate(-W * 0.05, 0); towers(ctx, W * 1.1 + 60, b + 4, { color: night ? "#2a2050" : ["#dcbd88", "#e58b5a", "#9cc3de"][i], n: i + 2, min: 60 + i * 70, max: 150 + i * 150, wide: 150, light: night ? "#ffd98a" : "rgba(255,255,255,.55)", on: i ? 0.3 : 0.12 }); ctx.restore();
      ctx.fillStyle = night ? "#1a1438" : ["#b98f5e", "#8f6a5c", "#7e8b96"][i]; ctx.fillRect(-100, b, W + 200, H); ctx.fillStyle = night ? "rgba(160,120,255,.25)" : "rgba(255,255,255,.28)"; ctx.fillRect(-100, b + 6, W + 200, 8); tree(ctx, W * (tall ? 0.1 : 0.22), b + 6, 130 + i * (tall ? 110 : 95), night ? "#3d6f5a" : ["#7f9a54", "#6d8f4a", "#5aa267"][i]);
      ctx.save(); ctx.translate(W * (tall ? 0.53 : 0.54), b + 4); ctx.scale(big, big); const w = [330, 430, 500, 560][i], h = [230, 290, 340, 400][i]; if (night) glow(ctx, 0, -h / 2, 620, "150,100,255", 0.5);
      if (!i) { ctx.fillStyle = dark; ctx.fillRect(-w / 2, -h, 16, h); ctx.fillRect(w / 2 - 16, -h, 16, h); ctx.fillStyle = wall; ctx.fillRect(-w / 2 - 10, -100, w + 20, 100); for (let n = 0; n < 9; n++) dot(ctx, -w / 2 + 34 + n * 33, -112, 17, n % 3 ? "#e0672f" : "#f0b43c"); } else { box(ctx, -w / 2, -h, w, h + 4, [8, 8, 0, 0], wall); ctx.fillStyle = night ? "#ffe2a0" : "#e6f3f7"; ctx.fillRect(-w / 2 + 34, -h * 0.58, w * 0.54, h * 0.46); ctx.fillRect(w * 0.2, -h * 0.58, w * 0.2, h * 0.58 + 2); for (let n = 0; n < 6; n++) dot(ctx, -w / 2 + 64 + n * w * 0.088, -h * 0.17, 18, n % 2 ? "#e0672f" : "#f0b43c"); ctx.fillStyle = dark; ctx.fillRect(-w / 2 + 34, -h * 0.13, w * 0.54, 9); }
      const aw = w + 50, n = 9; for (let q = 0; q < n; q++) { ctx.fillStyle = q % 2 ? "#fff8ea" : dark; ctx.beginPath(); ctx.roundRect(-aw / 2 + (q * aw) / n, -h * (i ? 0.72 : 1.08), aw / n + 1, 62, [0, 0, 20, 20]); ctx.fill(); }
      if (i) { ctx.save(); if (night) { ctx.shadowColor = "#b88cff"; ctx.shadowBlur = 40; } label(ctx, ["", "Fruit Corner", "Fruit Corner", "Fruit Corner"][i], 0, -h * 0.82, 50 + i * 6, "#fff", { align: "center", weight: 700 }); ctx.restore(); }
      walker(ctx, w / 2 + 84, 8, [215, 212, 205, 198][i], { stand: true, dir: -1, coat: ["#5b7a4a", "#3f5f9a", "#c2553f", "#f0ead8"][i], pants: "#2c2a3a", hair: ["#2b1a14", "#4a3a34", "#8d8780", "#eeeae4"][i], hand: [20, -78 - Math.max(0, Math.sin(t * 7)) * 12] }); ctx.restore(); ctx.restore();
    });
    const a = 1 - span(t, 3.5, 3.8), y = H * (tall ? 0.885 : 0.93); if (a > 0) { ctx.save(); ctx.globalAlpha = a; const x1 = W * 0.1, x2 = W * 0.9; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x1, y - 3, x2 - x1, 6); ctx.fillStyle = "#fff"; ctx.fillRect(x1, y - 3, ((x2 - x1) * go) / 3, 6); YEARS.forEach(([v], i) => { const x = mix(x1, x2, i / 3), on = Math.max(0, 1 - Math.abs(go - i) * 2); dot(ctx, x, y, 13 + on * 9, "#fff"); label(ctx, v, x, y - 44 - on * 8, 38 + on * (tall ? 52 : 60), "#fff", { align: i ? (i === 3 ? "right" : "center") : "left", weight: 700 }); }); ctx.restore(); }
    calm(ctx, W, H, span(t, 3.5, 4.1), "18,12,40", 0.8);
  },
});
