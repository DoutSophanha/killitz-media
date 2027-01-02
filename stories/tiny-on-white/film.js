// Everybody shouts. Then the page is empty, and one very small thing is left.
import { ease, mix, rand, span, story, tune } from "../../kit/story.js";
import { spring } from "../../kit/util.js";
import { grain, lay, nudge, overlay, piece, rect, show, step, torn } from "../../kit/paper.js";

export default story({
  line: "Small is enough.", ink: "#26211f", glowing: false, bpm: 92, poster: 1.2, grain: 0.018,
  music: (m, s) => { tune(m, { mood: "calm", key: 55, from: 8 }); for (let i = 0; i < 10; i++) m.paper(s(0.05 + i * 0.1), 1); m.every(0, s(1.6), 0.5, (b) => m.clap(b, 0.7)); m.whoosh(s(1.9), 0.9, 1); m.bell(s(3.2), 91, 1); },
  scene: ({ W, H, tall }) => {
    const g = grain(W, H, 50), ring = (n, a, b) => Array.from({ length: n * 2 }, (_, i) => { const q = (i / n) * Math.PI, r = i % 2 ? a : b; return [Math.cos(q) * r, Math.sin(q) * r]; }), round = (r, sx = 1, sy = 1) => Array.from({ length: 30 }, (_, i) => [Math.cos(i * 0.2094) * r * sx, Math.sin(i * 0.2094) * r * sy]);
    const make = [(x) => { lay(x, torn(ring(16, 235, 315), 1, 1), "#ff4b33"); lay(x, torn(round(170), 2, 1), "#ffd23e", { high: 0.5 }); for (let i = 0; i < 3; i++) lay(x, torn(rect(210 - i * 50, 26, 0, i * 52 - 52), i, 1), "#1e1b1c", { high: 0.2 }); },
      (x) => { lay(x, torn([[-330, -90], [150, -90], [150, -190], [340, 0], [150, 190], [150, 90], [-330, 90]], 3, 1), "#2f62e0"); lay(x, torn(round(44), 4, 1), "#fff", { high: 0.3 }); },
      (x) => { lay(x, torn([[-270, -170], [270, -190], [280, 110], [40, 120], [-60, 230], [-70, 120], [-270, 130]], 5, 1), "#ff9ac0"); for (const q of [-120, 0, 120]) { lay(x, torn([[q - 24, -130], [q + 24, -130], [q + 14, 10], [q - 14, 10]], q, 1), "#1e1b1c", { high: 0.3 }); lay(x, torn(round(22).map(([a, b]) => [a + q, b + 52]), q, 1), "#1e1b1c", { high: 0.3 }); } },
      (x) => { lay(x, torn([[-210, -50], [120, -190], [120, 190], [-210, 50]], 6, 1), "#15a58a"); lay(x, torn(rect(110, 130, -240, 0), 7, 1), "#1e1b1c"); lay(x, torn([[-180, 50], [-90, 80], [-110, 190], [-190, 180]], 8, 1), "#1e1b1c"); for (const a of [-0.45, 0, 0.45]) { const c = Math.cos(a), s = Math.sin(a), q = (r, w) => [c * r - s * w + 60, s * r + c * w]; lay(x, torn([q(130, -14), q(250, -18), q(250, 18), q(130, 14)], 9, 1), "#ffd23e", { high: 0.4 }); } },
      (x) => { lay(x, torn(ring(9, 130, 280), 10, 1), "#ffd23e"); lay(x, torn(ring(9, 60, 150), 11, 1), "#ff4b33", { high: 0.5 }); },
      (x) => { lay(x, torn(rect(560, 230), 12, 1), "#7a4be0"); for (let i = 0; i < 6; i++) lay(x, torn([[-280 + i * 100, -115], [-240 + i * 100, -115], [-290 + i * 100, 115], [-330 + i * 100, 115]].map(([a, b]) => [Math.max(-280, a), b]), i, 0), "#ffd23e", { high: 0 }); }].map((f) => piece(800, 800, f));
    const spots = tall ? [[0.2, 0.14, 0], [0.75, 0.2, 2], [0.3, 0.36, 1], [0.8, 0.45, 4], [0.22, 0.56, 3], [0.7, 0.68, 0], [0.3, 0.77, 5], [0.85, 0.87, 2], [0.2, 0.93, 4], [0.5, 0.05, 5], [0.55, 0.52, 2], [0.6, 0.98, 1]] : [[0.1, 0.2, 0], [0.36, 0.14, 2], [0.66, 0.16, 1], [0.92, 0.22, 4], [0.14, 0.75, 1], [0.42, 0.86, 3], [0.67, 0.8, 0], [0.91, 0.78, 2], [0.02, 0.5, 5], [0.98, 0.5, 5], [0.28, 0.48, 4], [0.76, 0.48, 3]];
    // the small thing: a scooter, big here and shown very small
    const moto = piece(620, 480, (x) => { const P = (d) => new Path2D(d), red = "#f0412e"; for (const q of [-165, 165]) { lay(x, torn(round(72).map(([a, b]) => [a + q, b + 130]), 3, 0), "#26211f", { high: 0.3 }); lay(x, torn(round(34).map(([a, b]) => [a + q, b + 130]), 4, 0), "#f4efe6", { high: 0.1 }); } lay(x, P("M-270 70 C-260 -30 -190 -50 -90 -40 L-40 -40 C-10 -40 0 60 20 80 L90 80 C100 40 90 -90 100 -150 L150 -150 C160 -60 170 30 215 70 C240 100 250 130 235 130 C215 50 120 50 95 130 L-90 130 C-110 40 -220 40 -250 130 C-270 120 -272 90 -270 70 Z"), red, { high: 0.5 }); lay(x, P("M-210 -82 L-50 -82 C-30 -82 -30 -46 -50 -46 L-210 -46 C-240 -46 -240 -82 -210 -82 Z"), "#26211f", { high: 0.3 }); lay(x, P("M60 -205 L160 -205 C180 -205 180 -180 160 -180 L60 -180 C40 -180 40 -205 60 -205 Z"), "#26211f", { high: 0.3 }); lay(x, torn(round(30).map(([a, b]) => [a + 158, b - 140]), 5, 0), "#ffe08a", { high: 0.2 }); });
    return (ctx, t0) => {
      const t = step(t0, 60); ctx.fillStyle = "#f7f3ea"; ctx.fillRect(0, 0, W, H); const q = ctx.createLinearGradient(0, 0, W, H); q.addColorStop(0, "rgba(255,255,255,.7)"); q.addColorStop(1, "rgba(170,150,120,.28)"); ctx.fillStyle = q; ctx.fillRect(0, 0, W, H);
      const cx = W * 0.5, cy = H * (tall ? 0.5 : 0.56), stay = ease.inOut(span(t, 2.9, 3.7)), size = mix(tall ? 0.86 : 0.8, tall ? 0.36 : 0.32, stay), [a, b, r] = nudge(t, 1, 0.8); if (t > 1.3) { ctx.fillStyle = `rgba(70,50,30,${0.1 * stay})`; ctx.beginPath(); ctx.ellipse(cx + 6, cy + 205 * size, 250 * size, 14 * size, 0, 0, 7); ctx.fill(); } if (t > 1.3) show(ctx, moto, cx + a + (stay < 1 ? Math.sin(t * 9) * 0 : 0), cy + b, r, size);
      spots.forEach(([x, y, k], i) => { const at = 0.02 + i * 0.045, p = spring(t, at, 13, 0.4), px = W * x, py = H * y, dx = px - cx, dy = py - cy, l = Math.hypot(dx, dy) || 1, go = span(t, 1.7 + rand(i) * 0.35, 3.3 + rand(i) * 0.3) ** 2 * 2100, [u, v, w] = nudge(t, i + 5, 3); show(ctx, make[k], px + (dx / l) * go + u, py + (dy / l) * go + v, (rand(i * 7) - 0.5) * 0.6 + w * 2 + go * 0.0012 * (i % 2 ? 1 : -1), p * (tall ? 1.02 : 0.96)); });
      overlay(ctx, g, 0.5);
    };
  },
});
