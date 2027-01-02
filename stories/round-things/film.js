// Five different things, one shape in one place. Only the cut connects them.
import { corners, dot, ease, glow, move, span, stars, story, tune } from "../../kit/story.js";

const PICS = [
  { at: 0, back: "#f2c14e", draw: (c, r, t) => { dot(c, 0, 0, r, "#fff"); c.strokeStyle = "#e9e4dc"; c.lineWidth = r * 0.05; c.beginPath(); c.arc(0, 0, r * 0.72, 0, 7); c.stroke(); c.save(); c.rotate(t * 0.4); dot(c, r * 0.05, 0, r * 0.38, "#ff9f1c"); dot(c, -r * 0.05, -r * 0.1, r * 0.08, "#ffd28a"); c.restore(); } },
  { at: 0.9, back: "#1f2547", draw: (c, r, t) => { dot(c, 0, 0, r, "#f3ecd2"); for (const [a, b, q] of [[-0.4, -0.35, 0.2], [0.35, -0.45, 0.13], [0.35, 0.3, 0.24], [-0.3, 0.42, 0.14], [0.02, 0, 0.09]]) dot(c, a * r, b * r, q * r, "#dcd2ac"); } },
  { at: 1.6, back: "#e5533d", draw: (c, r, t) => { dot(c, 0, 0, r, "#16161c"); for (let i = 0; i < 7; i++) { c.strokeStyle = "rgba(255,255,255,.09)"; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, r * (0.45 + i * 0.075), 0, 7); c.stroke(); } c.save(); c.rotate(t * 5); dot(c, 0, 0, r * 0.36, "#f2c14e"); c.fillStyle = "#16161c"; c.fillRect(-r * 0.2, -r * 0.2, r * 0.4, r * 0.05); c.restore(); dot(c, 0, 0, r * 0.05, "#e5533d"); c.fillStyle = "rgba(255,255,255,.08)"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r, -0.9, -0.5); c.fill(); } },
  { at: 2.3, back: "#8fd3c8", draw: (c, r, t) => { dot(c, 0, 0, r, "#22303c"); dot(c, 0, 0, r * 0.84, "#8fd3c8"); c.save(); c.rotate(t * 4); c.strokeStyle = "#f4f4f0"; c.lineWidth = r * 0.022; for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); c.beginPath(); c.moveTo(0, 0); c.lineTo(r * 0.86, 0); c.stroke(); } c.restore(); dot(c, 0, 0, r * 0.1, "#f4f4f0"); } },
  { at: 3, back: "#3a2a5c", draw: (c, r, t) => { dot(c, 0, 0, r, "#fff6ea"); dot(c, 0, 0, r * 0.6, "#4aa3c7"); for (let i = 0; i < 40; i++) { c.save(); c.rotate(i * 0.157); c.fillStyle = i % 2 ? "#2f7fa6" : "#7cc8e0"; c.fillRect(r * 0.3, -2, r * 0.27, 5); c.restore(); } const q = 0.3 - 0.06 * move(t, 3.3, 3.8); dot(c, 0, 0, r * q, "#15101f"); dot(c, r * 0.16, -r * 0.18, r * 0.09, "#fff"); } },
];
export default story({
  line: "It is all connected.", bpm: 128, poster: 3.6, grain: 0.02,
  music: (m, s) => { tune(m, { mood: "groove", key: 45, scale: "minor" }); PICS.forEach((p) => { m.click(s(p.at), 1); m.boom(s(p.at), 0.35); }); },
  scene: ({ W, H, tall }) => { const r = tall ? 340 : 310, cy = tall ? 930 : 590; return (ctx, t) => {
    let i = PICS.findLastIndex((p) => t >= p.at); const P = PICS[i], k = 1 + 0.07 * (1 - move(t, P.at, P.at + 0.5)) * (i ? 1 : 0) + (t - P.at) * 0.015;
    ctx.fillStyle = P.back; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, cy);
    if (i === 0) { ctx.fillStyle = "rgba(160,100,0,.18)"; ctx.beginPath(); ctx.ellipse(14, 26, r * 1.02, r * 1.02, 0, 0, 7); ctx.fill(); ctx.fillStyle = "#fff"; for (const q of [-1, 1]) { ctx.beginPath(); ctx.roundRect(q * r * 1.5 - 12, -r, 24, r * 2, 12); ctx.fill(); } }
    if (i === 1) { ctx.translate(-W / 2, -cy); stars(ctx, W, H, t, 160); glow(ctx, W / 2, cy, r * 2, "240,230,190", 0.35); ctx.translate(W / 2, cy); }
    if (i === 2) { ctx.fillStyle = "#c8402c"; ctx.fillRect(-r * 1.25, -r * 1.25, r * 2.5, r * 2.5); }
    if (i === 3) { ctx.fillStyle = "#6fb5a8"; ctx.fillRect(-W, r, W * 2, H); ctx.strokeStyle = "#22303c"; ctx.lineWidth = r * 0.07; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.5, -r * 1.35); ctx.lineTo(r * 2.4, -r * 1.35); ctx.stroke(); }
    if (i === 4) { const lid = ease.inOut(span(t, 4.9, 5.05)) * (1 - ease.inOut(span(t, 5.08, 5.3))); ctx.fillStyle = "#e9b58f"; ctx.fillRect(-W, -H, W * 2, H * 2); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.75, r * 1.02 * (1 - lid), 0, 0, 7); ctx.fillStyle = "#fff6ea"; ctx.fill(); ctx.strokeStyle = "#2a1626"; ctx.lineWidth = 22; ctx.stroke(); ctx.clip(); }
    ctx.scale(k, k); P.draw(ctx, r, t); ctx.restore();
    corners(ctx, W, H, 0.18);
  }; },
});
