// A wet street at night, lit only by signs. One warm light means home.
import { corners, dot, glow, mix, rain, rand, sky, span, story, towers, tune, walker } from "../../kit/story.js";

export default story({
  line: "Still open.", accent: "#ffb35c", bpm: 84, poster: 3,
  music: (m, s) => { tune(m, { mood: "night", key: 42, scale: "minor" }); m.every(0, m.beats, 2, (b) => m.kick(b, 0.4)); m.click(s(1.4), 0.7); m.click(s(1.5), 0.5); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const g0 = tall ? 1360 : 830, cam = t * 26, back = (c, n, o) => towers(ctx, W, g0, { color: c, n, ...o });
    sky(ctx, W, H, "#120a2a", "#3b1452", "#a3265f"); glow(ctx, W * 0.5, g0, W * 0.8, "255,90,140", 0.5);
    back("#2b1246", 3, { min: 500, max: tall ? 1200 : 800, wide: 190, shift: cam * 0.3, light: "#ff7ab0", on: 0.16, cell: 32 });
    for (let i = 0; i < 4; i++) { const x = (i % 2 ? 1 : -1) * ((t * (150 + i * 40) + i * 500) % (W + 400)) + (i % 2 ? -200 : W + 200), y = g0 - (tall ? 900 : 560) + i * 90; glow(ctx, x, y, 70, i % 2 ? "120,220,255" : "255,190,120", 0.9); ctx.fillStyle = "#0e0820"; ctx.beginPath(); ctx.ellipse(x, y, 34, 10, 0, 0, 7); ctx.fill(); }
    back("#1a0b30", 8, { min: 300, max: tall ? 1000 : 640, wide: 260, shift: cam * 0.7, light: "#64e3ff", on: 0.12, cell: 44 });
    const signs = [[0.1, 0.52, "0,230,255", "bowl"], [0.24, 0.8, "255,60,150", "bars"], [0.83, 0.62, "255,200,60", "moon"], [0.94, 0.86, "150,110,255", "bars"], [0.7, 0.9, "255,70,110", "fish"]];
    signs.forEach(([x, h, c, kind], i) => { const sx = W * x - cam * 0.7, sy = g0 - h * (tall ? 780 : 520), on = rand(Math.floor(t * 11) + i * 7) > 0.07 ? 1 : 0.25; glow(ctx, sx, sy, 210, c, 0.6 * on); ctx.save(); ctx.globalAlpha = on; ctx.translate(sx, sy); ctx.strokeStyle = `rgb(${c})`; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); if (kind === "bowl") { ctx.arc(0, 0, 46, 0, Math.PI); ctx.closePath(); ctx.moveTo(-14, -18); ctx.quadraticCurveTo(-26, -36, -14, -54); ctx.moveTo(14, -18); ctx.quadraticCurveTo(2, -36, 14, -54); } else if (kind === "bars") for (let q = 0; q < 5; q++) { ctx.moveTo(-22, q * 34 - 70); ctx.lineTo(22 - (q % 2) * 20, q * 34 - 70); } else if (kind === "moon") { ctx.arc(0, 0, 44, 0.7, 5); ctx.quadraticCurveTo(-18, 0, 33, 29); } else { ctx.ellipse(0, 0, 44, 22, 0, 0, 7); ctx.moveTo(44, 0); ctx.lineTo(74, -22); ctx.lineTo(74, 22); ctx.closePath(); } ctx.stroke(); ctx.restore(); });
    ctx.fillStyle = "#0c0718"; ctx.fillRect(0, g0 - 6, W, H);
    const on = t < 1.35 ? 0 : t < 1.45 ? 0.7 : t < 1.55 ? 0.2 : 1, k = tall ? 1.25 : 1, sx = W * (tall ? 0.56 : 0.6);
    const stall = () => { ctx.save(); ctx.translate(sx, g0 + 60); ctx.scale(k, k); glow(ctx, 0, -190, 560, "255,170,80", 0.75 * on); ctx.fillStyle = "#1c0e22"; ctx.fillRect(-220, -330, 440, 330); ctx.fillStyle = on ? `rgba(255,190,105,${0.25 + 0.75 * on})` : "#2a1730"; ctx.fillRect(-196, -250, 392, 140); ctx.fillStyle = "#5a2330"; ctx.fillRect(-236, -116, 472, 26); ctx.fillStyle = "#3a1622"; ctx.fillRect(-220, -92, 440, 92); for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? "#f4e3cf" : "#d23b44"; ctx.beginPath(); ctx.moveTo(-246 + i * 82, -330); ctx.lineTo(-164 + i * 82, -330); ctx.lineTo(-164 + i * 82, -262); ctx.arc(-205 + i * 82, -262, 41, 0, Math.PI); ctx.fill(); } for (const q of [-150, 150]) { glow(ctx, q, -200, 110, "255,120,60", 0.8 * on); ctx.fillStyle = on > 0.5 ? "#ff7a45" : "#5a2330"; ctx.beginPath(); ctx.ellipse(q, -206, 24, 30, 0, 0, 7); ctx.fill(); }
      dot(ctx, 10, -192, 24, "#c98a63"); ctx.fillStyle = "#f4efe6"; ctx.fillRect(-18, -168, 56, 54); ctx.fillRect(-14, -228, 48, 18); for (let i = 0; i < 5; i++) { const q = (t * 0.5 + i / 5) % 1; ctx.globalAlpha = 0.35 * (1 - q) * on; dot(ctx, 76 + Math.sin(t * 2 + i) * 14, -130 - q * 190, 14 + q * 34, "#fff"); ctx.globalAlpha = 1; } ctx.restore(); };
    stall();
    const u = span(t, 0.2, 3.6), x = mix(-120, sx - 300 * k, u), h = 330 * k, y = g0 + 130; walker(ctx, x, y, h, { k: u * 3.7, stand: t > 3.6, coat: "#4a3a78", pants: "#2c2250", skin: "#8b5a4f", hair: "#0d0918", long: true, hand: [9, -74] });
    ctx.fillStyle = "rgba(190,230,255,.38)"; ctx.strokeStyle = "#bfeaff"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x + h * 0.09, y - h * 1.06, h * 0.42, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + h * 0.09, y - h * 1.06); ctx.lineTo(x + h * 0.09, y - h * 0.7); ctx.stroke();
    // The wet street is the picture above it, turned over and broken by ripples.
    const top = g0 + 150, hh = H - top; ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < hh; i += 8) ctx.drawImage(ctx.canvas, 0, Math.max(0, top - i * 1.5 - 8), W, 8, Math.sin(i * 0.12 + t * 5) * (3 + i * 0.03), top + i, W, 9); ctx.restore(); const g = ctx.createLinearGradient(0, top, 0, H); g.addColorStop(0, "rgba(12,7,24,.2)"); g.addColorStop(1, "rgba(12,7,24,.85)"); ctx.fillStyle = g; ctx.fillRect(0, top, W, hh);
    rain(ctx, W, H, t, { n: 260, color: "rgba(190,220,255,.3)", slant: 0.08 }); corners(ctx, W, H, 0.5);
  },
});
