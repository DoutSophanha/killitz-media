// A red bike slides sideways through a night city, and its light draws the line.
import { clamp, corners, dot, ease, glow, line, mix, poly, rand, sky, span, story, towers, tune } from "../../kit/story.js";

const RED = "#ff3b2f", DARK = "#06141b";
const bike = (ctx, P, t, foot) => {
  glow(ctx, 0, -20, 420, "255,70,40", 0.5);
  for (const x of [-182, 186]) { dot(ctx, x, -76, 78, "#0b1016"); ctx.strokeStyle = "#8ff3e6"; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x, -76, 52, 0, 7); ctx.stroke(); dot(ctx, x, -76, 24, "#22323c"); for (let i = 0; i < 3; i++) line(ctx, [[x, -76], [x + Math.cos(t * 20 + i * 2.1) * 48, -76 + Math.sin(t * 20 + i * 2.1) * 48]], "#8ff3e6", 5); }
  P("M-80 -40 L90 -40 L120 -120 L-100 -130Z", "#1a242d"); line(ctx, [[186, -76], [60, -96]], "#3a4a55", 20);
  P("M-262 -112 C-262 -190 -196 -216 -120 -206 L-10 -158 L96 -160 C150 -186 210 -226 276 -222 L286 -190 C236 -150 196 -134 150 -118 L96 -74 L-76 -66 C-96 -136 -190 -160 -262 -112Z", RED); P("M-262 -112 C-240 -150 -170 -176 -110 -150 L-20 -112 L120 -112 L96 -74 L-76 -66 C-96 -136 -190 -160 -262 -112Z", "#c31f22"); P("M-206 -204 C-186 -270 -136 -288 -92 -274 L-74 -196Z", "rgba(143,243,230,.55)"); P("M244 -216 L286 -222 L296 -192 L256 -186Z", "#ffd6a0");
  line(ctx, foot ? [[74, -178], [-6, -130], [-34, -6]] : [[74, -178], [-20, -150], [30, -76]], "#13202a", 46); P(foot ? "M-76 -18 L-16 -18 L-12 8 L-88 8Z" : "M-8 -88 L52 -88 L54 -62 L-14 -62Z", "#f5efe2");
  line(ctx, [[70, -196], [-2, -300]], "#f2c230", 86); line(ctx, [[-10, -298], [-50, -226], [-120, -218]], "#d9a31e", 34); dot(ctx, -122, -218, 20, "#f5efe2"); dot(ctx, -48, -372, 60, "#f5efe2"); P("M-110 -392 C-90 -408 -50 -408 -30 -392 L-34 -350 C-60 -338 -92 -342 -106 -352Z", "#0b1016"); P("M-98 -388 L-74 -394 L-90 -352 L-102 -356Z", "#8ff3e6"); line(ctx, [[-44, -430], [12, -396]], RED, 16);
};
export default story({
  line: "Turn the night around.", bpm: 128, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "groove", key: 38, scale: "minor" }); m.whoosh(s(0.2), 1, 0.7); m.whoosh(s(2), 0.9, 0.9); m.boom(s(3.8), 0.8); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const P = (d, c) => { ctx.fillStyle = c; ctx.fill(new Path2D(d)); }, at = (x, y, k, r, f) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(k, k); f(); ctx.restore(); }, trail = (pts) => { for (const [c, w] of [["rgba(255,60,40,.22)", 74], ["rgba(255,80,50,.5)", 34], ["#ff6a4a", 16], ["#ffe6d2", 6]]) line(ctx, pts, c, w); };
    const g = tall ? 1280 : 770, city = (sh) => { sky(ctx, W, g * 1.1, "#05202a", "#0c4650", "#2f9a8c"); glow(ctx, W * 0.5, g, W * 0.7, "140,255,220", 0.35); towers(ctx, W, g, { color: "#0d4650", n: 2, min: 300, max: tall ? 1000 : 640, wide: 170, shift: sh * 0.2, light: "#9df5dc", on: 0.16 }); towers(ctx, W, g, { color: "#082e38", n: 5, min: 180, max: tall ? 760 : 460, wide: 230, shift: sh * 0.5, light: "#ffc46a", on: 0.2, cell: 40 }); };
    if (t < 1.95) {
      city(t * 2400); for (let i = 0; i < 4; i++) { const x = ((i * 700 - t * 2600) % 2800 + 2800) % 2800 - 300; glow(ctx, x, g - 330, 130, i % 2 ? "255,190,90" : "120,255,230", 0.8); ctx.fillStyle = i % 2 ? "#ffc46a" : "#8ff3e6"; ctx.fillRect(x - 60, g - 420, 120, 170); ctx.fillStyle = "#082e38"; ctx.fillRect(x - 46, g - 406, 92, 142); dot(ctx, x, g - 335, 26, i % 2 ? "#ffc46a" : "#8ff3e6"); ctx.fillStyle = "#04181f"; ctx.fillRect(x - 6, g - 250, 12, 250); }
      ctx.fillStyle = DARK; ctx.fillRect(0, g, W, H); for (let i = 0; i < 16; i++) { const y = g + 20 + rand(i) * (H - g), l = 200 + rand(i * 3) * 600, x = (((rand(i * 7) * 3000 - t * 4200) % 3000) + 3000) % 3000 - 700; ctx.fillStyle = i % 3 ? "rgba(140,240,220,.22)" : "rgba(255,190,100,.35)"; ctx.fillRect(x, y, l, 5); }
      const x = mix(W * 1.1, W * (tall ? 0.42 : 0.36), ease.soft(span(t, 0, 0.9))), y = g + 110; trail([[x + 200, y - (tall ? 196 : 245)], [W + 100, y - (tall ? 196 : 245)]]); ctx.fillStyle = "rgba(255,70,40,.25)"; ctx.fillRect(x + 100, y + 20, W, 20); at(x, y, tall ? 1 : 1.25, -0.03, () => bike(ctx, P, t)); glow(ctx, x - 320, y - 180, 260, "255,240,200", 0.9);
    } else if (t < 3.8) {
      const u = ease.soft(span(t, 1.95, 3.7)), x = mix(W * 0.72, W * (tall ? 0.48 : 0.44), u), y = tall ? 1260 : 890, k = tall ? 1.25 : 1.55, v = H * (tall ? 0.42 : 0.36);
      sky(ctx, W, H, "#05202a", "#0f5660", "#05161d"); glow(ctx, W * 0.5, v, W * 0.5, "150,255,225", 0.7); for (const q of [-1, 1]) for (let i = 5; i >= 0; i--) { const a = 90 + i ** 1.9 * 62, b = 90 + (i + 1) ** 1.9 * 62, h = 1.5, c = W / 2; const col = ["#0e5660", "#0c4752", "#0a3a45", "#082e39", "#07252e", "#051c24"][i]; poly(ctx, [[c + q * a, v + a * 0.16], [c + q * b, v + b * 0.16], [c + q * b, v - b * h], [c + q * a, v - a * h]], col); const m = (a + b) / 2, w = (b - a) * 0.24, cc = i % 2 ? "#ffc46a" : "#8ff3e6"; for (let j = 1; j < 5; j++) poly(ctx, [[c + q * (m - w), v - (m - w) * j * 0.28], [c + q * (m + w), v - (m + w) * j * 0.28], [c + q * (m + w), v - (m + w) * (j * 0.28 - 0.1)], [c + q * (m - w), v - (m - w) * (j * 0.28 - 0.1)]], (i + j) % 3 ? "rgba(140,240,220,.16)" : cc); }
      poly(ctx, [[W / 2 - 90, v + 14], [W / 2 + 90, v + 14], [W * 1.6, H], [-W * 0.6, H]], "#07202a"); ctx.fillStyle = "#07202a"; ctx.fillRect(0, v + W * 0.085, W, H);
      const arc = Array.from({ length: 40 }, (_, i) => { const s = i / 39, e = s * s; return [mix(W / 2 + 10, x + 230 * k, e) + Math.sin(s * Math.PI) * W * 0.3 * (0.4 + s), mix(v + 20, y - 70, e)]; }); trail(arc);
      for (let i = 0; i < 16; i++) { const q = (rand(i) + t * 1.3) % 1; ctx.globalAlpha = 0.4 * (1 - q); dot(ctx, x + (190 + q * 520) * k * 0.8 + rand(i * 3) * 60, y - 20 - q * 150 * rand(i * 5), 24 + q * 90, "#a9e9dd"); } ctx.globalAlpha = 1;
      at(x, y, k, 0.16, () => bike(ctx, P, t, true)); for (let i = 0; i < 40; i++) { const q = (rand(i) + t * 2) % 1, a = rand(i * 3) * 0.8; line(ctx, [[x + 60 + q * 620, y - q * 420 * a], [x + 96 + q * 640, y - q * 440 * a]], q < 0.5 ? "#fff1c4" : "#ff9a4a", 5 * (1 - q) + 1); } glow(ctx, x - 300 * k, y - 210, 330, "255,240,200", 0.85);
    } else {
      const c = W * 0.5, y = tall ? 1230 : 800, k = tall ? 0.95 : 0.92; city(300); ctx.fillStyle = "#06181f"; ctx.fillRect(0, g - 40, W, H); glow(ctx, c, y, W * 0.5, "255,80,50", 0.35);
      const R = tall ? 480 : 700, a0 = -0.9, n = 60, ring = Array.from({ length: n }, (_, i) => { const a = a0 + (i / (n - 1)) * 5.4, r = R * (1 - 0.25 * (i / n)); return [c + Math.cos(a) * r, y + 26 + Math.sin(a) * r * 0.2]; }); trail([[W + 60, g - 36], [c + R * 0.9, g - 20], ...ring]);
      ctx.save(); ctx.globalAlpha = 0.22; at(c, y + 12, k, 0, () => { ctx.scale(1, -0.5); bike(ctx, P, 0, true); }); ctx.restore(); at(c, y, k, 0, () => bike(ctx, P, 0, true)); glow(ctx, c - 250 * k, y - 140 * k, 230, "255,240,200", 0.9 * clamp(1)); sky2(ctx, W, H);
    }
    corners(ctx, W, H, 0.45, "0,8,14");
  },
});
const sky2 = (ctx, W, H) => { const g = ctx.createLinearGradient(0, 0, 0, H * 0.34); g.addColorStop(0, "rgba(3,20,28,.9)"); g.addColorStop(1, "rgba(3,20,28,0)"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 0.34); };
