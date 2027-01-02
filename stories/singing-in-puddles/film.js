// Heavy rain, one lamp post, one umbrella. Somebody in a yellow coat is happier than the weather.
import { corners, dot, ease, glow, mix, poly, rain, rand, sky, span, story, towers, tune } from "../../kit/story.js";

const SKIN = "#c98a63", COAT = "#ffc52e", DARK = "#e39a12", BOOT = "#e8412f";
// Joints in parts of 100: [elbow, hand] and [knee, foot].
const person = (ctx, { arms: [b, f], legs: [lb, lf], lean = 0 }) => {
  Object.assign(ctx, { lineCap: "round", lineJoin: "round" });
  const limb = (pts, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](...p)); ctx.stroke(); }, leg = ([k, q]) => { limb([[0, -44], k, q], "#22305e", 9); limb([[mix(k[0], q[0], 0.45), mix(k[1], q[1], 0.45)], q], BOOT, 11); limb([[q[0], q[1] + 1], [q[0] + 7, q[1] + 1]], BOOT, 9); }, arm = ([e, h], c) => { limb([[lean * 30, -76], e, h], c, 9); dot(ctx, h[0], h[1], 4.6, SKIN); };
  arm(b, DARK); leg(lb); leg(lf);
  poly(ctx, [[lean * 32 - 9, -82], [lean * 32 + 9, -82], [19, -33], [-19, -33]], COAT); limb([[lean * 30 - 5, -80], [lean * 30 + 5, -80]], COAT, 9); for (const y of [-68, -56, -44]) dot(ctx, lean * 30 * ((-y - 36) / 40) + 5, y, 1.7, "#8a5200");
  const x = lean * 42 + 1; dot(ctx, x, -94, 12.5, COAT); dot(ctx, x + 3.4, -93.5, 9, SKIN); ctx.strokeStyle = "#3a1a14"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x + 6.5, -91.5, 3.4, 0.2, 2.4); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 7, -96, 1.8, 3.3, 6.1); ctx.stroke(); arm(f, COAT);
};
const umbrella = (ctx, x, y, turn, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); ctx.scale(s, s); ctx.strokeStyle = "#2a1630"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -46); ctx.stroke(); ctx.fillStyle = "#ef4b6c"; ctx.beginPath(); ctx.arc(0, -40, 42, Math.PI, 0); for (let i = 2; i >= 0; i--) ctx.arc(-28 + i * 28, -40, 14, 0, Math.PI, true); ctx.fill(); ctx.fillStyle = "#ff7d92"; ctx.beginPath(); ctx.moveTo(0, -82); ctx.quadraticCurveTo(-16, -66, -14, -42); ctx.arc(0, -40, 14, Math.PI, 0); ctx.quadraticCurveTo(16, -66, 0, -82); ctx.fill(); ctx.restore(); };
export default story({
  line: "Dance anyway.", accent: "#ffc52e", bpm: 120, poster: 5,
  music: (m, s) => { tune(m, { mood: "play", key: 53 }); m.every(0, m.beats, 0.5, (b, i) => m.drop(b, 0.25, 76 + (i % 4) * 3)); m.whoosh(s(3.9), 0.6, 0.6); m.boom(s(4.35), 0.6); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const G = tall ? 1290 : 850, k = tall ? 1.1 : 1, lx = W * (tall ? 0.72 : 0.64), a = ease.inOut(span(t, 1.5, 2.3)) * (1 - ease.inOut(span(t, 3.5, 4.2))), z = mix(1, tall ? 1.22 : 1.38, a);
    ctx.translate(W / 2, G); ctx.scale(z, z); ctx.translate(-mix(W / 2, lx - 120, a), -G);
    sky(ctx, W, H, "#0d2447", "#1a4a72", "#2f7f92"); towers(ctx, W, G, { color: "#16406a", n: 5, min: 420, max: tall ? 900 : 620, wide: 210, on: 0.14, light: "#8fd0d8", cell: 40 });
    for (let i = -1; i < 5; i++) { const x = i * 430 + 60, h = (tall ? 620 : 430) + (i % 2) * 60; ctx.fillStyle = i % 2 ? "#0f2f55" : "#123760"; ctx.fillRect(x, G - h, 418, h); ctx.fillStyle = "#0b2446"; ctx.fillRect(x - 6, G - h - 14, 430, 20); for (let q = 0; q < 3; q++) { ctx.fillStyle = rand(i * 5 + q) > 0.55 ? "#f3c877" : "#1e5276"; ctx.fillRect(x + 50 + q * 120, G - h + 54, 74, 100); } ctx.fillStyle = i % 2 ? "#e8806a" : "#3fa39a"; ctx.fillRect(x + 30, G - 218, 358, 34); ctx.fillStyle = "#f8dda0"; ctx.globalAlpha = 0.72; ctx.fillRect(x + 48, G - 180, 216, 150); ctx.globalAlpha = 1; ctx.fillStyle = "#0a1f3d"; ctx.fillRect(x + 292, G - 180, 76, 180); }
    ctx.fillStyle = "#0d2a4a"; ctx.fillRect(-900, G - 8, W + 1800, H);
    const ly = G - 560 * k; glow(ctx, lx, ly, 660, "255,205,110", 0.75); poly(ctx, [[lx - 40, ly], [lx + 40, ly], [lx + 330, G + 40], [lx - 330, G + 40]], "rgba(255,214,130,.11)"); ctx.fillStyle = "#071528"; ctx.fillRect(lx - 8, ly, 16, G - ly + 26); ctx.fillRect(lx - 20, G - 60, 40, 86); ctx.fillRect(lx - 30, G + 14, 60, 16); poly(ctx, [[lx - 46, ly - 50], [lx + 46, ly - 50], [lx + 28, ly + 24], [lx - 28, ly + 24]], "#fff0bd"); poly(ctx, [[lx - 58, ly - 48], [lx, ly - 92], [lx + 58, ly - 48]], "#071528"); ctx.fillRect(lx - 32, ly + 20, 64, 10);
    // Three acts: a proud walk, a dance with the lamp post, a jump into the puddle.
    const s = 3.9 * k, one = t < 1.7, two = t >= 1.7 && t < 3.6, px = W * (tall ? 0.4 : 0.42);
    if (one) { const q = Math.sin(t * 7.5), x = mix(W * 0.1, lx - 190 * k, t / 1.9); ctx.save(); ctx.translate(x, G + 30 - Math.abs(q) * 10); ctx.scale(s, s); umbrella(ctx, 17, -72, 0.16, 1.1); person(ctx, { lean: -0.06, arms: [[[-14, -62], [-20 - q * 5, -48]], [[14, -62], [17, -74]]], legs: [[[-8 - q * 6, -24], [-16 - q * 9, -3]], [[13 + q * 5, -27], [18 + q * 12, -5 - Math.max(0, q) * 8]]] }); ctx.restore(); }
    if (two) { const q = Math.sin((t - 1.7) * 3.3); ctx.save(); ctx.translate(lx - 50 * k, G + 30); ctx.rotate(-0.3 - q * 0.08); ctx.scale(s, s); umbrella(ctx, -36, -92, -0.75, 1.1); person(ctx, { lean: -0.14, arms: [[[-20, -80], [-36, -92]], [[13, -72], [33, -76]]], legs: [[[5, -24], [9, -1]], [[-20, -34], [-38, -22 - q * 8]]] }); ctx.restore(); }
    const pud = (x, y, r) => { ctx.fillStyle = "#4d9fb4"; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.17, 0, 0, 7); ctx.fill(); ctx.fillStyle = "rgba(255,232,170,.4)"; ctx.beginPath(); ctx.ellipse(x + r * 0.2, y - r * 0.02, r * 0.5, r * 0.06, 0, 0, 7); ctx.fill(); };
    pud(px, G + 64, 330 * k);
    if (!one && !two) { const q = span(t, 3.6, 4.35), up = Math.sin(q * Math.PI) * 200 * k + (q === 1 ? Math.abs(Math.sin((t - 4.35) * 3)) * 46 : 0), x = mix(lx - 120, px, q), sp = span(t, 4.3, 5.1); ctx.save(); ctx.translate(px + 360 * k, G + 46); ctx.scale(s, s); umbrella(ctx, 0, -42, 2.9, 1); ctx.restore();
      for (let i = 0; i < 22; i++) { const e = i / 21 * 2 - 1, h = (1 - e * e * 0.55) * (150 + rand(i) * 120) * k * Math.sin(Math.min(1, sp * 1.2) * 2.3), bx = px + e * (150 + sp * 190) * k; if (sp > 0 && h > 4) { poly(ctx, [[px + e * 130 * k - 14, G + 60], [px + e * 130 * k + 14, G + 60], [bx + 5, G + 50 - h], [bx - 5, G + 50 - h]], "rgba(190,236,244,.55)"); dot(ctx, bx, G + 46 - h, 9 + rand(i * 3) * 9, "#d8f6fb"); dot(ctx, bx + e * 46, G - h * 1.25, 5 + rand(i * 7) * 6, "#d8f6fb"); } }
      ctx.save(); ctx.translate(x, G + 46 - up); ctx.scale(s, s); person(ctx, { arms: [[[-19, -84], [-31, -102]], [[19, -84], [31, -102]]], legs: [[[-15, -28], [-21, -6]], [[15, -28], [18, -8]]] }); ctx.restore(); }
    ctx.setTransform(1, 0, 0, 1, 0, 0); const top = G + (tall ? 110 : 92); ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < H - top; i += 8) ctx.drawImage(ctx.canvas, 0, Math.max(0, top - i * 1.7 - 8), W, 8, Math.sin(i * 0.13 + t * 5) * (4 + i * 0.03), top + i, W, 9); ctx.restore(); const g = ctx.createLinearGradient(0, top, 0, H); g.addColorStop(0, "rgba(8,26,48,.1)"); g.addColorStop(1, "rgba(8,26,48,.85)"); ctx.fillStyle = g; ctx.fillRect(0, top, W, H - top);
    rain(ctx, W, H, t, { n: 260, color: "rgba(200,232,255,.34)", slant: 0.14 }); corners(ctx, W, H, 0.42, "4,12,34");
  },
});
