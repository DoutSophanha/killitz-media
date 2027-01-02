// Stairs that only go up, and still come back to where they started.
import { clamp, corners, dot, ease, glow, mix, move, poly, puff, sky, span, stars, story, tune, walker } from "../../kit/story.js";

export default story({
  line: "Enjoy the climb.", accent: "#ffd08a", bpm: 92, poster: 2.8,
  music: (m, s) => { tune(m, { mood: "night", key: 50, scale: "dream" }); for (let i = 0; i < 9; i++) m.wood(s(0.3 + i * 0.4), 60 + i * 2, 0.6); m.bell(s(3.9), 88, 0.8); },
  scene: ({ W, H, tall }) => {
    // Six steps down the screen on two sides, three steps back on the other two. In a flat drawing this closes, in the real world it never could.
    const L = 120, c = L * 0.866, s = L / 2, h = s / 3, way = [[c, s, 6], [-c, s, 6], [-c, -s, 3], [c, -s, 3]], P = [[0, 0]];
    for (const [x, y, n] of way) for (let i = 0; i < n; i++) P.push([P.at(-1)[0] + x, P.at(-1)[1] + y - h]);
    const spot = (u) => { const q = ((u % 18) + 18) % 18, i = Math.floor(q), f = ease.inOut(q - i); return [mix(P[i][0], P[i + 1][0], f), mix(P[i][1], P[i + 1][1], f) - Math.sin(f * Math.PI) * 12, P[i + 1][0] > P[i][0] ? 1 : -1]; };
    const arch = (ctx, x, y, side, w, tall2, color) => { ctx.save(); ctx.transform(1, side * 0.577, 0, 1, x, y); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-w / 2, tall2); ctx.lineTo(-w / 2, 0); ctx.arc(0, 0, w / 2, Math.PI, 0); ctx.lineTo(w / 2, tall2); ctx.fill(); ctx.restore(); };
    const castle = (ctx, [top, left, right, low], lit) => {
      for (const i of [0, 1, 2, 3, 4, 5, 17, 16, 15, 14, 13, 6, 7, 8, 9, 10, 11, 12]) {
        const [x, y] = P[i], g = (a) => { const q = ctx.createLinearGradient(0, y, 0, 980); q.addColorStop(0, a); q.addColorStop(1, low); return q; };
        poly(ctx, [[x - c, y], [x + 1, y + s], [x + 1, y + 1400], [x - c, y + 1400]], g(left)); poly(ctx, [[x, y + s], [x + c, y], [x + c, y + 1400], [x, y + 1400]], g(right)); poly(ctx, [[x - c, y], [x, y - s], [x + c, y], [x, y + s]], top);
      }
      for (const [i, q] of [[7, 1], [9, 1], [11, 1], [13, -1], [14, -1]]) { const [x, y] = P[i], a = [x + q * c / 2, y + s / 2 + 92]; if (lit) glow(ctx, a[0], a[1] + 30, 120, "255,200,110", 0.5 * lit); arch(ctx, ...a, -q, 44, 74, lit > 0.3 ? "#ffd98a" : "#6b2850"); }
    };
    return (ctx, t) => {
      const night = ease.inOut(span(t, 3.1, 4.3)), out = ease.inOut(span(t, 0.9, 2.6)), end = ease.inOut(span(t, 3.2, 4.4)), hero = Math.min(8.2 + t * 1.15, 12), fit = tall ? 0.86 : 1;
      sky(ctx, W, H, "#ff9d7a", "#ffc79a", "#ffe6c4"); if (night) { ctx.globalAlpha = night; sky(ctx, W, H, "#171a4a", "#3b2f78", "#8a5a96"); ctx.globalAlpha = night; stars(ctx, W, H * 0.6, t, 130); ctx.globalAlpha = 1; }
      glow(ctx, W * 0.8, H * 0.24, 420, "255,240,200", 0.55); dot(ctx, W * 0.8, H * 0.24, 70, "#fff3d6");
      const z = mix(2.5, 1, out) * fit, [hx, hy] = spot(hero), cx = mix(hx, c * 1.5, out), cy = mix(hy - 70, tall ? 260 : 200, out), my = tall ? 960 : mix(600, 590, end);
      for (const [x, y, k] of [[-760, 330, 0.34], [860, 250, 0.42], [-470, 120, 0.2]]) { ctx.save(); ctx.globalAlpha = 0.5; ctx.translate(W / 2 + x * (1 + (z - 1) * 0.25) * (tall ? 0.6 : 1), my + y - 190); ctx.scale(k, k); castle(ctx, night > 0.5 ? ["#9a86c8", "#5a4a96", "#483a82", "#8a5a96"] : ["#fff0dc", "#f5b196", "#ea9a92", "#ffe0c0"], 0); ctx.restore(); }
      for (let i = 0; i < 4; i++) puff(ctx, ((i * 620 + t * 20) % (W + 600)) - 300, H * (0.46 + (i % 2) * 0.12), 230, night > 0.5 ? "rgba(160,130,200,.35)" : "rgba(255,255,255,.55)");
      ctx.save(); ctx.translate(W / 2, my); ctx.scale(z, z); ctx.translate(-cx, -cy); castle(ctx, ["#fff1dc", "#ef7f6c", "#b84a72", "#ffc9a4"], 0); if (night) { ctx.globalAlpha = night; castle(ctx, ["#c9b4ec", "#6a4fa8", "#45368a", "#8a5a96"], night); ctx.globalAlpha = 1; }
      const who = [[hero, "#ffcf3f", "#2a3a7a", 1], [1.5 + t * 1.15, "#2f9a9a", "#1f4a5a"], [5 + t * 1.15, "#fff", "#6b2850"], [14.6 + t * 1.15, "#3b5bd0", "#22306a"]].map(([u, coat, pants, me]) => ({ u, coat, pants, me, p: spot(u) })).sort((a, b) => a.p[1] - b.p[1]);
      for (const { u, coat, pants, me, p: [x, y, d] } of who) { const rest = me && hero >= 12; ctx.fillStyle = "rgba(90,20,60,.22)"; ctx.beginPath(); ctx.ellipse(x, y + 4, 34, 11, 0, 0, 7); ctx.fill(); if (rest) glow(ctx, x - 40, y - 96, 210, "255,205,120", 0.9 * night); walker(ctx, x, y + 2, 138, { k: u / 2, dir: me && rest ? -1 : d, stand: rest, coat, pants, hand: me ? [rest ? 27 : 20, rest ? -80 : -58] : undefined, long: !me && coat === "#fff" }); if (me) { const a = rest ? [x - 40, y - 98] : [x + d * 29, y - 62]; ctx.fillStyle = "#6b2850"; ctx.beginPath(); ctx.roundRect(a[0] - 13, a[1] - 15, 26, 34, 6); ctx.fill(); ctx.fillStyle = "#ffe08a"; ctx.fillRect(a[0] - 8, a[1] - 8, 16, 20); } }
      ctx.restore();
      const g = ctx.createLinearGradient(0, H * 0.78, 0, H), rgb = night > 0.5 ? "70,48,120" : "255,214,178"; g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(1, `rgba(${rgb},${0.85 * out})`); ctx.fillStyle = g; ctx.fillRect(0, H * 0.78, W, H * 0.22);
      corners(ctx, W, H, 0.22 + night * 0.15, "60,10,50");
    };
  },
});
