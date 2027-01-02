// One small shape in front of a giant moon.
import { dot, ease, glow, home, mix, puff, ridge, sky, span, stars, story, tree, tune } from "../../kit/story.js";

export default story({
  line: "Deliver a little magic.", accent: "#ffe7a8", bpm: 96, poster: 2.7,
  music: (m, s) => { tune(m, { mood: "epic", key: 50, scale: "dream" }); m.every(s(0), s(3.8), 1, (b) => m.bell(b, 88, 0.14)); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const R = tall ? 430 : 370, mx = W * 0.5, my = tall ? 920 : 640;
    sky(ctx, W, H, "#0b1034", "#1f2a66", "#4a4a94"); stars(ctx, W, H * 0.8, t, 190);
    glow(ctx, mx, my, R * 2.3, "190,205,255", 0.55); dot(ctx, mx, my, R, "#fdf3cf");
    for (const [a, b, r] of [[-0.4, -0.3, 0.2], [0.3, -0.5, 0.12], [0.42, 0.18, 0.24], [-0.18, 0.4, 0.15], [-0.62, 0.2, 0.09], [0.05, -0.1, 0.08]]) dot(ctx, mx + a * R, my + b * R, r * R, "rgba(214,196,150,.45)");
    for (let i = 0; i < 4; i++) puff(ctx, ((i * 560 - t * 40 + 2400) % (W + 600)) - 300, my + R * (0.55 + (i % 2) * 0.3), 210, "rgba(70,76,150,.55)");
    const u = span(t, 0.1, 5.2), x = mix(-180, W + 260, u), y = my + R * 0.5 - Math.sin(u * Math.PI) * R * 0.78, turn = mix(-0.3, 0.32, u), k = tall ? 1.05 : 1, ink = "#10123a";
    for (let i = 0; i < 9; i++) { const q = u - 0.05 - i * 0.03; if (q <= 0) continue; const lx = mix(-180, W + 260, q), ly = my + R * 0.5 - Math.sin(q * Math.PI) * R * 0.78 + Math.sin(t * 4 + i) * 20 - 10, f = Math.sin(t * 14 + i * 2) * 15; ctx.strokeStyle = i % 3 ? "#fff" : "#ffe7a8"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(lx - 20, ly - f); ctx.quadraticCurveTo(lx - 7, ly - 5, lx, ly + 3); ctx.quadraticCurveTo(lx + 7, ly - 5, lx + 20, ly - f); ctx.stroke(); }
    ctx.save(); ctx.translate(x, y); ctx.rotate(turn); ctx.scale(k, k); ctx.strokeStyle = ink; ctx.lineWidth = 8; ctx.lineCap = ctx.lineJoin = "round";
    for (const a of [-62, 62]) { ctx.beginPath(); ctx.arc(a, 0, 40, 0, 7); ctx.stroke(); ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { const q = t * 9 + i * 0.785; ctx.beginPath(); ctx.moveTo(a + Math.cos(q) * 38, Math.sin(q) * 38); ctx.lineTo(a - Math.cos(q) * 38, -Math.sin(q) * 38); ctx.stroke(); } ctx.lineWidth = 8; }
    ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(-22, -58); ctx.lineTo(40, -54); ctx.lineTo(4, 0); ctx.lineTo(-62, 0); ctx.moveTo(-28, -68); ctx.lineTo(4, 0); ctx.moveTo(62, 0); ctx.lineTo(40, -78); ctx.lineTo(54, -86); ctx.stroke();
    for (const o of [0, Math.PI]) { const px = 4 + Math.cos(t * 9 + o) * 17, py = Math.sin(t * 9 + o) * 17; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-26, -78); ctx.lineTo(mix(-26, px, 0.5) + 20, mix(-78, py, 0.5) - 4); ctx.lineTo(px, py); ctx.stroke(); }
    ctx.lineWidth = 27; ctx.beginPath(); ctx.moveTo(-26, -82); ctx.lineTo(-4, -124); ctx.stroke(); ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(-2, -122); ctx.lineTo(20, -96); ctx.lineTo(50, -88); ctx.stroke();
    dot(ctx, 12, -152, 20, ink); ctx.fillStyle = ink; ctx.fillRect(-10, -168, 46, 9); ctx.beginPath(); ctx.roundRect(-92, -116, 56, 44, 6); ctx.fill(); ctx.fillRect(60, -66, 30, 26);
    ctx.fillStyle = "#1c1f55"; ctx.beginPath(); ctx.moveTo(-14, -128); ctx.quadraticCurveTo(-60, -140 + Math.sin(t * 9) * 8, -104, -124 + Math.sin(t * 9 + 1) * 14); ctx.quadraticCurveTo(-60, -118, -14, -114); ctx.fill(); ctx.restore();
    const base = tall ? 1480 : 1000; ridge(ctx, W, H, base - 60, 70, "#1a1d55", 4, t * 30); for (let i = 0; i < 9; i++) { const q = ((i * 260 - t * 66 + 4000) % 2340) - 200; i % 3 === 1 ? tree(ctx, q, base + 20, 230, "#0d0f33", "#0d0f33", "pine") : home(ctx, q, base + 30, 170, 130, { wall: "#0d0f33", roof: "#0d0f33", door: "#0d0f33", glass: "#ffcf7a", lit: 1 }); }
    ridge(ctx, W, H, base + 20, 24, "#0d0f33", 2, t * 66, 800);
  },
});
