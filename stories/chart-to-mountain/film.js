// A flat line in an app grows up and becomes the path of a small team.
import { dot, ease, glow, line, mix, poly, puff, ridge, sky, span, story, tree, tune, walker } from "../../kit/story.js";
import { box } from "../../kit/util.js";

const P = [[-0.2, 0], [0, 0.03], [0.1, 0.1], [0.2, 0.05], [0.33, 0.36], [0.44, 0.3], [0.57, 0.68], [0.65, 0.62], [0.755, 1], [0.9, 1.01], [1, 0.6], [1.2, 0.3]], flat = [0.1, 0.1, 0.16, 0.07, 0.15, 0.1, 0.18, 0.11, 0.17, 0.12, 0.16, 0.1];
export default story({
  line: "Uphill, together.", ink: "#3a1230", logo: "#fff3e2", glowing: false, bpm: 104, poster: 5,
  music: (m, s) => { tune(m, { mood: "epic", key: 48 }); m.pop(s(0.3), 0.6, 72); m.whoosh(s(1.2), 1.1, 0.6); m.bell(s(4.1), 88, 0.9); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const open = ease.inOut(span(t, 1, 2.2)), up = ease.inOut(span(t, 1.1, 3)), base = tall ? 1330 : 900, high = tall ? 660 : 500;
    const y = (i) => base - mix(flat[i] * (tall ? 1.9 : 1.15) + (tall ? 0.35 : 0.22), P[i][1], up) * high, x = (i) => W * mix(P[i][0] * (tall ? 0.72 : 0.62) + (tall ? 0.14 : 0.19), P[i][0], open), pts = P.map((_, i) => [x(i), y(i)]);
    const where = (u) => { let i = 0; while (i < P.length - 2 && u > P[i + 1][0]) i++; const q = span(u, P[i][0], P[i + 1][0]); return [mix(x(i), x(i + 1), q), mix(y(i), y(i + 1), q)]; };
    ctx.fillStyle = "#ff6f4e"; ctx.fillRect(0, 0, W, H); dot(ctx, W * 0.08, H * 0.9, 330, "#ff8a5f"); dot(ctx, W * 0.94, H * 0.1, 260, "#ff8a5f");
    const cw = mix(W * (tall ? 0.86 : 0.72), W + 120, open), ch = mix(tall ? 980 : 760, H + 120, open), cx = (W - cw) / 2, cy = mix(tall ? 950 : 540, H / 2, open) - ch / 2, r = mix(52, 0, open);
    box(ctx, cx + 10, cy + 30, cw, ch, r, "rgba(110,20,30,.25)"); box(ctx, cx, cy, cw, ch, r, "#fff7ec"); ctx.save(); ctx.clip();
    if (open > 0) { ctx.save(); ctx.globalAlpha = open; sky(ctx, W, H, "#ff9d76", "#ffc79a", "#ffe9c4"); const sx = W * (tall ? 0.28 : 0.27), sy = mix(base, tall ? 800 : 500, ease.soft(span(t, 1.6, 4.4))); glow(ctx, sx, sy, 620, "255,250,215", 0.75); dot(ctx, sx, sy, tall ? 96 : 104, "#fff9e0"); puff(ctx, W * 0.1 + t * 12, H * 0.34, 240, "rgba(255,255,255,.55)"); puff(ctx, W * 0.94 - t * 9, H * (tall ? 0.3 : 0.38), 210, "rgba(255,255,255,.5)"); ridge(ctx, W, H, base - 190, 150, "#f2a08a", 2, 200, 330); ridge(ctx, W, H, base - 90, 110, "#cf7482", 5, 0, 260); ctx.restore(); }
    const go = mix(0.3, 0.885, span(t, 0.9, 4.3)), size = tall ? 168 : 170, near = Math.sin(span(t, 1.3, 4.3) * Math.PI) ** 0.8, zoom = 1 + near * (tall ? 0.55 : 0.75), [zx, zy] = where(go - 0.05);
    ctx.translate(mix(zx, W / 2, near), mix(zy, tall ? 1010 : 640, near)); ctx.scale(zoom, zoom); ctx.translate(-zx, -zy);
    ctx.globalAlpha = 1 - open; for (let i = 0; i < 5; i++) { ctx.fillStyle = "#f0dfcd"; ctx.fillRect(cx + 70, cy + ch * (0.24 + i * 0.15), cw - 140, 4); } box(ctx, cx + 70, cy + 58, 250, 30, 15, "#3a1230"); box(ctx, cx + 70, cy + 106, 150, 20, 10, "#e6cfc0"); for (let i = 0; i < 3; i++) box(ctx, cx + cw - 130 - i * 84, cy + 58, 64, 34, 17, i ? "#f0dfcd" : "#ff6f4e"); ctx.globalAlpha = 1;
    const fill = ctx.createLinearGradient(0, base - high, 0, H); fill.addColorStop(0, `rgba(${[mix(255, 122, up), mix(150, 44, up), mix(120, 92, up)].map(Math.round)},${mix(0.45, 1, up)})`); fill.addColorStop(1, `rgba(${[mix(255, 58, up), mix(240, 18, up), mix(225, 48, up)].map(Math.round)},${mix(0, 1, up)})`); poly(ctx, [...pts, [W * 1.3, H + 900], [-W * 0.3, H + 900]], fill);
    ctx.save(); ctx.globalAlpha = up; for (const i of [4, 6, 8]) { const [a, b] = pts[i], n = i === 8 ? pts[9] : [a + 10, b + 4]; poly(ctx, [[a, b], n, [n[0] + W * 0.09, base + 200], [n[0] - W * 0.03, base + 200], [a + W * 0.004, mix(b, base, 0.35)]], "rgba(40,8,40,.24)"); } ctx.restore();
    if (up > 0.6) for (const [u, s] of [[0.05, 120], [0.155, 90], [0.47, 80], [0.965, 86]]) { const [a, b] = where(u); tree(ctx, a, b + 8, s * ease.back(span(t, 2.4, 3)), "#3a1230", "#3a1230", "pine"); }
    line(ctx, pts, "#fff3e2", 24); line(ctx, pts, "#ff4f3a", 15); pts.forEach(([a, b], i) => { if (i % 2 === 0 || up < 0.5) { dot(ctx, a, b, 18, "#fff7ec"); dot(ctx, a, b, 11, "#ff4f3a"); } });
    const team = [["#1f7a8c", "#4a2b20"], ["#ffc53d", "#15131a"], ["#3a5bd9", "#8a4a2c"], ["#f4f0ff", "#2a1d1a"]];
    team.forEach(([coat, hair], i) => { const [a, b] = where(go - i * (tall ? 0.056 : 0.038) * mix(1.6, 1, open)), still = t < 0.9 || t > 4.3, top = !i && t > 4.2; walker(ctx, a, b - 8, size, { k: t * 1.15 + i * 0.23, stand: still, coat, hair, pants: "#2b1030", skin: ["#d9a07a", "#8b5a3c", "#f0c19a", "#b97a52"][i], lean: still ? 0 : 0.14, hand: top ? [14, -104] : undefined, hat: (c) => box(c, -21, -79, 13, 27, 6, "#ff6f4e") }); if (top) { const q = ease.back(span(t, 4.2, 4.6)), fx = a + size * 0.14, fy = b - size * 1.02; ctx.strokeStyle = "#2b1030"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(fx, b - size * 0.6); ctx.lineTo(fx, fy - 70 * q); ctx.stroke(); ctx.fillStyle = "#ff4f3a"; ctx.beginPath(); ctx.moveTo(fx, fy - 74 * q); ctx.quadraticCurveTo(fx + 44, fy - 92 * q + Math.sin(t * 6) * 8, fx + 96 * q, fy - 66 * q); ctx.lineTo(fx + 92 * q, fy - 8 * q); ctx.quadraticCurveTo(fx + 44, fy - 30 * q + Math.sin(t * 6) * 8, fx, fy - 14 * q); ctx.fill(); } });
    ctx.restore();
  },
});
