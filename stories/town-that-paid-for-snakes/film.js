// A dark little parable: a town pays for every caught snake, so everybody starts to keep snakes.
import { glow, line, poly, ridge, sky, story, tune } from "../../kit/story.js";
import { box, clamp, dot, ease, font, mix, rand, span, spring } from "../../kit/util.js";

const DARK = "#0c1626", MID = "#13243a", AMBER = "#ffb347", GREEN = "#4fd1a1";
const snake = (x, px, py, long, t, { color = GREEN, size = 20, up = 0, dir = 1 } = {}) => { const p = []; for (let i = 0; i <= 18; i++) { const k = i / 18; p.push([px - dir * long * (1 - k), py + Math.sin(k * 9 - t * 7) * size * 0.8 * (1 - k * 0.3) - Math.max(0, k - 0.72) * up * 3.6]); } line(x, p, color, size); const [a, b] = p.at(-1); x.fillStyle = color; x.beginPath(); x.ellipse(a + dir * size * 0.5, b, size * 1.05, size * 0.74, 0, 0, 7); x.fill(); dot(x, a + dir * size * 0.75, b - size * 0.2, size * 0.17, DARK); const f = Math.sin(t * 9 + px) > 0.3; if (f) line(x, [[a + dir * size * 1.5, b], [a + dir * size * 2.3, b - 3]], "#ff6b5e", 4); };
const person = (x, px, py, s, { arm = 0, hat = true, look = 1, c = DARK } = {}) => { x.save(); x.translate(px, py); x.scale(s * look, s); for (const q of [-1, 1]) line(x, [[q * 14, -70], [q * 18, 0]], c, 20); poly(x, [[-34, -56], [-26, -186], [26, -186], [34, -56]], c); line(x, [[22, -170], [64, -150 - arm * 60], [96, -160 - arm * 90]], c, 17); line(x, [[-22, -170], [-44, -110]], c, 17); dot(x, 0, -218, 32, c); if (hat) { box(x, -52, -246, 104, 12, 6, c); box(x, -30, -294, 60, 54, 8, c); } x.restore(); };
const HOUSES = [[-1180, 300, 420, 0], [-830, 260, 540, 1], [-520, 300, 400, 2], [520, 300, 430, 3], [860, 270, 560, 4], [1190, 320, 400, 5]];
export default story({
  line: "Careful what you pay people for.", ink: "#fff6e6", bpm: 92, poster: 4.4, shade: [0.5, 0.6],
  music: (m, s) => { tune(m, { mood: "tense", key: 43, scale: "minor" }); [0.9, 1.05].forEach((a, i) => m.bell(s(a), 79 + i * 5, 0.7)); m.every(s(1.5), s(2.7), 0.25, (b, i) => m.wood(b, 55 + (i % 5) * 2, 0.35)); m.boom(s(2.95), 0.9); m.every(s(3.2), s(5), 0.125, (b) => m.brush(b, 0.28)); },
  scene: (env) => {
    const { W, H, tall } = env;
    return (ctx, t) => {
      const near = ease.inOut(span(t, 1.1, 1.8)) * (1 - ease.inOut(span(t, 2.6, 3.4))), back = ease.inOut(span(t, 3, 4.2)), zoom = mix(mix(tall ? 1.18 : 1.1, tall ? 1.9 : 1.75, near), tall ? 0.92 : 0.9, back), cx = mix(mix(0, tall ? 660 : 690, near), 0, back), ground = tall ? 1330 : 900;
      sky(ctx, W, H, "#0e1d33", "#1d3a55", "#3d5f6d"); const mx = W * (tall ? 0.72 : 0.76) - cx * 0.05, my = tall ? 620 : 330; glow(ctx, mx, my, 420, "255,214,150", 0.5); dot(ctx, mx, my, tall ? 92 : 78, "#ffe2ad"); for (let i = 0; i < 46; i++) dot(ctx, rand(i) * W, rand(i + 60) * H * 0.42, 1.4 + rand(i + 9) * 1.8, `rgba(255,240,215,${0.3 + 0.4 * Math.abs(Math.sin(t * 2 + i))})`);
      ridge(ctx, W, H, ground - 210, 90, "#1a3348", 2, cx * 0.2, 400); ridge(ctx, W, H, ground - 120, 60, "#152a3f", 4, cx * 0.4, 300);
      ctx.translate(W / 2, ground); ctx.scale(zoom, zoom); ctx.translate(-cx, mix(0, 130, near));
      const off = t > 2.9, out = span(t, 2.95, 3.5);
      for (const [a, w, h, n] of HOUSES) {
        poly(ctx, [[a - w / 2 - 24, -h], [a, -h - 120 - rand(n) * 60], [a + w / 2 + 24, -h]], "#0f1d30"); box(ctx, a - w / 2, -h, w, h + 10, 0, MID); box(ctx, a + w * 0.2, -h - 130, 34, 100, 0, "#0f1d30");
        const wx = a - 10, wy = -h * 0.5 - 30, ww = 176, wh = 150; glow(ctx, wx, wy, 220, "255,179,71", 0.34); box(ctx, wx - ww / 2, wy - wh / 2, ww, wh, 8, AMBER);
        const k = spring(t, 1.25 + n * 0.1, 10, 0.4); ctx.save(); ctx.beginPath(); ctx.rect(wx - ww / 2, wy - wh / 2, ww, wh); ctx.clip();
        if (k > 0 && out < 0.6) for (let i = 0; i < 3; i++) { const p = wx - 54 + i * 54, r = Math.sin(t * 5 + i * 2 + n); line(ctx, [[p, wy + 60], [p + r * 9, wy + 26 - k * 22], [p + r * 16, wy + 10 - k * (40 + i * 6)]], "#1f7a62", 13); dot(ctx, p + r * 17, wy + 6 - k * (42 + i * 6), 11, "#1f7a62"); dot(ctx, p + r * 17 + 4, wy + 3 - k * (42 + i * 6), 2.6, "#ffe2ad"); ctx.fillStyle = DARK; ctx.beginPath(); ctx.ellipse(p, wy + 66, 24, 30, 0, 0, 7); ctx.fill(); box(ctx, p - 16, wy + 30, 32, 9, 4, DARK); }
        ctx.restore(); ctx.strokeStyle = "#0f1d30"; ctx.lineWidth = 9; ctx.strokeRect(wx - ww / 2, wy - wh / 2, ww, wh);
        box(ctx, a - 40, -128, 80, 130, 6, "#0f1d30"); if (out > 0) { box(ctx, a - 34, -122, 68 * clamp(out * 3), 124, 4, AMBER); glow(ctx, a, -40, 190, "255,179,71", 0.4 * out); }
      }
      box(ctx, -2600, 0, 5200, 1400, 0, DARK);
      // the sign
      box(ctx, -14, -330, 28, 335, 5, "#2a1b14"); box(ctx, -170, -470, 340, 170, 14, "#3a261a"); box(ctx, -158, -458, 316, 146, 10, "#f3dfb6"); dot(ctx, -86, -385, 42, "#d98a1f"); dot(ctx, -86, -385, 32, AMBER); font(ctx, 60, 800); ctx.fillStyle = "#2a1b14"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("=", -12, -385); snake(ctx, 112, -385, 100, 0.6, { color: "#1f7a62", size: 15 });
      if (off) { const k = clamp((t - 2.9) * 7); line(ctx, [[-130, -430], [130, -340]], "#e0473a", 20, { k }); line(ctx, [[130, -430], [-130, -340]], "#e0473a", 20, { k: clamp(k * 2 - 1) }); }
      if (t < 1.9) { [[-330, 22], [300, 50], [-120, 84]].forEach(([a, b], i) => snake(ctx, a + t * (i % 2 ? -70 : 80), b, 210, t + i, { size: 17, dir: i % 2 ? -1 : 1, up: 8 })); }
      const climb = ease.out(span(t, 3.3, 3.8)); person(ctx, mix(-236, 0, climb), mix(4, -470, climb), 1, { arm: t < 1.2 ? 1 : climb ? 0.2 + Math.abs(Math.sin(t * 9)) * 0.5 : 0.4 });
      // everything comes out again
      if (out > 0) for (let i = 0; i < 64; i++) { const h = HOUSES[i % 6], go = clamp((t - 3.02 - rand(i) * 0.9) / (1.1 + rand(i + 5) * 0.9)); if (go <= 0) continue; const dir = i % 2 ? 1 : -1, free = mix(h[0], h[0] * 0.25 + (rand(i + 20) - 0.5) * 2100, ease.soft(go)) + dir * (t - 3) * 16, py = mix(-4, 20 + rand(i + 30) ** 1.2 * (tall ? 560 : 240), ease.soft(go)), px = py > 70 && py < (tall ? 330 : 400) && Math.abs(free) < 430 ? free + Math.sign(free || 1) * 430 * span(py, 70, 120) : free; snake(ctx, px, py, 150 + rand(i + 3) * 110, t + i, { size: 13 + (py / 30), dir, up: 10, color: ["#4fd1a1", "#3bb58a", "#7fdc8f", "#2f9a86"][i % 4] }); }
    };
  },
});
