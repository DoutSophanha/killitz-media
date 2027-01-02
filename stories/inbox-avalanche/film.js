// A mountain of letters, one skier, and a mountain that gets smaller with every meter.
import { dot, ease, glow, mix, poly, puff, rand, sky, span, story, tree, tune } from "../../kit/story.js";
import { box } from "../../kit/util.js";

const keys = (t, list) => { let i = 0; while (i < list.length - 2 && t > list[i + 1][0]) i++; const [a, b] = [list[i], list[i + 1]], u = ease.inOut(span(t, a[0], b[0])); return a.slice(1).map((v, j) => mix(v, b[j + 1], u)); };
const letter = (ctx, x, y, w, a, n = 0) => {
  const h = w * 0.64; ctx.save(); ctx.translate(x, y); ctx.rotate(a); box(ctx, -w / 2 + 3, -h / 2 + 7, w, h, 9, "rgba(24,50,150,.28)"); box(ctx, -w / 2, -h / 2, w, h, 9, n % 7 === 3 ? "#ffe3a8" : n % 5 === 1 ? "#dbe6ff" : "#ffffff");
  Object.assign(ctx, { strokeStyle: n % 7 === 3 ? "#f0b64a" : "#a9bdf3", lineWidth: 4, lineJoin: "round" }); ctx.beginPath(); ctx.moveTo(-w / 2 + 6, -h / 2 + 7); ctx.lineTo(0, h * 0.1); ctx.lineTo(w / 2 - 6, -h / 2 + 7); ctx.stroke(); if (n % 4 === 0) dot(ctx, 0, h * 0.1, 8, "#ff5a3c"); ctx.restore();
};
/** The skier. c = 1 is low and fast, c = 0 stands up with the arms in the air. */
const skier = (ctx, x, y, a, c, t) => {
  const J = (p, q) => [mix(q[0], p[0], c), mix(q[1], p[1], c)], knee = J([18, -26], [5, -25]), hip = J([-14, -40], [0, -48]), neck = J([14, -70], [3, -80]), head = J([27, -84], [6, -97]), el = J([24, -50], [24, -92]), hand = J([42, -58], [30, -116]), hand2 = J([30, -48], [-26, -114]);
  const L = (pts, color, w) => { Object.assign(ctx, { strokeStyle: color, lineWidth: w, lineCap: "round", lineJoin: "round" }); ctx.beginPath(); pts.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](...p)); ctx.stroke(); };
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(1.7, 1.7);
  L([hand2, [hand2[0] - 50 * c - 4, hand2[1] + 34 + 22 * (1 - c)]], "#14226b", 3); L([neck, hand2], "#c93a22", 9);
  L([[-46, 0], [46, 0], [60, -9]], "#ffc42e", 6); L([[0, -5], knee, hip], "#1b2c86", 13); L([[-3, -5], [6, -5]], "#14226b", 11); L([hip, neck], "#ff5a3c", 23);
  const s = Math.sin(t * 13) * 5; L([neck, [neck[0] - 20, neck[1] - 2 + s], [neck[0] - 40 * c - 24, neck[1] + 4 - s]], "#ffc42e", 7);
  dot(ctx, ...head, 12, "#f0b48c"); ctx.fillStyle = "#1b2c86"; ctx.beginPath(); ctx.arc(head[0], head[1] - 1, 13.5, Math.PI * 0.95, Math.PI * 1.98); ctx.fill(); box(ctx, head[0] + 1, head[1] - 4, 14, 8, 4, "#9fe8ff");
  L([hand, [hand[0] - 62 * c + 4, hand[1] + 30 + 20 * (1 - c)]], "#14226b", 3); L([neck, el, hand], "#ff7a55", 9); dot(ctx, ...hand, 6, "#14226b"); ctx.restore();
};
export default story({
  line: "Down it goes.", glowing: false, logo: "#1b2c86", bpm: 124, poster: 2.8,
  music: (m, s) => { tune(m, { mood: "play", key: 50 }); m.whoosh(s(0.7), 2.6, 0.7); for (let i = 0; i < 8; i++) m.paper(s(0.9 + i * 0.3), 0.7); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const h = mix(700, 104, span(t, 0.8, 4.2) ** 1.25), hw = h * 1.3, slope = Math.atan2(h, hw), p = mix(0.03, 1, span(t, 0.7, 3.9)), out = ease.soft(span(t, 3.7, 4.7));
    const x = p * hw + out * 190, jump = Math.sin(span(t, 2, 3.5) * Math.PI), y = -h + p * h - jump * 86;
    const [fx, fy, z] = keys(t, tall ? [[0.9, 60, -420, 0.92], [2.4, x - 10, y - 30, 1.35], [3.3, x - 10, y - 30, 1.35], [4.5, 140, -250, 1.62]] : [[0.9, 0, -400, 1], [2.3, x + 20, y - 40, 1.5], [3.3, x + 20, y - 40, 1.5], [4.5, 130, -190, 1.9]]), sy = tall ? 920 : 540, X = (q) => W / 2 + (q - fx) * z, g = sy - fy * z;
    sky(ctx, W, H, "#2450e6", "#5b8bff", "#b8d3ff"); glow(ctx, W * 0.82, H * 0.24, 420, "255,240,190", 0.5); dot(ctx, W * 0.82, H * 0.24, tall ? 70 : 78, "#fff2c2");
    for (let i = 0; i < 4; i++) puff(ctx, ((i * 620 - 320 - fx * 0.3 - t * 14 + 4000) % (W + 700)) - 300, H * (0.24 + (i % 2) * 0.17), 250, "rgba(255,255,255,.42)");
    for (const [q, hh, c] of [[-820, 520, "#7fa4f7"], [520, 640, "#7fa4f7"], [-260, 380, "#98b8fb"], [1040, 420, "#98b8fb"]]) { const a = W / 2 + q - fx * 0.35, b = Math.min(g, H) + 10; poly(ctx, [[a - hh * 1.1, b], [a, b - hh], [a + hh * 1.1, b]], c); poly(ctx, [[a - hh * 0.3, b - hh * 0.727], [a, b - hh], [a + hh * 0.3, b - hh * 0.727], [a + hh * 0.1, b - hh * 0.8], [a - hh * 0.06, b - hh * 0.7]], "#e6efff"); }
    ctx.fillStyle = "#f2f6ff"; ctx.fillRect(0, g, W, H); ctx.translate(X(0), g); ctx.scale(z, z);
    for (const [q, s] of [[-620, 190], [-500, 130], [-410, 90], [560, 210], [690, 140], [800, 190]]) tree(ctx, q, 4, s, "#2f63d8", "#1b2c86", "pine");
    if (h > 200) poly(ctx, [[-hw - 30, 0], [0, -h], [hw + 30, 0]], "#c9d8ff");
    for (let r = 13; r >= 0; r--) for (let i = -10; i <= 10; i++) { const n = r * 23 + i + 300, a = (i + (r % 2) * 0.5) * 92 + (rand(n) - 0.5) * 26, b = -r * 54 - 24 + (rand(n * 3) - 0.5) * 12, room = hw * (1 + b / h) - Math.abs(a), k = Math.min(1, room / 30 + 0.9); if (k > 0) letter(ctx, a, b, 112 * k, (rand(n * 7) - 0.5) * 0.5 + (a > 0 ? 0.12 : -0.12), n); }
    for (let i = 0; i < 16; i++) { const a = 0.9 + i * 0.18, q = (t - a) / 0.9; if (q < 0 || q > 1) continue; const pp = mix(0.03, 1, span(a, 0.7, 3.9)), hh = mix(700, 104, span(a, 0.8, 4.2) ** 1.25); letter(ctx, pp * hh * 1.3 - 70 + q * (60 + rand(i) * 130), -hh + pp * hh - Math.sin(q * 2.6) * (110 + rand(i * 3) * 190) - 30, 84 * (1 - q * 0.35), q * (rand(i * 5) - 0.5) * 9, i); }
    skier(ctx, x, y + (out ? -2 : -12), mix(slope * (1 - jump * 0.75), 0, span(t, 3.7, 4)), 1 - ease.inOut(span(t, 4, 4.7)), t);
  },
});
