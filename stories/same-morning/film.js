// The alarm rings three times on the same morning. Every time one small thing is better.
import { dot, ease, mix, rand, span, story, tune } from "../../kit/story.js";
import { spring } from "../../kit/util.js";
import { grain, lay, nudge, overlay, piece, rect, scrap, show, step, torn } from "../../kit/paper.js";

export default story({
  line: "Try today again.", ink: "#4a2a1a", bpm: 126, poster: 5,
  music: (m, s) => { tune(m, { mood: "play", key: 53 }); for (const a of [0.3, 1.9, 3.5]) m.every(s(a), s(a + 0.6), 0.25, (b, i) => m.bell(b, i % 2 ? 91 : 88, 0.7)); [1.7, 3.3].forEach((a) => m.paper(s(a), 1)); },
  scene: ({ W, H, tall }) => {
    const g = grain(W, H, 55), round = (r, n = 30, sq = 1) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * 6.2832) * r, Math.sin((i / n) * 6.2832) * r * sq]), P = (w, h, f) => piece(w + 120, h + 120, f);
    const table = tall ? 1330 : 850, WIN = tall ? [540, 720, 0.86] : [410, 560, 0.94], CL = tall ? [370, 1110, 0.86] : [1010, 590, 1.06], VA = tall ? [800, 1330, 0.95] : [1480, 850, 1.1];
    const days = [["#7f8a9b", "#5d6676", "#a9b3c0", "#59606e"], ["#e7a58a", "#b56a55", "#a9d3e0", "#8c4f45"], ["#ffcf5c", "#e07a3f", "#7fd0ee", "#b5532f"]].map(([wall, wood, air, dark], n) => ({
      wall, room: piece(W, H, (x) => { x.translate(-W / 2, -H / 2); x.fillStyle = wall; x.fillRect(0, 0, W, H); for (let i = 0; i < W / 120; i++) { x.fillStyle = "rgba(255,255,255,.1)"; x.fillRect(i * 120, 0, 56, H); } lay(x, torn([[-40, table], [W + 40, table - 8], [W + 40, H + 60], [-40, H + 60]], n, 5), wood); }),
      win: P(620, 560, (x) => { lay(x, torn(rect(600, 540), 4 + n, 4), "#fff6e6"); const inn = torn(rect(530, 470), 8 + n, 2); x.save(); x.clip(inn); x.fillStyle = air; x.fill(inn); const hill = (y, c, k) => lay(x, torn([[-320, y], [-120, y - 50 * k], [90, y + 20], [320, y - 40 * k], [320, 300], [-320, 300]], y, 5), c); hill(120, ["#8a95a3", "#8cc0a0", "#7cc47a"][n], 1); hill(180, ["#6d7886", "#5fa384", "#4fa564"][n], 0.6);
        if (n === 2) { for (let i = 0; i < 12; i++) { x.save(); x.translate(60, -60); x.rotate(i * 0.5236); lay(x, torn([[-14, -112], [14, -112], [0, -170]], i, 2), "#ffb52e", { high: 0.3 }); x.restore(); } x.translate(60, -60); lay(x, torn(round(92), 3, 3), "#ffdb4d"); x.translate(-60, 60); }
        if (n === 1) { x.translate(120, -40); lay(x, torn(round(70), 3, 3), "#ffdb4d"); x.translate(-120, 40); }
        if (n < 2) for (const [a, b, r] of n ? [[40, -10, 70], [120, 10, 60], [-30, 14, 52]] : [[-150, -110, 88], [-40, -140, 110], [90, -110, 96], [190, -130, 80]]) { x.translate(a, b); lay(x, torn(round(r, 22, 0.8), a, 3), n ? "#fff" : "#5d6676", { high: 0.5 }); x.translate(-a, -b); }
        if (!n) { x.strokeStyle = "#dfe8f2"; x.lineWidth = 7; x.lineCap = "round"; for (let i = 0; i < 26; i++) { const a = rand(i) * 500 - 250, b = rand(i * 3) * 300 - 50; x.beginPath(); x.moveTo(a, b); x.lineTo(a - 10, b + 42); x.stroke(); } }
        x.restore(); for (const r of [rect(26, 490), rect(550, 26)]) lay(x, torn(r, 2, 2), "#fff6e6", { high: 0.3 }); lay(x, torn(rect(680, 46, 0, 280), 6, 3), "#fff6e6"); }),
      dark,
    }));
    const red = ["#8d4a52", "#d6533f", "#f0452f"], clock = days.map((_, n) => P(560, 600, (x) => { for (const q of [-1, 1]) { x.save(); x.rotate(q * 0.5); lay(x, torn(rect(38, 90, 0, 215), q, 2), "#3a2a2c"); x.restore(); } lay(x, torn(round(215), 2, 3), red[n]); lay(x, torn(round(172), 5, 2), "#fff8ea", { high: 0.5 }); x.fillStyle = "#3a2a2c"; for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * 0.5236); x.fillRect(-(i % 3 ? 4 : 8), -152, i % 3 ? 8 : 16, i % 3 ? 20 : 32); x.restore(); } for (const [a, l, w] of [[Math.PI * 7 / 6, 92, 22], [0, 128, 16]]) { x.save(); x.rotate(a); lay(x, torn([[-w / 2, 18], [w / 2, 18], [w / 3, -l], [-w / 3, -l]], 3, 1), "#3a2a2c", { high: 0.3, edge: null }); x.restore(); } dot(x, 0, 0, 17, red[n]); }));
    const bells = days.map((_, n) => P(420, 200, (x) => { lay(x, torn(rect(26, 120, 0, 20), 1, 2), "#3a2a2c"); lay(x, torn(rect(84, 34, 0, -44), 1, 2), "#3a2a2c"); for (const q of [-1, 1]) { x.save(); x.translate(q * 120, 30); x.rotate(q * 0.55); lay(x, torn([...round(78, 24).filter(([, b]) => b <= 1), [-78, 14], [78, 14]].sort((a, b) => Math.atan2(a[1] - 5, a[0]) - Math.atan2(b[1] - 5, b[0])), 3, 2), ["#b58e8a", "#ffc24a", "#ffd84d"][n]); x.restore(); } }));
    const vase = P(260, 320, (x) => lay(x, torn([[-46, -140], [46, -140], [40, -90], [92, 0], [70, 130], [-70, 130], [-92, 0], [-40, -90]], 4, 3), "#2f7f86")), flower = (c, mid) => P(220, 220, (x) => { for (let i = 0; i < 7; i++) { x.save(); x.rotate(i * 0.898); x.translate(0, -56); lay(x, torn(round(36, 14, 1.25), i, 2), c, { high: 0.4 }); x.restore(); } lay(x, torn(round(34, 16), 2, 2), mid, { high: 0.4 }); }), stem = P(60, 360, (x) => { lay(x, torn(rect(13, 340), 3, 2), "#3f8a4f", { high: 0.5 }); x.translate(16, 40); x.rotate(-0.6); lay(x, torn(round(34, 16, 0.42), 1, 2), "#4fa55c", { high: 0.4 }); });
    const fl = [flower("#ff6f61", "#ffd84d"), flower("#fff3e0", "#f0862f"), flower("#e85d9e", "#ffd84d")], cup = P(280, 200, (x) => { x.strokeStyle = "#fff6e6"; x.lineWidth = 22; x.beginPath(); x.arc(86, -6, 40, -1.4, 1.5); x.stroke(); lay(x, torn([[-84, -70], [84, -70], [62, 72], [-62, 72]], 2, 2), "#fff6e6"); lay(x, torn(rect(150, 24, 0, -20), 2, 2), "#e5533d", { high: 0, edge: null }); });
    return (ctx, t0) => {
      const t = step(t0, 60), cut = [0, 1.65, 3.3], draw = (n) => {
        const a = t - cut[n], [j, l, r] = nudge(t, n + 3), ring = a > 0.25 && a < 0.95 ? 1 : 0, s = ring * (Math.round(t * 12) % 2 ? 1 : -1), pop = (q) => (n && a < 2 ? spring(a, q, 10, 0.35) : 1);
        show(ctx, days[n].room, W / 2, H / 2); show(ctx, days[n].win, WIN[0] + j, WIN[1] + l, r, WIN[2]);
        if (n > 0) for (const [x, turn, f, d] of n === 1 ? [[0, 0.05, 0, 0]] : [[-62, -0.34, 1, -50], [66, 0.36, 2, -40], [0, 0.04, 0, 20]]) { ctx.save(); ctx.translate(VA[0], VA[1] - 220 * VA[2]); ctx.rotate(turn); const q = pop(0.4); show(ctx, stem, 0, (-60 + d * 0.5) * VA[2], 0, VA[2], VA[2] * q); show(ctx, fl[f], 0, (-215 + d * 0.6) * VA[2] * q, t * 0.1, VA[2] * q * 1.05); ctx.restore(); }
        show(ctx, vase, VA[0], VA[1] - 126 * VA[2], r, VA[2]);
        if (n === 2) show(ctx, cup, tall ? 800 : 1245, table + (tall ? 20 : 16), -0.02, (tall ? 0.72 : 0.9) * pop(0.6));
        ctx.save(); ctx.translate(CL[0] + s * 10, CL[1] - ring * 12); ctx.rotate(s * 0.05 + (n ? 0 : -0.03)); ctx.scale(CL[2], CL[2]); show(ctx, bells[n], 0, -238, s * 0.06); show(ctx, clock[n]); if (ring) { ctx.strokeStyle = n ? "#fff6e6" : "#dfe4ea"; ctx.lineWidth = 16; ctx.lineCap = "round"; for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const e = -Math.PI / 2 + q * (0.85 + i * 0.28); ctx.beginPath(); ctx.moveTo(Math.cos(e) * 300, Math.sin(e) * 300); ctx.lineTo(Math.cos(e) * 356, Math.sin(e) * 356); ctx.stroke(); } } ctx.restore();
      };
      const n = t >= cut[2] ? 2 : t >= cut[1] ? 1 : 0, q = n ? ease.soft(span(t, cut[n], cut[n] + 0.35)) : 1; if (q < 1) draw(n - 1);
      ctx.save(); if (q < 1) { const y = mix(-H, 0, q); ctx.fillStyle = "rgba(30,20,15,.3)"; ctx.fillRect(0, 0, W, y + H + 20); ctx.translate(0, y); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); } draw(n); ctx.restore(); overlay(ctx, g, 0.55);
    };
  },
});
