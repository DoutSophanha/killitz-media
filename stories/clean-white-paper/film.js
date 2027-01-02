// A very clean page. The marker shows what to read, and a small drawing shows what it means.
import { dot, ease, glow, line, mix, poly, rand, span, story, tune } from "../../kit/story.js";
import { box } from "../../kit/util.js";
import { calm, fly, marker, page, rows } from "../../kit/doc.js";
import { show } from "../../kit/paper.js";

export default story({
  line: "Make it simple.", ink: "#17151c", accent: "#7540fa", bpm: 96, poster: 3.4,
  music: (m, s) => { tune(m, { mood: "calm", key: 52 }); [0.7, 1.5, 2.3].forEach((a, i) => m.pop(s(a), 0.7, 72 + i * 4)); m.paper(s(0.05), 0.6); },
  scene: ({ W, H, tall }) => {
    const sheet = page(860, 1060, (x) => {
      rows(x, ["Why does", "bread rise?"], -350, -350, 124, { ink: "#17151c", weight: 600, lead: 1, track: -0.035 });
      rows(x, ["Yeast is alive. It eats the sugar", "in the dough. Then it makes tiny", "bubbles of gas. The dough holds", "them in, and the bread grows."], -350, -80, 48, { ink: "#2c2933" });
      x.fillStyle = "#e6e3ec"; for (const [w, y] of [[700, 250], [640, 300], [690, 350], [420, 400]]) x.fillRect(-350, y, w, 14);
    }, { color: "#ffffff", rough: 0, high: 1 });
    return (ctx, t) => {
      ctx.fillStyle = "#eeecf3"; ctx.fillRect(0, 0, W, H); glow(ctx, W * 0.3, H * 0.2, H, "255,255,255", 0.7);
      ctx.save(); fly(ctx, W, H, t, tall ? [[0, -430, 0, 1.05, -0.02], [0.7, -430, -60, 1.14, 0], [2.6, -430, -20, 1.16, 0], [3.4, 470, 10, 1.05, 0], [6, 470, 0, 1.02, 0]] : [[0, -430, -40, 1.02, -0.02], [0.7, -410, -30, 1.45, 0], [2.6, -410, 20, 1.5, 0], [3.4, 20, 0, 0.94, 0], [4, 470, 0, 0.98, 0], [6, 470, -10, 1.02, 0]]);
      show(ctx, sheet, -430, 0); ctx.save(); ctx.translate(-430, 0); const M = [[-350, -96, 312, 0.7], [-6, -96, 352, 1.05], [184, -24, 190, 1.5], [-350, 48, 350, 1.7], [60, 120, 250, 2.3]]; for (const [x, y, w, a] of M) marker(ctx, x, y, w, 56, ease.out(span(t, a, a + 0.35)), a < 1.4 ? "#ffe66b" : a < 2.2 ? "#bfe8ff" : "#ffc9dc"); ctx.restore();
      const up = ease.inOut(span(t, 2.5, 3.9)), y0 = 330, h = mix(120, 330, up), w = mix(230, 300, up), x0 = 470; ctx.save(); ctx.shadowColor = "rgba(40,30,80,.16)"; ctx.shadowBlur = 50; ctx.shadowOffsetY = 24; box(ctx, x0 - 360, y0 - 620, 720, 760, 44, "#fff"); ctx.restore();
      ctx.beginPath(); ctx.moveTo(x0 - w, y0); ctx.bezierCurveTo(x0 - w * 1.18, y0 - h * 1.25, x0 + w * 1.18, y0 - h * 1.25, x0 + w, y0); ctx.closePath(); ctx.save(); ctx.clip(); ctx.fillStyle = "#f3cf94"; ctx.fillRect(x0 - 400, y0 - 500, 800, 520); ctx.fillStyle = `rgba(190,106,40,${up * 0.55})`; ctx.fillRect(x0 - 400, y0 - 500, 800, 520); ctx.fillStyle = "rgba(255,244,214,.55)"; ctx.beginPath(); ctx.ellipse(x0 - w * 0.3, y0 - h * 0.78, w * 0.4, h * 0.13, -0.2, 0, 7); ctx.fill();
      for (let i = 0; i < 15; i++) { const a = rand(i * 7.3 + 1), b = rand(i * 3.9 + 4), r = (12 + ((i * 7) % 5) * 6) * ease.back(span(t, 2.4 + i * 0.07, 2.9 + i * 0.07)) * mix(0.8, 1.25, up); dot(ctx, x0 - w * 0.72 + a * w * 1.44, y0 - h * (0.12 + b * 0.62), Math.max(0, r), "rgba(255,250,235,.8)"); } ctx.restore();
      line(ctx, [[x0 - 320, y0 + 4], [x0 + 320, y0 + 4]], "#17151c", 9); for (const s of [-1, 1]) { const q = span(t, 3, 3.6); line(ctx, [[x0 + s * 330, y0 - 60], [x0 + s * 330, y0 - 60 - 220 * q]], "#7540fa", 9); if (q > 0.3) poly(ctx, [[x0 + s * 330 - 24, y0 - 50 - 220 * q], [x0 + s * 330 + 24, y0 - 50 - 220 * q], [x0 + s * 330, y0 - 92 - 220 * q]], "#7540fa"); }
      ctx.restore(); calm(ctx, W, H, span(t, 3.5, 4.1), "238,236,243", 1);
    };
  },
});
