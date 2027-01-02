// A whale swims through the clouds above a sleeping town.
import { corners, dot, glow, home, mix, puff, rand, ridge, sky, stars, story, tune, walker } from "../../kit/story.js";

export default story({
  line: "Dream a size bigger.", bpm: 76, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "night", key: 48, scale: "dream" }); m.every(s(0.6), m.beats, 2, (b, i) => { m.pad(b, [60 + i * 2], 0.9, 1.1, 500); }); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const base = tall ? 1500 : 1000; sky(ctx, W, H, "#0c1440", "#274a8e", "#7a8fd0"); stars(ctx, W, H * 0.7, t, 200); glow(ctx, W * 0.8, H * 0.2, 420, "210,225,255", 0.5); dot(ctx, W * 0.8, H * 0.2, 60, "#f6f3dc");
    for (let i = 0; i < 6; i++) puff(ctx, ((i * 430 - t * 26 + 3000) % (W + 600)) - 300, H * (0.34 + (i % 3) * 0.13), 250 + (i % 2) * 90, "rgba(150,170,225,.34)");
    const u = t / 6, x = mix(W * 0.1, W * 0.66, u), y = (tall ? 900 : 560) + Math.sin(t * 1.1) * 26, k = (tall ? 0.86 : 1.12), beat = Math.sin(t * 1.7);
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.07 + Math.cos(t * 1.1) * 0.05); ctx.scale(k, k); glow(ctx, 0, 0, 620, "130,180,255", 0.35);
    const fin = (f) => { ctx.save(); ctx.translate(110, 70); ctx.rotate(0.55 + beat * 0.34 * f); ctx.fillStyle = f > 0 ? "#2b4f8a" : "#1e3a6e"; ctx.beginPath(); ctx.moveTo(-40, -6); ctx.quadraticCurveTo(-60, 120, -170, 200); ctx.quadraticCurveTo(-20, 190, 44, 6); ctx.fill(); ctx.restore(); }; fin(-1);
    ctx.save(); ctx.translate(-420, -20); ctx.rotate(beat * 0.2); ctx.fillStyle = "#2f5796"; ctx.beginPath(); ctx.moveTo(60, -30); ctx.quadraticCurveTo(-60, -20, -150, -130); ctx.quadraticCurveTo(-190, -40, -110, 10); ctx.quadraticCurveTo(-180, 50, -150, 130); ctx.quadraticCurveTo(-50, 60, 60, 36); ctx.fill(); ctx.restore();
    ctx.fillStyle = "#3a66a8"; ctx.beginPath(); ctx.moveTo(-430, -36); ctx.quadraticCurveTo(-180, -190, 130, -180); ctx.quadraticCurveTo(380, -170, 392, -10); ctx.quadraticCurveTo(390, 130, 150, 140); ctx.quadraticCurveTo(-160, 130, -430, 16); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = "#dfe8f8"; ctx.beginPath(); ctx.moveTo(396, 10); ctx.quadraticCurveTo(200, 30, 60, 44); ctx.quadraticCurveTo(-180, 76, -430, 20); ctx.lineTo(-430, 200); ctx.lineTo(420, 200); ctx.fill(); ctx.strokeStyle = "rgba(90,120,180,.45)"; ctx.lineWidth = 5; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(390 - i * 10, 36 + i * 17); ctx.quadraticCurveTo(160, 62 + i * 19, -60 - i * 20, 74 + i * 14); ctx.stroke(); } for (let i = 0; i < 26; i++) dot(ctx, -360 + rand(i) * 660, -150 + rand(i * 3) * 130, 3 + rand(i * 5) * 7, "rgba(190,220,255,.35)"); ctx.restore();
    dot(ctx, 268, -14, 15, "#122347"); dot(ctx, 273, -19, 5, "#fff"); ctx.strokeStyle = "#1e3a6e"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(390, 8); ctx.quadraticCurveTo(330, 34, 300, 24); ctx.stroke(); fin(1);
    for (let i = 0; i < 24; i++) { const q = (t * 0.55 + rand(i)) % 1, a = (rand(i * 3) - 0.5) * 1.3; ctx.globalAlpha = (1 - q) * 0.9; dot(ctx, 190 + a * 190 * q - q * 60, -186 - Math.sin(q * 2) * 170, 4 + 7 * rand(i * 7), "#fff4c8"); } ctx.globalAlpha = 1; ctx.restore();
    for (let i = 0; i < 5; i++) puff(ctx, ((i * 520 - t * 90 + 4000) % (W + 800)) - 400, y + 250 + (i % 2) * 70, 300, "rgba(210,222,250,.5)");
    ridge(ctx, W, H, base - 110, 60, "#1b2c66", 3, t * 20); for (let i = 0; i < 12; i++) { const q = ((i * 200 - t * 36 + 4800) % 2400) - 240, h = 110 + rand(i) * 90; home(ctx, q, base + 30, 160, h, { wall: "#14204f", roof: "#0d163c", door: "#0d163c", glass: "#22346f", lit: rand(i * 3) > 0.45 ? 1 : 0 }); } ctx.fillStyle = "#0d163c"; ctx.fillRect(0, base + 20, W, H);
    const kx = W * (tall ? 0.24 : 0.28); walker(ctx, kx, base - 52 - 0, 130, { stand: true, coat: "#ff8a5c", pants: "#1b2c66", hand: [22, -104 + Math.sin(t * 7) * 4], lean: -0.12 }); ctx.fillStyle = "#0a1230"; ctx.fillRect(kx - 130, base - 54, 260, 100); corners(ctx, W, H, 0.4, "4,8,40");
  },
});
