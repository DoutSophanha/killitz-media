// A night sky made only of brush marks, and every mark keeps moving.
import { clamp, corners, mix, rand, rise, story, tune } from "../../kit/story.js";

const flow = (x, y, t) => { let a = 0.25 * Math.sin(x * 0.002 + t * 0.2); for (const [cx, cy, r, d] of [[0.3, 0.32, 300, 1], [0.62, 0.42, 240, -1], [0.82, 0.18, 200, 1]]) { const dx = x - cx * 1920, dy = y - cy * 1080, q = Math.exp(-(dx * dx + dy * dy) / (r * r)); a = mix(a, Math.atan2(dy, dx) + (Math.PI / 2) * d, Math.min(1, q * 1.5)); } return a; };
export default story({
  line: "Make ordinary nights glow.", accent: "#ffe08a", bpm: 90, poster: 3.1, grain: 0.03,
  music: (m) => tune(m, { mood: "calm", key: 50, scale: "dream" }),
  scene: ({ W, H, tall }) => { const sky2 = ["#16306e", "#1f4a98", "#2f6fb8", "#4b93c9", "#16306e", "#8fc0cf", "#203a84"], N = tall ? 5200 : 5600, base = tall ? 1330 : 800; return (ctx, t0) => {
    const t = Math.floor(t0 * 15) / 15, sx = (x) => (tall ? (x / W) * 1300 + 300 : x), sy = (y) => (tall ? (y / H) * 1250 : y);
    ctx.fillStyle = "#1a3576"; ctx.fillRect(0, 0, W, H); ctx.lineCap = "round";
    const lights = [[0.3, 0.32, 82], [0.82, 0.18, 120], [0.62, 0.42, 60], [0.12, 0.16, 46], [0.5, 0.14, 40], [0.93, 0.48, 44]].map(([a, b, r]) => tall ? [((a * 1920 - 300) / 1300) * W, ((b * 1080) / 1250) * H + 120, r] : [a * W, b * H, r]);
    const mark = (x, y, a, l, w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); ctx.quadraticCurveTo(x + Math.sin(a) * l * 0.16, y - Math.cos(a) * l * 0.16, x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke(); };
    for (let i = 0; i < N * 0.62; i++) { const life = (rand(i * 7) + t * 0.16) % 1, x0 = rand(i) * (W + 120) - 60, y0 = rand(i * 3.1) * (base + 60), a = flow(sx(x0), sy(y0), t), go = (life - 0.5) * 120, x = x0 + Math.cos(a) * go, y = y0 + Math.sin(a) * go; ctx.globalAlpha = Math.sin(life * Math.PI) * 0.95; mark(x, y, a, 20 + rand(i * 5) * 20, 7 + rand(i * 9) * 7, sky2[Math.floor(rand(i * 11) * 7)]); }
    ctx.globalAlpha = 1; for (const [x, y, r] of lights) { const q = 1 + 0.08 * Math.sin(t * 3 + r); for (let i = 0; i < 110; i++) { const d = r * q * (0.2 + 1.35 * Math.sqrt(rand(i + r))), a = rand(i * 3 + r) * 6.28 + t * 0.5; ctx.globalAlpha = clamp(1.5 - d / r); mark(x + Math.cos(a) * d, y + Math.sin(a) * d, a + 1.57, 15, 9, d < r * 0.5 ? "#fff6c8" : d < r ? "#ffd75a" : "#f2b23a"); } } ctx.globalAlpha = 1;
    for (let r = 0; r < 3; r++) for (let i = 0; i < 260; i++) { const x = (i / 260) * (W + 60) - 30 + rand(i + r) * 20, y = base - 30 + r * 70 - rise(x, 80 - r * 14, 3 + r, 420); for (let q = 0; q < 4; q++) mark(x, y + q * 26 + rand(i * q) * 20, -0.15 + Math.cos(x / 420 + r) * 0.35, 24, 15, [["#1d3f6b", "#27527c", "#234a5f"], ["#1f5a55", "#2b6e5c", "#1a4a52"], ["#173a3f", "#1f4b45", "#122c35"]][r][(i + q) % 3]); }
    for (let i = 0; i < 9; i++) { const x = W * (0.12 + i * 0.095), y = base + 70 - rise(x, 60, 4, 420), h = 50 + rand(i) * 26; for (let q = 0; q < 5; q++) mark(x, y - q * 11, 0, h * 0.5, 13, ["#c9925a", "#d9a86c", "#b57f4c"][q % 3]); mark(x - h * 0.28, y - 66, -0.6, h * 0.36, 13, "#8a3f35"); mark(x + h * 0.28, y - 66, 0.6, h * 0.36, 13, "#a04b3c"); mark(x, y - 22, 1.57, 5, 15, rand(Math.floor(t * 4) + i) > 0.1 ? "#ffe08a" : "#ffb84a"); }
    const tx = W * (tall ? 0.86 : 0.9); for (let i = 0; i < 230; i++) { const u = rand(i), w = Math.sin(u * 2.6) * 74 * (1 - u * 0.7), x = tx + (rand(i * 3) - 0.5) * 2 * w + Math.sin(u * 9 + t * 1.4) * 14 * u, y = H * 1.02 - u * (tall ? 920 : 760); mark(x, y, -1.57 + Math.sin(u * 8 + t * 1.5) * 0.35, 30, 13, ["#10231f", "#1b3a2e", "#0c1a1e", "#2a4a33"][i % 4]); }
    corners(ctx, W, H, 0.3, "5,10,40");
  }; },
});
