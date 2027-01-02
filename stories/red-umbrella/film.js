// One color in a gray world. A gray, wet street, and one red umbrella that walks the other way.
import { corners, glow, mix, move, rain, rand, sky, span, story, towers, tune, walker } from "../../kit/story.js";

const umbrella = (ctx, x, y, r, color, edge) => {
  ctx.strokeStyle = edge; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + r * 1.1); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0);
  for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(x + r - (i + 0.5) * r * 0.5, y - r * 0.16, x + r - (i + 1) * r * 0.5, y);
  ctx.fill();
};
export default story({
  line: "Be the one they see.", accent: "#ff4a3d", bpm: 92, poster: 3.1,
  music: (m, s) => { tune(m, { mood: "calm", key: 45, scale: "minor" }); m.bell(s(2), 81, 1); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const ground = tall ? 1380 : 850, near = tall ? 1 : 0.92, cam = t * 46;
    sky(ctx, W, H, "#5d6268", "#9a9fa4", "#c3c6c8");
    towers(ctx, W, ground, { color: "#868b90", n: 2, min: 420, max: tall ? 1000 : 700, wide: 170, shift: cam * 0.3, light: "#9da2a6", on: 0.5, cell: 34 });
    towers(ctx, W, ground, { color: "#6a6f75", n: 5, min: 240, max: tall ? 700 : 480, wide: 230, shift: cam * 0.6, light: "#858a8f", on: 0.45, cell: 40 });
    const g = ctx.createLinearGradient(0, ground - 20, 0, H); g.addColorStop(0, "#54585d"); g.addColorStop(1, "#2c2f33"); ctx.fillStyle = g; ctx.fillRect(0, ground - 20, W, H);
    const one = (i, front) => {
      const v = 120 + rand(i) * 60, x = front ? [W * 0.02, W * 0.66, W * 0.84][i - 20] + t * v * 1.2 : ((rand(i * 3.3) * (W + 600) + t * v) % (W + 600)) - 300, h = (front ? 430 : 300 + rand(i * 2) * 40) * near, y = ground + (front ? 210 : 30 + rand(i * 5) * 50), c = ["#3b3e43", "#45494e", "#2f3236"][i % 3];
      ctx.save(); ctx.globalAlpha = 0.16; ctx.translate(0, y * 2 + 8); ctx.scale(1, -1); walker(ctx, x, y, h, { k: t * 0.95 + i * 0.37, coat: c, pants: "#232529", skin: "#8f9295", hair: "#1e1f22", long: true }); ctx.restore();
      walker(ctx, x, y, h, { k: t * 0.95 + i * 0.37, coat: c, pants: "#232529", skin: "#9fa2a5", hair: "#1e1f22", long: i % 2 === 0, hand: [9, -72] });
      umbrella(ctx, x + h * 0.09, y - h * 1.12, h * 0.44, c, "#232529");
    };
    for (let i = 0; i < 9; i++) one(i, false);
    const x = mix(W * (tall ? 1.1 : 0.94), W * (tall ? 0.42 : 0.44), span(t, 0, 4.4)), h = 430 * near, y = ground + 120;
    glow(ctx, x, y - h, h * 1.3, "255,90,70", 0.24 * move(t, 0.3, 2));
    ctx.save(); ctx.globalAlpha = 0.34; ctx.translate(0, y * 2 + 10); ctx.scale(1, -1); umbrella(ctx, x - h * 0.09, y - h * 1.13, h * 0.5, "#e5281e", "#3a1512"); ctx.restore();
    walker(ctx, x, y, h, { k: span(t, 0, 4.4) * 4.6, dir: -1, coat: "#d9d3ca", pants: "#3b3e43", skin: "#e0ab86", hair: "#2a1d1a", long: true, hand: [9, -72], stand: t > 4.4 });
    umbrella(ctx, x - h * 0.09, y - h * 1.13, h * 0.5, "#e5281e", "#3a1512");
    for (let i = 20; i < 23; i++) one(i, true);
    rain(ctx, W, H, t, { n: 260, color: "rgba(235,240,245,.34)" });
    corners(ctx, W, H, 0.45);
  },
});
