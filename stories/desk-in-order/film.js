// A messy paper desk, seen from above, folds itself into perfect order.
import { ease, mix, rand, span, story, tune } from "../../kit/story.js";
import { box, dot } from "../../kit/util.js";
import { grain, lay, nudge, overlay, piece, rect, show, step, torn } from "../../kit/paper.js";

const cut = (w, h, r = 10) => { const p = new Path2D(); p.roundRect(-w / 2, -h / 2, w, h, r); return p; };
export default story({
  line: "Everything has a place.", ink: "#17332f", glowing: false, bpm: 108, poster: 5, grain: 0.018,
  music: (m, s) => { tune(m, { mood: "play", key: 55 }); for (let i = 0; i < 12; i++) m.paper(s(0.9 + i * 0.24), 0.8); m.bell(s(3.9), 84, 0.8); },
  scene: ({ W, H, tall }) => {
    const g = grain(W, H, 56), P = (w, h, f) => piece(w + 120, h + 120, f), sheet = (c, n) => P(230, 310, (x) => { lay(x, cut(230, 310, 4), c); x.fillStyle = "rgba(20,50,50,.2)"; for (let i = 0; i < 9; i++) x.fillRect(-84, -116 + i * 27, 90 + rand(i + n) * 76, 7); x.fillStyle = n % 2 ? "#ff6b4a" : "#1f9c8a"; x.fillRect(-84, -138, 60, 9); });
    const back = (c) => P(230, 155, (x) => { lay(x, cut(230, 155, 4), c, { high: 0.6 }); x.fillStyle = "rgba(20,50,50,.12)"; x.fillRect(-115, 68, 230, 5); });
    const pencil = (c) => P(30, 320, (x) => { lay(x, cut(30, 240, 3), c, { high: 0.7 }); x.fillStyle = "rgba(255,255,255,.3)"; x.fillRect(-5, -120, 10, 240); lay(x, torn([[-15, -118], [15, -118], [0, -160]], 1, 0), "#f6dcb4", { high: 0.3 }); x.fillStyle = "#17332f"; x.beginPath(); x.moveTo(-5, -147); x.lineTo(5, -147); x.lineTo(0, -161); x.fill(); x.fillStyle = "#ff9fb2"; x.fillRect(-15, 92, 30, 28); x.fillStyle = "#fff6e4"; x.fillRect(-15, 84, 30, 9); });
    const note = (c, n) => P(130, 130, (x) => { lay(x, torn([[-65, -65], [65, -65], [65, 44], [44, 65], [-65, 65]], n, 1), c, { high: 0.6 }); x.fillStyle = "rgba(20,50,50,.55)"; x.fillRect(-42, -30, 78, 9); x.fillRect(-42, -6, 54, 9); });
    const book = P(250, 330, (x) => { lay(x, cut(250, 330, 14), "#ff6b4a"); x.fillStyle = "#d94a2c"; x.fillRect(-125, -165, 34, 330); lay(x, cut(130, 84, 8), "#fff6e4", { high: 0.3 }); x.fillStyle = "#17332f"; x.fillRect(-40, -12, 80, 9); x.fillRect(-28, 8, 56, 7); });
    const keys = P(600, 230, (x) => { lay(x, cut(600, 230, 22), "#17332f"); for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) { if (r === 3 && c > 2 && c < 9) { if (c === 3) box(x, -290 + 14 + 3 * 47.6, 56, 6 * 47.6 - 6, 42, 9, "#f4efe2"); continue; } box(x, -276 + c * 47.6, -96 + r * 50.6, 41, 42, 9, (r + c * 5) % 11 === 3 ? "#ffc845" : (r * 7 + c) % 13 === 2 ? "#ff6b4a" : "#f4efe2"); } });
    const cup = P(220, 220, (x) => { lay(x, cut(200, 44, 20), "#fff6e4", { high: 0.5 }); const o = (r) => { const p = new Path2D(); p.arc(-10, 0, r, 0, 7); return p; }; lay(x, o(86), "#fff6e4"); lay(x, o(66), "#7a3e22", { high: 0, edge: null }); lay(x, o(40), "#a8643c", { high: 0, edge: null }); });
    const ruler = P(60, 480, (x) => { lay(x, cut(60, 480, 6), "#ffc845"); x.fillStyle = "#17332f"; for (let i = 0; i < 23; i++) x.fillRect(-30, -220 + i * 20, i % 5 ? 16 : 30, 4); });
    const plant = P(260, 260, (x) => { const o = new Path2D(); o.arc(0, 0, 74, 0, 7); lay(x, o, "#e7553a"); for (let i = 0; i < 12; i++) { x.save(); x.rotate(i * 0.5236 + (i % 2) * 0.1); const l = new Path2D(), q = i % 2 ? 124 : 92; l.moveTo(0, 0); l.quadraticCurveTo(38, -q * 0.55, 0, -q); l.quadraticCurveTo(-38, -q * 0.55, 0, 0); lay(x, l, i % 2 ? "#1f9c8a" : "#157365", { high: 0.4 }); x.restore(); } });
    const ball = P(150, 150, (x) => { lay(x, torn(Array.from({ length: 9 }, (_, i) => [Math.cos(i * 0.698) * (58 + rand(i) * 16), Math.sin(i * 0.698) * (58 + rand(i * 3) * 16)]), 3, 3), "#fff6e4"); x.strokeStyle = "rgba(20,50,50,.22)"; x.lineWidth = 4; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo((rand(i) - 0.5) * 90, (rand(i * 3) - 0.5) * 90); x.lineTo((rand(i * 5) - 0.5) * 90, (rand(i * 7) - 0.5) * 90); x.stroke(); } });
    const plane = P(150, 180, (x) => { lay(x, torn([[0, -86], [66, 74], [10, 52], [0, 80], [-10, 52], [-66, 74]], 1, 0), "#fff6e4"); x.fillStyle = "rgba(20,50,50,.16)"; x.beginPath(); x.moveTo(0, -84); x.lineTo(10, 52); x.lineTo(0, 78); x.fill(); });
    // piece, messy place (-1 to 1) and turn, tidy place wide, tidy place tall, back of the fold
    const A = [[keys, -0.3, 0.34, 0.42, [115, 227], [-175, 270]], [sheet("#fff6e4", 1), -0.66, -0.34, -0.5, [-610, -85], [-85, -287], back("#efe3c8")], [sheet("#d7f0e6", 2), 0.62, 0.52, 0.7, [-610, 90], [-85, -112], back("#bfe3d5")], [book, 0.14, -0.3, -0.62, [-340, 3], [-355, -200]], [ruler, -0.24, -0.62, 1.1, [695, 90], [300, -125]], [sheet("#fff6e4", 4), 0.42, -0.5, 0.35, [-610, 265], [-85, 63], back("#ffd9c4")], [plant, 0.86, -0.64, 0.4, [295, -35], [285, 270]],
      [pencil("#1f9c8a"), 0.02, 0.1, 1.25, [485, 0], [90, -200], 0, 1], [pencil("#ff6b4a"), -0.56, 0.1, -1, [535, 0], [140, -200], 0, 1], [pencil("#3f6fd8"), 0.5, 0.05, 0.5, [585, 0], [190, -200], 0, 1], [note("#ffc845", 1), -0.86, 0.5, 0.5, [-405, 275], [-415, 50]], [note("#ff9fb2", 2), 0.3, 0.36, -0.4, [-272, 275], [-282, 50]], [note("#8fd3ff", 3), 0.78, 0.02, 0.3, [535, 275], [420, -300]], [cup, -0.02, 0.72, 0.9, [-90, -35], [145, 30]], [ball, 0.86, 0.5, 0, [105, -35], [420, -110], plane], [ball, -0.9, -0.1, 1, [105, -35], [420, -110], plane, 2]];
    return (ctx, t0) => {
      const t = step(t0, 60); ctx.fillStyle = "#6fd0bd"; ctx.fillRect(0, 0, W, H); ctx.fillStyle = "#7ed9c7"; for (let i = 0; i < 9; i += 2) ctx.fillRect(0, (i * H) / 9, W, H / 9); 
      const cy = tall ? 900 : 540; A.forEach(([p, mx, my, a, wide, high, fold, kind], i) => {
        const q = ease.inOut(span(t, 0.9 + i * 0.17, 1.9 + i * 0.17)), [nx, ny, nr] = nudge(t, i), goal = tall ? high : wide, x = W / 2 + mix(mx * (tall ? 400 : 800), goal[0], q) + nx, y = cy + mix(my * (tall ? 640 : 500), goal[1], q) + ny - Math.sin(q * Math.PI) * 60, r = a * (1 - q) + nr, s = 1 + Math.sin(q * Math.PI) * 0.22;
        if (kind === 2 && q > 0.5) return; if (!fold) return show(ctx, p, x, y, r, s);
        if (fold === plane) return q < 0.5 ? show(ctx, p, x, y, r, s * (1 - q * 0.9)) : show(ctx, fold, x, y, r, s);
        const f = span(q, 0.45, 1); if (f <= 0) return show(ctx, p, x, y, r, s); ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); ctx.save(); ctx.beginPath(); ctx.rect(-200, 0, 400, 260); ctx.clip(); show(ctx, p, 0, -77 * f); ctx.restore(); const u = Math.cos(f * Math.PI); if (u > 0) { ctx.save(); ctx.translate(0, 0); ctx.scale(1, u); ctx.beginPath(); ctx.rect(-200, -260, 400, 260); ctx.clip(); show(ctx, p, 0, 0); ctx.restore(); } else show(ctx, fold, 0, (77 * -u) * (1), 0, 1, -u); ctx.restore();
      });
      overlay(ctx, g, 0.55);
    };
  },
});
