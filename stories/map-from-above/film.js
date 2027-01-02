// From the whole country down to one small light, on a dark map.
import { dot, ease, glow, line, mix, poly, rand, span, story, tune } from "../../kit/story.js";
import { label } from "../../kit/ui.js";
import { box } from "../../kit/util.js";
import { calm, fly } from "../../kit/doc.js";

export default story({
  line: "It all started here.", accent: "#ff7a4a", bpm: 92, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "night", key: 45, scale: "minor" }); m.rise(s(0.6), s(2.2), 0.8); m.boom(s(2.25), 1); [0.5, 1, 1.5].forEach((a, i) => m.bell(s(a), 76 + i * 3, 0.8)); m.click(s(3), 1); },
  scene: ({ W, H, tall }) => {
    const shape = (n, x, y, r, rough = 1) => Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * 6.283, q = r * (0.78 + 0.17 * Math.sin(a * 2 + n) + 0.1 * Math.sin(a * 5 + n * 3) + 0.05 * rough * Math.sin(a * 11 + n) + 0.03 * rough * Math.sin(a * 23 + n * 2)); return [x + Math.cos(a) * q * 1.3, y + Math.sin(a) * q]; });
    const main = shape(2, 0, 0, 560), others = [shape(5, -1350, 260, 420), shape(8, 1380, -300, 460), shape(1, 1150, 620, 220), shape(4, -900, -660, 260)], towns = [[-420, 130, "Harbor", 0.5], [-130, -210, "Old mine", 1], [250, 90, "River town", 1.5]], goal = [330, -60], path = new Path2D(); main.forEach(([x, y], i) => path[i ? "lineTo" : "moveTo"](x, y)); path.closePath();
    const river = Array.from({ length: 40 }, (_, i) => [-180 + i * 20, -300 + i * 14 + Math.sin(i * 0.5) * 34]), roads = [[[-420, 130], [-280, -40], [-130, -210]], [[-130, -210], [40, -40], [250, 90]], [[250, 90], [300, 20], goal], [goal, [470, -130], [600, -110]], [[-420, 130], [-100, 190], [250, 90]]];
    return (ctx, t) => {
      ctx.fillStyle = "#0a1020"; ctx.fillRect(0, 0, W, H); ctx.save(); fly(ctx, W, H, t, tall ? [[0, 0, 0, 0.62, -0.06], [1.5, 20, 0, 0.9, 0], [2.6, goal[0], goal[1] - 20, 3.4, 0.04], [3.8, goal[0], goal[1] - 24, 3.7, 0.04], [6, goal[0], goal[1] - 34, 3.9, 0.03]] : [[0, 0, 0, 0.62, -0.06], [1.5, 40, -20, 1.05, 0], [2.6, goal[0], goal[1] - 20, 3.9, 0.04], [3.8, goal[0], goal[1] - 30, 4.2, 0.04], [6, goal[0], goal[1] - 36, 4.4, 0.03]]);
      const near = span(t, 1.7, 2.5); ctx.strokeStyle = "rgba(120,160,255,.07)"; ctx.lineWidth = 1.5; for (let i = -22; i < 23; i++) { ctx.beginPath(); ctx.moveTo(i * 120, -2000); ctx.lineTo(i * 120, 2000); ctx.moveTo(-2600, i * 120); ctx.lineTo(2600, i * 120); ctx.stroke(); }
      for (const o of others) { poly(ctx, o, "#121b30"); ctx.strokeStyle = "rgba(130,160,220,.25)"; ctx.lineWidth = 2; ctx.stroke(); } ctx.save(); ctx.shadowColor = "rgba(90,140,255,.55)"; ctx.shadowBlur = 60; ctx.fillStyle = "#1b2945"; ctx.fill(path); ctx.restore(); ctx.save(); ctx.clip(path);
      for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-120 + Math.sin(i) * 20, -150, 60 + i * 62, 36 + i * 44, 0.3, 0, 7); ctx.strokeStyle = `rgba(150,185,255,${0.14 - i * 0.008})`; ctx.lineWidth = 2; ctx.stroke(); } line(ctx, river, "#31518e", 9); for (let i = 0; i < 130; i++) { const a = rand(i) * 6.28, r = rand(i * 3) ** 2 * 130; ctx.fillStyle = `rgba(255,205,130,${0.25 + rand(i * 5) * 0.55})`; ctx.fillRect(goal[0] + Math.cos(a) * r * 1.3, goal[1] + Math.sin(a) * r, 2.6, 2.6); } ctx.restore();
      ctx.strokeStyle = "#7fa2ef"; ctx.lineWidth = 3.5; ctx.stroke(path); roads.forEach((r, i) => line(ctx, r, i === 2 ? "#ff7a4a" : "rgba(255,255,255,.35)", i < 3 ? 6 : 3, { k: ease.inOut(span(t, 0.45 + i * 0.45, 1.2 + i * 0.45)) })); line(ctx, roads[0], "#ff7a4a", 6, { k: ease.inOut(span(t, 0.5, 1.05)) }); line(ctx, roads[1], "#ff7a4a", 6, { k: ease.inOut(span(t, 1, 1.55)) });
      for (const [x, y, name, a] of towns) { const k = ease.back(span(t, a - 0.1, a + 0.25)); if (k <= 0) continue; dot(ctx, x, y, 13 * k, "#0a1020"); dot(ctx, x, y, 8 * k, "#fff"); ctx.globalAlpha = span(t, a, a + 0.3) * (1 - near); label(ctx, name, x + 22, y - 16, 34, "#dfe8ff", { weight: 550 }); ctx.globalAlpha = 1; }
      const drop = ease.back(span(t, 2.3, 2.75)), [gx, gy] = goal; if (t > 2.3) { for (let i = 0; i < 2; i++) { const q = (t * 0.7 + i / 2) % 1; ctx.beginPath(); ctx.ellipse(gx, gy, 46 * q, 24 * q, 0, 0, 7); ctx.strokeStyle = `rgba(255,122,74,${1 - q})`; ctx.lineWidth = 2; ctx.stroke(); } ctx.save(); ctx.translate(gx, gy - (1 - drop) * 120); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-8, -20, -24, -28, -24, -46); ctx.arc(0, -46, 24, Math.PI, 0); ctx.bezierCurveTo(24, -28, 8, -20, 0, 0); ctx.fillStyle = "#ff7a4a"; ctx.fill(); dot(ctx, 0, -46, 9.5, "#fff"); ctx.restore(); }
      ctx.restore(); glow(ctx, W / 2, H * 0.55, H * 0.5, "255,150,90", 0.12 * near); const day = t < 1.05 ? "Day 1" : t < 1.55 ? "Day 9" : "Day 14", a = span(t, 0.3, 0.6) * (1 - span(t, 3.4, 3.7)); if (a > 0) { const x = tall ? 90 : 110, y = tall ? 1560 : 930; ctx.globalAlpha = a; box(ctx, x - 26, y - 66, day.length * 38 + 46, 96, 20, "rgba(10,16,32,.85)"); label(ctx, day, x, y, 66, "#fff", { weight: 650 }); ctx.globalAlpha = 1; } calm(ctx, W, H, span(t, 3.5, 4.1), "8,12,24", 0.95);
    };
  },
});
