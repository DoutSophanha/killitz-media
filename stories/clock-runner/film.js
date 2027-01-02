// A tiny person, a giant clock, and very little time.
import { corners, dot, ease, mix, puff, sky, span, story, towers, tune, walker } from "../../kit/story.js";

export default story({
  line: "Every minute counts.", ink: "#3a2414", bpm: 120, poster: 2.6,
  music: (m, s) => { tune(m, { mood: "tense", key: 45, scale: "minor" }); m.every(0, m.beats, 1, (b, i) => m.wood(b, i % 2 ? 76 : 81, 0.8)); [3.7, 4.3, 4.9].forEach((a) => m.bell(s(a), 60, 1.6)); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const R = tall ? 440 : 348, cx = W / 2, cy = tall ? 950 : 602, tick = (v) => { const w = Math.floor(v), f = v - w; return w + ease.back(span(f, 0.55, 0.8)); };
    sky(ctx, W, H, "#f7dfb8", "#f3c58a", "#dd8a5c"); towers(ctx, W, H, { color: "#c97a55", n: 4, min: tall ? 300 : 160, max: tall ? 620 : 420, wide: 190, light: "#f6d09a", on: 0.3 });
    for (let i = 0; i < 4; i++) puff(ctx, ((i * 560 + t * 40) % (W + 500)) - 250, (tall ? 560 : 260) + (i % 2) * 130, 150, "rgba(255,246,228,.8)");
    dot(ctx, cx + 14, cy + 22, R * 1.1, "rgba(90,40,20,.25)"); dot(ctx, cx, cy, R * 1.1, "#4b2f26"); dot(ctx, cx, cy, R * 1.03, "#c9964d"); dot(ctx, cx, cy, R * 0.98, "#fbf1dc");
    for (let i = 0; i < 60; i++) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * Math.PI / 30); ctx.fillStyle = "#4b2f26"; i % 5 ? ctx.fillRect(-3, -R * 0.94, 6, 20) : ctx.fillRect(-9, -R * 0.94, 18, 54); ctx.restore(); }
    const min = -0.32 + tick(t * 1.6) * 0.045, hour = -1.15 + t * 0.012;
    const hand = (a, l, w, c) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.fillStyle = "rgba(60,30,20,.2)"; ctx.fillRect(-l * 0.16 + 6, -w / 2 + 12, l * 1.16, w); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-l * 0.16, -w / 2); ctx.lineTo(l * 0.9, -w / 2); ctx.lineTo(l, 0); ctx.lineTo(l * 0.9, w / 2); ctx.lineTo(-l * 0.16, w / 2); ctx.fill(); ctx.restore(); };
    hand(hour - 0.9, R * 0.5, 30, "#4b2f26"); hand(min, R * 0.84, 24, "#4b2f26");
    const sec = t * 1.05 - 1.9; ctx.save(); ctx.translate(cx, cy); ctx.rotate(sec); ctx.fillStyle = "#d8432f"; ctx.fillRect(-R * 0.2, -4, R * 1.12, 8); ctx.restore(); dot(ctx, cx, cy, 26, "#d8432f");
    // The runner stays on the big hand, which slowly tips down.
    const u = t < 3.6 ? 0.5 + 0.1 * Math.sin(t * 1.4) : mix(0.5 + 0.1 * Math.sin(5.04), 0.86, ease.inOut(span(t, 3.6, 4.1))), px = cx + Math.cos(min) * R * 0.84 * u + Math.sin(min) * 12, py = cy + Math.sin(min) * R * 0.84 * u - Math.cos(min) * 12, h = tall ? 215 : 172;
    const hop = Math.sin(span((t * 1.05) % 2.1, 0.9, 1.35) * Math.PI) * 26;
    walker(ctx, px, py - hop, h, { k: t * 2.1, run: 1, lean: -min * 0.3, coat: "#2f6f8f", pants: "#26364a", hair: "#3a211a", skin: "#d9a07a", hat: (c) => { c.fillStyle = "#26364a"; c.fillRect(-12, -103, 24, 4); c.fillRect(-8, -112, 16, 10); } });
    for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.5; ctx.fillStyle = "#4b2f26"; const q = (t * 3 + i * 0.33) % 1; ctx.fillRect(px - h * 0.35 - q * 70, py - h * (0.3 + i * 0.2), 46 * (1 - q), 5); ctx.globalAlpha = 1; }
    corners(ctx, W, H, 0.2, "90,40,20");
  },
});
