// A red line draws itself over an old map, and a small plane follows it.
import { corners, dot, ease, line, mix, poly, rand, sky, span, story, tune } from "../../kit/story.js";
import { grain, overlay } from "../../kit/paper.js";

export default story({
  line: "The long way is the story.", ink: "#4a2c17", accent: "#c8321f", bpm: 112, poster: 2.7,
  music: (m, s) => { tune(m, { mood: "epic", key: 50 }); m.paper(0.05, 1); [0.9, 1.9, 2.9, 3.7].forEach((a, i) => m.wood(s(a), 72 + i * 3, 1)); m.bell(s(3.7), 88, 1); },
  scene: ({ W, H, tall }) => {
    const stops = tall ? [[190, 1400], [560, 1190], [330, 930], [820, 800], [700, 560]] : [[230, 860], [620, 620], [960, 800], [1290, 450], [1660, 560]], g = grain(W, H, 60), path = [];
    for (let i = 0; i < 4; i++) { const [a, b] = [stops[i], stops[i + 1]], up = (i % 2 ? 1 : -1) * 90; for (let q = 0; q < 24; q++) { const u = q / 24; path.push([mix(a[0], b[0], u) + (tall ? Math.sin(u * Math.PI) * up : 0), mix(a[1], b[1], u) + (tall ? 0 : Math.sin(u * Math.PI) * up)]); } } path.push(stops[4]);
    const land = (n, x, y, r) => Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * 6.283, q = r * (0.75 + 0.2 * Math.sin(a * 2 + n) + 0.14 * Math.sin(a * 5 + n * 3) + 0.06 * Math.sin(a * 11 + n)); return [x + Math.cos(a) * q * 1.25, y + Math.sin(a) * q]; });
    const lands = (tall ? [[1, 170, 1420, 260], [2, 620, 1180, 230], [3, 250, 890, 220], [4, 900, 800, 260], [5, 640, 530, 210], [6, 60, 560, 130]] : [[1, 190, 880, 260], [2, 600, 560, 260], [3, 1010, 880, 230], [4, 1310, 400, 260], [5, 1720, 640, 260], [6, 980, 330, 110]]).map((a) => land(...a));
    return (ctx, t) => {
      sky(ctx, W, H, "#e9d3a4", "#e2c48d"); const u = ease.inOut(span(t, 0.3, 3.7)) * 0.4 + span(t, 0.3, 3.7) * 0.6, at = path[Math.min(path.length - 1, Math.floor(u * (path.length - 1)))], z = mix(1.5, 1, ease.inOut(span(t, 2, 4)));
      ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-mix(at[0], W / 2, ease.inOut(span(t, 2, 4))), -mix(at[1], H / 2, ease.inOut(span(t, 2, 4)))); ctx.fillStyle = "#e4c993"; ctx.fillRect(-900, -900, W + 1800, H + 1800);
      ctx.strokeStyle = "rgba(120,80,40,.17)"; ctx.lineWidth = 2; for (let i = -6; i < 24; i++) { ctx.beginPath(); ctx.moveTo(i * 130, -900); ctx.lineTo(i * 130, H + 900); ctx.moveTo(-900, i * 130); ctx.lineTo(W + 900, i * 130); ctx.stroke(); }
      for (const l of lands) { for (const q of [34, 18]) { ctx.beginPath(); l.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x, y)); ctx.closePath(); ctx.strokeStyle = `rgba(120,80,40,${q === 34 ? 0.1 : 0.16})`; ctx.lineWidth = q * 2; ctx.stroke(); } poly(ctx, l, "#f4e6c2"); ctx.strokeStyle = "#7b5330"; ctx.lineWidth = 4; ctx.stroke(); const [mx, my] = l.reduce((a, p) => [a[0] + p[0] / 60, a[1] + p[1] / 60], [0, 0]); for (let i = 0; i < 7; i++) { const x = mx + (rand(i + mx) - 0.5) * 260, y = my + 34 + (rand(i * 3 + my) - 0.5) * 150; ctx.strokeStyle = "rgba(123,83,48,.6)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x, y - 30); ctx.lineTo(x + 20, y); ctx.stroke(); } }
      const sx = W * (tall ? 0.14 : 0.5), sy = H * (tall ? 0.6 : 0.56) + Math.sin(t * 2) * 6; poly(ctx, [[sx - 50, sy], [sx + 50, sy], [sx + 34, sy + 26], [sx - 34, sy + 26]], "#7b5330"); poly(ctx, [[sx, sy - 8], [sx, sy - 80], [sx + 44, sy - 14]], "#fbf3dc"); poly(ctx, [[sx - 6, sy - 8], [sx - 6, sy - 60], [sx - 36, sy - 12]], "#fbf3dc");
      const tip = line(ctx, path, "#c8321f", 13, { k: u });
      stops.forEach(([x, y], i) => { const k = ease.back(span(u * 4, i - 0.08, i + 0.14)); if (i && k <= 0.01) return; dot(ctx, x, y, 26 * (i ? k : 1), "#c8321f"); dot(ctx, x, y, 12 * (i ? k : 1), "#fbf3dc"); });
      const n = path[Math.min(path.length - 1, Math.floor(u * (path.length - 1)) + 2)], turn = Math.atan2(n[1] - tip[1], n[0] - tip[0]); if (u < 0.995) Object.assign(ctx, { turnWas: turn });
      for (const [c, d] of [["rgba(80,40,20,.25)", 26], ["#2f4858", 0]]) { ctx.save(); ctx.translate(tip[0] + d * 0.5, tip[1] + d); ctx.rotate(u < 0.97 ? turn : tall ? -1.9 : 0.35); ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, 62, 13, 0, 0, 7); ctx.fill(); poly(ctx, [[14, 0], [-14, -74], [-32, -74], [-16, 0], [-32, 74], [-14, 74]], c); poly(ctx, [[-44, 0], [-60, -28], [-70, -28], [-60, 0], [-70, 28], [-60, 28]], c); ctx.restore(); }
      ctx.setTransform(1, 0, 0, 1, 0, 0); overlay(ctx, g, 0.5); ctx.strokeStyle = "rgba(110,70,30,.14)"; ctx.lineWidth = 5; for (const x of [W / 3, W * 0.667]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } corners(ctx, W, H, 0.45, "90,50,10");
    };
  },
});
