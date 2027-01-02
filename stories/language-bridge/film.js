// Two people on two cliffs. Every new word is one more board of the bridge.
import { dot, ease, glow, line, mix, poly, puff, rand, ridge, sky, span, story, tree, tune, walker } from "../../kit/story.js";
import { box, font, spring } from "../../kit/util.js";

const WORDS = ["hello", "hola", "friend", "amigo", "yes", "sí", "thanks"], ORDER = [0, 6, 1, 5, 2, 4, 3], C = ["#ffd15c", "#ff7a59", "#ffffff", "#5fe0c8", "#ffd15c", "#ff7a59", "#ffffff"];
export default story({
  line: "Words build bridges.", ink: "#fff3df", bpm: 100, poster: 5, glowing: false,
  music: (m, s) => { tune(m, { mood: "calm", key: 52 }); for (let i = 0; i < 7; i++) m.wood(s(1.25 + i * 0.3), 60 + i * 3, 1); m.roll(s(4.1), [76, 79, 83, 88], "bell", 0.7, 0.06); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const g = tall ? 960 : 680, gap = tall ? 340 : 560, cx = W / 2, ph = tall ? 260 : 305, bw = (gap * 2) / 7, arch = (x) => g - Math.cos(((x - cx) / gap) * 1.5708) * (tall ? 60 : 84);
    sky(ctx, W, H, "#5b2a86", "#d4477e", "#ff9466", "#ffc98a"); const sy = mix(g - 90, g - 190, span(t, 0, 6)); glow(ctx, cx, sy, 720, "255,225,150", 0.6); dot(ctx, cx, sy, tall ? 150 : 168, "#ffe9b0"); puff(ctx, W * 0.16 + t * 12, H * 0.27, 260, "rgba(255,190,190,.4)"); puff(ctx, W * 0.86 - t * 10, H * 0.34, 230, "rgba(255,190,190,.4)");
    ridge(ctx, W, H, g + 20, 110, "#e0617c", 3, 0, 300); ridge(ctx, W, H, g + 120, 90, "#b2437a", 6, 200, 260); ridge(ctx, W, H, g + 270, 60, "#7d2f78", 1, 0, 240); for (let i = 0; i < 4; i++) puff(ctx, ((i * 520 + t * 24) % (W + 500)) - 250, g + 330 + (i % 2) * 60, 330, "rgba(255,200,190,.28)");
    for (const s of [-1, 1]) { const e = (x, y) => [cx + s * x, y]; poly(ctx, [e(gap, g), e(gap + 26, g + 120), e(gap - 24, g + 210), e(gap + 40, g + 360), e(gap + 10, H + 20), e(W, H + 20), e(W, g)], "#3d1a5c"); poly(ctx, [e(gap + 150, g), e(gap + 190, g + 160), e(gap + 130, g + 300), e(gap + 210, H + 20), e(W, H + 20), e(W, g)], "#2e1149"); box(ctx, s > 0 ? cx + gap - 8 : -30, g - 8, W / 2 - gap + 38, 34, 14, "#3fbf9b"); tree(ctx, cx + s * (gap + (tall ? 150 : 330)), g, tall ? 260 : 330, s > 0 ? "#2f9c86" : "#3fbf9b", "#2e1149", s > 0 ? "pine" : "round"); }
    // The boards. The word starts at a mouth and lands in its place.
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ORDER.forEach((slot, i) => {
      const at = 1 + i * 0.3, q = ease.inOut(span(t, at, at + 0.65)), x = cx - gap + bw * (slot + 0.5), s = slot < 3.5 ? -1 : 1; if (q <= 0) return; const land = spring(t, at + 0.6, 14, 0.4), a = mix(cx + s * (gap + 20), x, q), y = mix(g - ph * 0.9, arch(x) + 32, q) - Math.sin(q * Math.PI) * 130 + (q >= 1 ? (1 - land) * 16 : 0), turn = q < 1 ? Math.sin(q * 6) * 0.25 * s : Math.atan2(arch(x + 10) - arch(x - 10), 20);
      ctx.save(); ctx.translate(a, y); ctx.rotate(turn); ctx.scale(mix(0.7, 1, q), mix(0.7, 1, q)); box(ctx, -bw / 2 + 3, -30, bw - 6, 78, 16, "rgba(46,17,73,.55)"); box(ctx, -bw / 2 + 3, -38, bw - 6, 76, 16, C[slot]); font(ctx, tall ? 27 : 42, 700); ctx.fillStyle = "#3d1a5c"; ctx.fillText(WORDS[slot], 0, 1); ctx.restore();
    });
    const go = ease.inOut(span(t, 3.3, 4.7)), pts = []; for (const s of [-1, 1]) { const from = gap + (tall ? 90 : 120), x = cx + s * mix(from, tall ? 62 : 72, go), d = Math.abs(x - cx), y = (d > gap ? g : arch(x)) - 2, talk = go === 0; walker(ctx, x, y, ph, { dir: -s, k: go * 2.6, stand: go === 0 || go === 1, coat: s < 0 ? "#ffd15c" : "#5fe0c8", pants: s < 0 ? "#7d2f78" : "#274a8a", skin: s < 0 ? "#8b5a3c" : "#f0c19a", hair: s < 0 ? "#1b0d22" : "#8a3320", long: s > 0, hand: talk ? [22, -104 + Math.sin(t * 8 + s) * 5] : go === 1 ? [20, -98] : undefined }); pts.push([x, y]); }
    if (t > 4.7) { const q = ease.back(span(t, 4.7, 5.1)), hy = pts[0][1] - ph * 1.17 - Math.sin(t * 3) * 4; ctx.fillStyle = "#ff4f6d"; ctx.save(); ctx.translate(cx, hy); ctx.scale(q * 0.8, q * 0.8); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -8, -26, -46, 0, -14); ctx.bezierCurveTo(26, -46, 60, -8, 0, 30); ctx.fill(); ctx.restore(); }
    if (t < 1.5) for (const s of [-1, 1]) { const q = ease.back(span(t, 0.2 + (s > 0 ? 0.2 : 0), 0.6 + (s > 0 ? 0.2 : 0))) * (1 - span(t, 1.2, 1.5)), x = cx + s * (gap - (tall ? 40 : 30)), y = g - ph * 1.3; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); poly(ctx, [[s * 30, 30], [s * 84, 84], [s * 66, 20]], "#fff"); box(ctx, -96, -48, 192, 92, 40, "#fff"); font(ctx, 46, 700); ctx.fillStyle = s < 0 ? "#d4477e" : "#274a8a"; ctx.fillText(s < 0 ? "hello" : "hola", 0, 0); ctx.restore(); }
  },
});
