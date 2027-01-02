// A plan on blue paper: dots, dashes and one perfect route.
import { corners, dot, ease, line, mix, move, span, story, tune } from "../../kit/story.js";
import { spring } from "../../kit/util.js";

export default story({
  line: "Everyone has a job.", bpm: 118, poster: 3.2,
  music: (m, s) => { tune(m, { mood: "groove", key: 40, scale: "minor" }); [0.5, 1, 1.5, 2, 2.5, 3].forEach((a, i) => m.pop(s(a), 0.8, 70 + i * 3)); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const w = "#eaf3ff", soft = "rgba(234,243,255,.45)", z = mix(1.18, 1, ease.inOut(span(t, 0, 3.6)));
    ctx.fillStyle = "#16439b"; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2, H / 2); ctx.rotate(mix(-0.05, 0, span(t, 0, 3.5))); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
    ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 2; for (let i = -4; i < 50; i++) { ctx.beginPath(); ctx.moveTo(i * 54, -200); ctx.lineTo(i * 54, H + 200); ctx.moveTo(-200, i * 54); ctx.lineTo(W + 200, i * 54); ctx.stroke(); }
    const P = tall ? (x, y) => [W / 2 + (y - 0.5) * 860, 930 + (x - 0.5) * 1020] : (x, y) => [W / 2 + (x - 0.5) * 1420, 590 + (y - 0.5) * 660], L = (pts, at, c = w, lw = 8, o = {}) => line(ctx, pts.map((p) => P(...p)), c, lw, { k: ease.inOut(span(t, at, at + 0.7)), cap: "butt", ...o });
    L([[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]], 0, w, 11); L([[0.34, 0], [0.34, 0.36]], 0.25); L([[0.34, 0.6], [0.34, 1]], 0.3); L([[0.34, 0.5], [0.5, 0.5]], 0.35); L([[0.66, 0], [0.66, 0.62]], 0.35); L([[0.66, 0.82], [0.66, 1]], 0.4); L([[0.78, 0.5], [1, 0.5]], 0.45);
    const [vx, vy] = P(0.86, 0.26), q = ease.back(span(t, 0.7, 1.1)); ctx.strokeStyle = w; ctx.lineWidth = 7; if (q > 0) { for (const r of [70, 44]) { ctx.beginPath(); ctx.arc(vx, vy, r * q, 0, 7); ctx.stroke(); } ctx.save(); ctx.translate(vx, vy); ctx.rotate(t > 3 ? (t - 3) * 2 : 0); for (let i = 0; i < 3; i++) { ctx.rotate(2.094); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(44 * q, 0); ctx.stroke(); } ctx.restore(); }
    const eye = Math.sin(t * 1.6) * 0.5, [ex, ey] = P(0.66, 0.03); ctx.fillStyle = "rgba(255,214,90,.22)"; const mid = (tall ? 0 : Math.PI / 2) + 0.5 + eye; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.arc(ex, ey, 330, mid - 0.24, mid + 0.24); ctx.fill(); dot(ctx, ex, ey, 15, "#ffd65a");
    const team = [["#ff6a4d", [[-0.08, 0.5], [0.2, 0.5], [0.34, 0.5 - 0.02], [0.42, 0.3], [0.56, 0.72], [0.66, 0.72], [0.74, 0.62], [0.72, 0.3], [0.86, 0.26]]], ["#ffd65a", [[0.17, 1.12], [0.17, 0.8], [0.5, 0.82], [0.5, 0.64]]], ["#7df0c0", [[0.84, 1.12], [0.84, 0.76]]], ["#ff9be0", [[0.5, -0.12], [0.5, 0.18]]]];
    team.forEach(([c, pts], i) => { const a = 0.9 + i * 0.28, all = pts.map((p) => P(...p)), k = ease.inOut(span(t, a, i ? a + 1.4 : 3.3)); if (t < a) return; const tip = line(ctx, all, c, 9, { k, dash: [22, 16] }); dot(ctx, ...tip, 32 + Math.sin(t * 7 + i) * 2, c); dot(ctx, ...tip, 32, c); ctx.fillStyle = "#16439b"; ctx.beginPath(); ctx.arc(tip[0], tip[1] - 8, 9, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(tip[0], tip[1] + 17, 16, Math.PI, 0); ctx.fill(); });
    for (const [x, y, at] of [[0.5, 0.64, 2.9], [0.84, 0.76, 2.7], [0.5, 0.18, 3.1]]) { const e = spring(t, at, 12, 0.4), [a, b] = P(x, y); if (t < at) continue; ctx.strokeStyle = "#fff"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(a + 44, b - 40); ctx.lineTo(a + 44 + 14 * e, b - 40 + 16 * e); ctx.lineTo(a + 44 + 42 * e, b - 40 - 24 * e); ctx.stroke(); }
    if (t > 3.3) { const e = move(t, 3.3, 4.1); ctx.globalAlpha = 1 - e; ctx.strokeStyle = "#ffd65a"; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(vx, vy, 70 + e * 180, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
    for (const [x, y] of [[0.17, 0.1], [0.48, 0.92], [0.9, 0.93]]) { const [a, b] = P(x, y); ctx.fillStyle = soft; for (let i = 0; i < 3; i++) ctx.fillRect(a - 60, b + i * 14, 120 - i * 34, 5); }
    ctx.setTransform(1, 0, 0, 1, 0, 0); corners(ctx, W, H, 0.45, "4,14,60");
  },
});
