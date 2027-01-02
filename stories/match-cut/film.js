// A child throws a paper plane. One cut later the same shape flies through space, many years on.
import { corners, dot, ease, glow, line, mix, poly, puff, rand, ridge, sky, span, stars, story, tree, tune, walker } from "../../kit/story.js";

export default story({
  line: "From then to now.", bpm: 90, poster: 5,
  music: (m, s) => { tune(m, { mood: "calm", key: 50, scale: "major" }); m.whoosh(s(1), 0.6, 0.6); m.boom(s(3.3), 1); m.pad(s(3.3), [50, 57, 62, 69], 4, 1.2, 1400); },
  scene: ({ W, H, tall }) => {
    const plane = (ctx, c) => { poly(ctx, [[330, -30], [-250, -150], [-130, -8]], c[0]); poly(ctx, [[330, -30], [-130, -8], [-168, 84]], c[2]); poly(ctx, [[330, -30], [-168, 84], [-70, 16]], c[3]); poly(ctx, [[330, -30], [-70, 16], [-300, 110]], c[1]); };
    return (ctx, t) => {
      const cut = 3.3, now = t >= cut, mx = W / 2, my = tall ? 900 : 590, k = tall ? 1.15 : 1.4;
      if (!now) {
        const go = ease.inOut(span(t, 0.95, 2.3)), base = (tall ? 1380 : 860) + go * 900, far = go * 260;
        sky(ctx, W, H, "#58b6dc", "#a9dfe6", "#fff0c9"); glow(ctx, W * 0.84, H * 0.24 + far * 0.3, 480, "255,245,190", 0.7); dot(ctx, W * 0.84, H * 0.24 + far * 0.3, 74, "#fff6cf");
        for (let i = 0; i < 7; i++) puff(ctx, ((i * 430 - t * 26 - go * 300 * (1 + (i % 2)) + 6000) % (W + 700)) - 350, H * (0.2 + (i % 4) * 0.18) + far * 0.5, 190 + (i % 3) * 90, `rgba(255,255,255,${0.55 + (i % 3) * 0.15})`);
        ridge(ctx, W, H + 900, base - 130 - go * 300, 70, "#8fc8a4", 2, 100); ridge(ctx, W, H + 900, base - 50 - go * 150, 60, "#6bb37a", 5, 300); const vx = W * 0.72, vy = base - 60 - go * 150;
        ctx.fillStyle = "#f6e6cc"; poly(ctx, [[vx - 34, vy], [vx + 34, vy], [vx + 24, vy - 210], [vx - 24, vy - 210]], "#f6e6cc"); poly(ctx, [[vx - 32, vy - 205], [vx, vy - 262], [vx + 32, vy - 205]], "#c85a42"); ctx.save(); ctx.translate(vx, vy - 205); ctx.rotate(t * 0.6); for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.fillStyle = "#7a4a34"; ctx.fillRect(-4, 0, 8, 150); ctx.fillStyle = "#fff6e6"; ctx.fillRect(4, 34, 30, 112); } ctx.restore();
        ridge(ctx, W, H + 900, base + 20, 34, "#4c9a5c", 7, 500, 900); tree(ctx, W * 0.93, base + 40, 300, "#3a8452"); tree(ctx, W * 0.04, base + 60, 250, "#3a8452"); for (let i = 0; i < 60; i++) dot(ctx, rand(i) * W, base + 60 + rand(i * 3) * 300, 5 + rand(i * 5) * 5, ["#fff", "#ffd65a", "#ff8f8f"][i % 3]);
        const px = W * (tall ? 0.3 : 0.27), py = base + 120, h = tall ? 520 : 560, throwing = ease.out(span(t, 0.85, 1.05)), hand = [mix(22, 29, throwing), mix(-97, -92, throwing)]; walker(ctx, px, py, h, { stand: true, coat: "#fff3e0", pants: "#8a5a3c", skin: "#d9a07a", hair: "#5a2f1c", hand, hand2: [20, -60], lean: mix(-0.12, 0.1, throwing), hat: (x) => { x.fillStyle = "#b9763f"; x.beginPath(); x.ellipse(1, -99, 15, 3.6, -0.06, 0, 7); x.fill(); x.beginPath(); x.ellipse(0, -101, 9.6, 7, 0, Math.PI, 0); x.fill(); } });
        const sx = px + hand[0] * h / 100 + 74, sy = py + hand[1] * h / 100 - 34, x = mix(sx, mx, go), y = mix(sy, my, go) - Math.sin(go * Math.PI) * 60 + Math.sin(t * 2) * 10 * go, z = mix(0.5, k, go);
        if (go > 0.05) for (let i = 0; i < 3; i++) line(ctx, [[x - 330 * z - i * 40, y + (i * 70 - 20) * z + 40], [x - (620 + i * 90) * z, y + (i * 78 + 30) * z + 50]], "rgba(255,255,255,.8)", 9); ctx.save(); ctx.translate(x, y); ctx.rotate(-0.2); ctx.scale(z, z); plane(ctx, ["#ffffff", "#fff8ea", "#c9bda6", "#a8987e"]); line(ctx, [[330, -30], [-130, -8]], "rgba(120,100,70,.35)", 3); ctx.restore();
      } else {
        const a = t - cut; sky(ctx, W, H, "#080b2c", "#1b1a56", "#3c2a78"); stars(ctx, W, H, t, 260); const pr = tall ? 1000 : 1150, py = H + pr * (tall ? 0.42 : 0.72); glow(ctx, W * 0.42, py, pr * 1.3, "90,190,255", 0.8); dot(ctx, W * 0.42, py, pr, "#2f8fd0"); ctx.save(); ctx.beginPath(); ctx.arc(W * 0.42, py, pr, 0, 7); ctx.clip(); ctx.lineCap = "round"; for (let i = 0; i < 11; i++) { const q = py - pr + 40 + i * 34, x = W * 0.42 + (rand(i) - 0.5) * 1100 + a * 10; ctx.fillStyle = i % 3 ? "rgba(255,255,255,.5)" : "#57bb87"; ctx.beginPath(); ctx.ellipse(x, q + 30, 130 + rand(i * 3) * 190, 15 + rand(i * 5) * 16, 0, 0, 7); ctx.fill(); } const g = ctx.createLinearGradient(0, py - pr, 0, H); g.addColorStop(0, "rgba(10,14,60,0)"); g.addColorStop(1, "rgba(10,14,60,.7)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
        glow(ctx, W * 0.87, H * 0.34, 300, "255,225,190", 0.5); dot(ctx, W * 0.87, H * 0.34, 66, "#f3dcc0"); dot(ctx, W * 0.87 - 20, H * 0.34 - 16, 14, "#d9bd9e"); dot(ctx, W * 0.87 + 22, H * 0.34 + 20, 20, "#d9bd9e");
        ctx.save(); ctx.translate(mx + a * 8, my + Math.sin(t * 2) * 10 - a * 4); ctx.rotate(-0.2); ctx.scale(k, k); const f = 1 + Math.sin(t * 40) * 0.08; for (const [x, y, l] of [[-232, 98, 300], [-148, 40, 190]]) { glow(ctx, x - 30, y, 130, "120,220,255", 0.9); poly(ctx, [[x + 30, y - 26], [x + 30, y + 20], [x - l * f, y + 22]], "rgba(150,235,255,.85)"); poly(ctx, [[x + 30, y - 13], [x + 30, y + 10], [x - l * 0.55 * f, y + 12]], "#fff"); }
        plane(ctx, ["#f4f6ff", "#e3e8f8", "#8f9ac8", "#5f6aa4"]); poly(ctx, [[330, -30], [214, -54], [236, -18]], "#ff6a4d"); poly(ctx, [[-250, -150], [-150, -129], [-82, -12], [-130, -8]], "#ff6a4d"); poly(ctx, [[-300, 110], [-212, 74], [-166, 62], [-168, 84]], "#ff6a4d"); for (let i = 0; i < 4; i++) { const x = 150 - i * 52; poly(ctx, [[x, -30 - i * 5], [x - 32, -35 - i * 5], [x - 30, -18 - i * 2], [x - 4, -19 - i * 1]], "#7fe3ff"); } line(ctx, [[60, -64], [-96, -96]], "#aab4dc", 5); line(ctx, [[90, 4], [-70, 62]], "#aab4dc", 5); ctx.restore();
        if (a < 0.16) { ctx.globalAlpha = 1 - a / 0.16; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
      }
      corners(ctx, W, H, now ? 0.4 : 0.16, "8,12,50");
    };
  },
});
