// One small step every day. Then the person turns around and sees how far it is.
import { dot, ease, glow, line, mix, puff, ridge, sky, span, story, tune, walker } from "../../kit/story.js";
import { box } from "../../kit/util.js";

const SX = 118, SY = 52, N = 34, C = ["#ff6f61", "#ff9a56", "#ffc94d", "#58c9a3", "#4aa8e8", "#7c7cf0", "#d97bd8"];
const keys = (t, list) => { let i = 0; while (i < list.length - 2 && t > list[i + 1][0]) i++; const [a, b] = [list[i], list[i + 1]], u = ease.inOut(span(t, a[0], b[0])); return a.slice(1).map((v, j) => mix(v, b[j + 1], u)); };
export default story({
  line: "One step a day.", ink: "#2b2360", logo: "#ffffff", glowing: false, bpm: 104, poster: 5,
  music: (m, s) => { tune(m, { mood: "calm", key: 50 }); for (let i = 0; i < 18; i++) m.wood(s(0.9 + i * 0.17), 58 + [0, 2, 4, 7, 9, 12][i % 6] + Math.floor(i / 6) * 12, 0.7); m.bell(s(4.1), 86, 0.9); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const go = 1 + span(t, 0.95, 3.9) ** 1.25 * (N - 5), n = Math.floor(go), f = go - n, done = t > 3.9, px = (n + 0.45 + ease.inOut(f)) * SX, py = -(n + ease.inOut(span(f, 0, 0.75))) * SY - Math.sin(f * Math.PI) * 12, last = (N - 4) * SX + SX * 0.45;
    const [fx, fy, z] = keys(t, tall ? [[0.9, 330, -430, 1], [2, px + 30, py - 120, 1.5], [3.1, px + 30, py - 120, 1.5], [4.3, last - 230, -(N - 4) * SY + 60, 0.92]] : [[0.9, 640, -330, 1], [2, px + 50, py - 110, 1.75], [3.1, px + 50, py - 110, 1.75], [4.3, last - 560, -(N - 4) * SY + 145, 0.94]]), morning = ease.inOut(span(t, 2.6, 4.3)), sy0 = tall ? 930 : 560;
    sky(ctx, W, H, morning > 0 ? `rgb(${mix(150, 255, morning)},${mix(190, 196, morning)},${mix(255, 120, morning)})` : "#96beff", morning > 0 ? `rgb(${mix(214, 255, morning)},${mix(208, 224, morning)},${mix(255, 170, morning)})` : "#d6d0ff", "#ffeef0");
    const sunx = W * (tall ? 0.26 : 0.23), suny = mix(H * 0.8, H * (tall ? 0.4 : 0.47), morning); glow(ctx, sunx, suny, 560, "255,255,230", 0.8); dot(ctx, sunx, suny, tall ? 110 : 120, "#fffbe3"); for (let i = 0; i < 5; i++) puff(ctx, ((i * 470 - fx * 0.14 + t * 12 + 5000) % (W + 600)) - 300, H * 0.3 + (i % 3) * 120, 230, "rgba(255,255,255,.72)");
    const low = (q, k) => H * q + Math.min(0, fy + 430) * -k * 0.1; ridge(ctx, W, H + 200, low(0.72, 0.7), 120, "#c5b4f2", 3, fx * 0.1, 320); ridge(ctx, W, H + 200, low(0.84, 1), 90, "#a594e6", 5, fx * 0.18, 260); if (fy < -900) { ctx.globalAlpha = morning; for (let i = 0; i < 6; i++) puff(ctx, i * 380 - 60 + t * 16, H * 0.99 - (i % 2) * 40, 420, "rgba(255,255,255,.7)"); ctx.globalAlpha = 1; }
    ctx.translate(W / 2, sy0); ctx.scale(z, z); ctx.translate(-fx, -fy); ctx.fillStyle = "#58c9a3"; ctx.fillRect(-3000, 0, 3000 + SX, 2000); ctx.fillStyle = "#6fd9b4"; ctx.fillRect(-3000, 0, 3000 + SX, 16);
    // Every step has the color of its day. Steps that are done are bright, the others are still pale.
    for (let i = 1; i < N; i++) { const x = i * SX, y = -i * SY, was = i <= go + 0.1; ctx.fillStyle = was ? C[i % 7] : "#ffffff"; ctx.fillRect(x, y, SX + 1, 4000); ctx.fillStyle = was ? "rgba(255,255,255,.3)" : "#ece6ff"; ctx.fillRect(x, y, SX + 1, 13); ctx.fillStyle = was ? "rgba(43,35,96,.14)" : "#f1edff"; ctx.fillRect(x, y + SY, SX + 1, 4000); ctx.fillStyle = "rgba(43,35,96,.07)"; ctx.fillRect(x, y + 13, 9, 4000); if (was && i < go - 0.5) { line(ctx, [[x + SX * 0.42, y + 34], [x + SX * 0.5, y + 42], [x + SX * 0.64, y + 24]], "#fff", 7); } }
    const tx = N * SX, ty = -(N - 1) * SY; ctx.fillStyle = "#ffffff"; ctx.fillRect(tx, ty, 3000, 5000); ctx.fillStyle = "#ece6ff"; ctx.fillRect(tx, ty, 3000, 13);
    const h = tall ? 250 : 262, turn = t > 4, o = { coat: "#ff5d54", pants: "#2b2360", skin: "#a9693f", hair: "#1d1430", shoes: "#ffffff" }; ctx.fillStyle = "rgba(43,35,96,.2)"; ctx.beginPath(); ctx.ellipse(px, -n * SY + (f > 0.4 ? -SY : 0) + 3, 42, 7, 0, 0, 7); ctx.fill();
    walker(ctx, px, py + 2, h, { ...o, k: go * 0.5, stand: t < 0.95 || done, dir: turn ? -1 : 1, lean: t > 0.95 && !done ? 0.14 : 0, hand: turn ? [mix(6, 20, span(t, 4.2, 4.6)), mix(-60, -104, span(t, 4.2, 4.6)) + Math.sin(t * 9) * 3] : t < 0.95 ? [10, -58] : undefined, hat: (c) => { box(c, -10, -99, 20, 6, 2, "#ffffff"); } });
    const deep = span(t, 3.4, 4.2), y0 = tall ? 1280 : 840; if (deep > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); const l = ctx.createLinearGradient(0, y0, 0, y0 + 190); l.addColorStop(0, "rgba(43,35,96,0)"); l.addColorStop(1, `rgba(43,35,96,${deep * 0.94})`); ctx.fillStyle = l; ctx.fillRect(0, y0, W, H); }
  },
});
