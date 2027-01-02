// Rough paper shapes jump into place and turn into one big eye.
import { ease, rand, span, story, tune } from "../../kit/story.js";
import { spring } from "../../kit/util.js";
import { grain, lay, nudge, overlay, piece, show, step, torn } from "../../kit/paper.js";

export default story({
  line: "Look again.", ink: "#f5ead6", accent: "#f5ead6", glowing: false, bpm: 132, poster: 3.3, grain: 0.02,
  music: (m, s) => { tune(m, { mood: "groove", key: 43, scale: "minor" }); for (let i = 0; i < 9; i++) m.paper(s(0.1 + i * 0.28), 0.9); m.boom(s(2.6), 0.8); },
  scene: ({ W, H, tall }) => {
    const k = tall ? 0.94 : 1, cy = tall ? 950 : 590, g = grain(W, H, 60), P = (w, h, pts, color, n) => piece(w + 120, h + 120, (x) => lay(x, torn(pts, n, 7, 16), color, { high: 0.9 }));
    const bars = Array.from({ length: 9 }, (_, i) => ({ p: P(240, 1500, [[-90 - rand(i) * 20, -720], [80 + rand(i * 3) * 30, -740], [100, 720], [-100 + rand(i * 5) * 40, 740]], ["#e5482d", "#1c1a1d", "#e9a13b", "#e5482d", "#2f6f73"][i % 5], i), x: (i - 4) * 235, at: 0.05 + i * 0.08, up: i % 2 }));
    const E = [[0, 0, P(1120, 620, Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283; return [Math.cos(a) * 520, Math.sin(a) * 265 * (0.75 + 0.25 * Math.abs(Math.sin(a)))]; }), "#f5ead6", 3), 1.35], [0, 0, P(460, 460, Array.from({ length: 11 }, (_, i) => { const a = (i / 11) * 6.283; return [Math.cos(a) * 205, Math.sin(a) * 205]; }), "#2f6f73", 5), 1.65], [0, 0, P(250, 250, Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * 6.283; return [Math.cos(a) * 104, Math.sin(a) * 104]; }), "#1c1a1d", 7), 1.9], [62, -66, P(90, 90, [[-30, -26], [28, -30], [32, 24], [-24, 30]], "#f5ead6", 9), 2.1]];
    const lash = Array.from({ length: 7 }, (_, i) => ({ p: P(70, 230, [[-26, 100], [24, 100], [8, -104], [-6, -100]], "#1c1a1d", i + 20), a: -1.15 + i * 0.383, at: 2.2 + i * 0.07 }));
    return (ctx, t0) => {
      const t = step(t0, 60), j = (n) => nudge(t, n);
      ctx.fillStyle = "#e9a13b"; ctx.fillRect(0, 0, W, H);
      const clear = ease.inOut(span(t, 1.05, 1.5)), all = ease.inOut(span(t, 2.55, 2.9));
      if (all > 0) { ctx.fillStyle = "#e5482d"; ctx.fillRect(0, 0, W, H * all); }
      bars.forEach((b, i) => { const q = ease.out(span(t, b.at, b.at + 0.35)), off = (1 - q) * (b.up ? -1700 : 1700) + clear * (b.up ? -1 : 1) * (tall ? 1500 : 960), [a, c, r] = j(i); show(ctx, b.p, W / 2 + b.x + a, H / 2 + off + c, (rand(i) - 0.5) * 0.14 + r, tall ? 1.3 : 1); });
      const lookx = t > 2.9 ? (t < 3.5 ? -110 : t < 4.1 ? 110 : 0) : 0, lid = t > 4.9 && t < 5.1 ? 0.12 : 1;
      E.forEach(([x, y, p, at], i) => { if (t < at) return; const q = spring(t, at, 12, 0.3), [a, b, r] = j(i + 30); ctx.save(); ctx.translate(W / 2, cy); ctx.scale(1, lid); show(ctx, p, (x + (i ? lookx : 0) + a) * k, (y + b) * k, r + (1 - q) * 0.8, k * q); ctx.restore(); });
      lash.forEach((l, i) => { if (t < l.at) return; const q = spring(t, l.at, 12, 0.3), [a, b, r] = j(i + 50), e = l.a; show(ctx, l.p, W / 2 + (Math.sin(e) * 560 + a) * k, cy + (-Math.cos(e) * 330 * lid + b) * k, e * 0.75 + r, k * q); });
      overlay(ctx, g, 0.55);
    };
  },
});
