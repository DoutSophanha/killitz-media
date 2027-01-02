// Paper Collage: torn paper, printed photos and tape, moved by hand. Sample: Secondly, a made-up shop for second-hand clothes.
import { clamp, ease, mix, move, rand, signoff, span, spring } from "../../kit/util.js";
import { grain, lay, news, nudge, overlay, piece, printed, rect, scrap, show, step, sticker, strip, tape, torn } from "../../kit/paper.js";

const INK = "#1c1a1d", RED = "#e2362b", CREAM = "#f6edda", MUSTARD = "#eeb02e", TEAL = "#1f7f7a", PINK = "#f58fb0", BLUE = "#2c49c9", SKY = "#a9d4dd", GREEN = "#2f8a57";
// One beat is 0.625 seconds. Every scene starts on a beat.
const B = 0.625, CUT = [0, 7 * B, 14 * B, 19 * B];

const ell = (x, a, b, rx, ry, turn = 0, fill) => { x.beginPath(); x.ellipse(a, b, rx, ry, turn, 0, 7); if (fill) x.fillStyle = fill; x.fill(); };
const glow = (x, a, b, r, from, to) => { const g = x.createRadialGradient(a - r * 0.3, b - r * 0.35, r * 0.1, a, b, r * 1.15); g.addColorStop(0, from); g.addColorStop(1, to); return g; };

/** A grey portrait with soft shadows. It becomes a magazine photo when it is printed. */
const portrait = (who) => piece(330, 360, (x) => {
  const hair = who === "mother" ? "#2b2b2b" : "#3a3a3a";
  // Hair behind the head.
  if (who === "mother") {
    x.fillStyle = hair;
    x.beginPath();
    x.moveTo(-70, -118);
    x.bezierCurveTo(-150, -70, -96, 20, -138, 96);
    x.bezierCurveTo(-70, 134, -52, 90, -40, 60);
    x.lineTo(40, 60);
    x.bezierCurveTo(52, 90, 70, 134, 138, 96);
    x.bezierCurveTo(96, 20, 150, -70, 70, -118);
    x.bezierCurveTo(30, -150, -30, -150, -70, -118);
    x.fill();
  } else for (let i = 0; i < 26; i++) { const a = 2.7 + (i / 25) * 4.0; ell(x, Math.cos(a) * 86, -40 + Math.sin(a) * 84, 38, 38, 0, i % 3 ? hair : "#555"); }
  // Neck, then the face with light from the left.
  const neck = x.createLinearGradient(-40, 0, 40, 0);
  neck.addColorStop(0, "#c4c4c4");
  neck.addColorStop(1, "#6d6d6d");
  x.fillStyle = neck;
  x.beginPath();
  x.roundRect(-34, 30, 68, 130, 16);
  x.fill();
  ell(x, 0, 62, 44, 20, 0, "rgba(40,40,40,.5)");
  x.beginPath();
  x.moveTo(-74, -50);
  x.bezierCurveTo(-78, 30, -42, 78, 0, 80);
  x.bezierCurveTo(42, 78, 78, 30, 74, -50);
  x.bezierCurveTo(70, -128, -70, -128, -74, -50);
  x.fillStyle = glow(x, 0, -20, 96, "#f4f4f4", "#8a8a8a");
  x.fill();
  // Cheek, nose, lips.
  ell(x, -40, 22, 22, 15, 0.2, "rgba(120,120,120,.35)");
  ell(x, 42, 22, 20, 15, -0.2, "rgba(70,70,70,.4)");
  x.fillStyle = "rgba(60,60,60,.55)";
  x.beginPath();
  x.moveTo(5, -30);
  x.quadraticCurveTo(20, 14, 12, 20);
  x.quadraticCurveTo(0, 26, -10, 20);
  x.quadraticCurveTo(6, 16, 5, -30);
  x.fill();
  if (who === "mother") {
    x.fillStyle = "#333";
    x.beginPath();
    x.moveTo(-27, 42);
    x.quadraticCurveTo(-10, 30, 0, 37);
    x.quadraticCurveTo(10, 30, 27, 42);
    x.quadraticCurveTo(0, 64, -27, 42);
    x.fill();
    // Big round sunglasses.
    for (const s of [-1, 1]) { ell(x, s * 36, -22, 33, 31, 0, "#101010"); x.strokeStyle = "#f0f0f0"; x.lineWidth = 5; x.beginPath(); x.arc(s * 36 - 6, -28, 17, 3.3, 4.5); x.stroke(); }
    x.fillStyle = "#101010";
    x.fillRect(-10, -30, 20, 7);
    // Hair in front, parted in the middle.
    x.fillStyle = hair;
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, -118); x.bezierCurveTo(s * 30, -96, s * 72, -80, s * 82, 10); x.bezierCurveTo(s * 116, -60, s * 88, -140, 0, -130); x.fill(); }
    x.strokeStyle = "rgba(200,200,200,.5)";
    x.lineWidth = 4;
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(s * (20 + i * 12), -118 + i * 5); x.bezierCurveTo(s * (70 + i * 10), -90, s * (92 + i * 9), -30, s * (96 + i * 8), 40); x.stroke(); }
  } else {
    // A singer: closed eyes and an open mouth.
    x.strokeStyle = "#151515";
    x.lineCap = "round";
    for (const s of [-1, 1]) {
      x.lineWidth = 7;
      x.beginPath();
      x.moveTo(s * 18, -20);
      x.quadraticCurveTo(s * 36, -8, s * 54, -24);
      x.stroke();
      x.lineWidth = 8;
      x.beginPath();
      x.moveTo(s * 16, -50);
      x.quadraticCurveTo(s * 36, -66, s * 58, -54);
      x.stroke();
    }
    ell(x, 0, 46, 27, 20, 0, "#111");
    x.fillStyle = "#f4f4f4";
    x.fillRect(-17, 30, 34, 8);
    ell(x, 0, 58, 14, 6, 0, "#888");
    for (let i = 0; i < 11; i++) { const a = 3.5 + (i / 10) * 2.45; ell(x, Math.cos(a) * 62, -52 + Math.sin(a) * 50, 25, 24, 0, i % 3 ? hair : "#606060"); }
  }
}, 1.5);

/** The coat never changes. Everything around it does. */
const coat = () => piece(560, 720, (x) => {
  x.translate(0, -250);
  lay(x, torn([[-64, -14], [-128, 16], [-136, 130], [-112, 240], [-178, 470], [-60, 486], [0, 480], [66, 488], [180, 470], [112, 240], [136, 130], [128, 16], [64, -14]], 3, 1.4, 12), RED, { high: 0.9 });
  x.save();
  x.globalAlpha = 0.16;
  x.fillStyle = "#5b0808";
  x.fill(torn([[10, 60], [14, 480], [180, 470], [112, 240], [136, 130]], 1, 1, 14));
  x.restore();
  // Belt, pockets, collar.
  lay(x, torn(rect(236, 34, 0, 236), 4, 1.3), "#b3211b", { high: 0.25 });
  lay(x, torn(rect(48, 52, 0, 236), 5, 1), MUSTARD, { high: 0.3 });
  lay(x, torn(rect(26, 30, 0, 236), 5, 0.8), "#b3211b", { high: 0 });
  for (const s of [-1, 1]) lay(x, torn([[s * 52, 318], [s * 126, 306], [s * 134, 336], [s * 56, 348]], 6 + s, 1), "#c92a21", { high: 0.3 });
  for (const s of [-1, 1]) lay(x, torn([[s * 8, 118], [s * 20, 18], [s * 52, -26], [s * 98, 10], [s * 70, 62], [s * 86, 74]], 8 + s, 1.2), "#f0473a", { high: 0.45 });
  // Three black buttons. The yellow one was sewn on later.
  [[148, INK], [196, MUSTARD], [300, INK], [362, INK]].forEach(([y, c], i) => { lay(x, torn(Array.from({ length: 14 }, (_, k) => [Math.cos(k * 0.449) * 13 - 24, y + Math.sin(k * 0.449) * 13]), i, 0.6, 20), c, { high: 0.25 }); x.fillStyle = CREAM; x.fillRect(-28, y - 2, 3, 3); x.fillRect(-22, y - 2, 3, 3); });
}, 1.3);
const sleeve = (hand) => piece(150, 860, (x) => {
  if (hand) { ell(x, 2, 298, 27, 34, 0, "#fbf7ee"); ell(x, 2, 297, 22, 29, 0, "#b9b3ab"); x.fillStyle = "#8d8780"; for (let i = -2; i < 3; i++) x.fillRect(i * 8, 304, 2, 18); }
  lay(x, torn([[-44, -26], [-30, -46], [30, -46], [46, -26], [40, 268], [-38, 268]], 11, 1.3, 12), "#d93026", { high: 0.7 });
  lay(x, torn(rect(88, 34, 1, 252), 12, 1), "#b3211b", { high: 0.2 });
}, 1.3);
const legs = (who) => sticker(printed(piece(300, 260, (x) => {
  for (const s of [-1, 1]) {
    const g = x.createLinearGradient(s * 52 - 30, 0, s * 52 + 34, 0);
    g.addColorStop(0, who === "mother" ? "#eee" : "#777");
    g.addColorStop(1, who === "mother" ? "#888" : "#222");
    x.fillStyle = g;
    x.fillRect(s * 52 - 27, -130, 54, 160);
    x.fillStyle = "#1c1c1c";
    x.beginPath();
    x.roundRect(s * 52 - 32, who === "mother" ? 0 : -30, 64, who === "mother" ? 90 : 120, 8);
    x.roundRect(s * 52 - (s > 0 ? 32 : 62), 62, 94, 38, 16);
    x.fill();
    x.fillStyle = "#999";
    x.fillRect(s * 52 - 20, 14, 7, 50);
  }
}, 1.4), { cell: 5.5 }), 5, 0.6);

/** Cut-out letters, each on its own paper, like an old secret note. */
const letters = (text, size) => [...text].map((c, i) => {
  const [back, color] = [[RED, CREAM], [INK, CREAM], [MUSTARD, INK], [TEAL, CREAM], [PINK, INK], [BLUE, CREAM], [CREAM, INK], [RED, CREAM], [INK, MUSTARD]][i % 9], f = i % 3 === 1 ? "Geist" : "Fraunces", thin = /[il1]/.test(c) ? 0.56 : 0.86;
  const w = size * thin, h = size * (0.98 + rand(i) * 0.16);
  return piece(w + 60, h + 60, (x) => {
    scrap(x, rect(w, h).map(([a, b], k) => [a + (rand(i * 9 + k) - 0.5) * size * 0.1, b + (rand(i * 7 + k) - 0.5) * size * 0.1]), back, i, { rough: 1.6, white: 4, high: 0.6 });
    x.font = `${f === "Geist" ? 800 : 600} ${size * 0.82}px ${f}`;
    x.textAlign = "center";
    x.textBaseline = "alphabetic";
    x.fillStyle = color;
    x.fillText(c, 0, size * 0.27);
  }, 1.2);
});

export default {
  seconds: 15,
  bpm: 96,
  poster: 3.2,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env, paper = grain(W, H, 52), S = tall ? 1.3 : 0.92, neck = tall ? 560 : 300, k = tall ? 1.15 : 1;
    const big = (color, n, inside) => piece(W + 260, H + 260, (x) => scrap(x, rect(W + 150, H + 150), color, n, { rough: 9, white: 12, high: 0, inside }));
    const P = {
      coat: coat(), arm: sleeve(true), bare: sleeve(false),
      mother: sticker(printed(portrait("mother"), { cell: 6 }), 6), singer: sticker(printed(portrait("singer"), { cell: 6, ink: "#20164a" }), 6),
      legs1: legs("mother"), legs2: legs("singer"),
    };
    // Backgrounds. Every piece has its own moment, its place, and the side it comes from.
    const wide = (a, b) => (tall ? b : a);
    const city = piece(wide(1500, 1180), 700, (x) => {
      for (let i = 0; i < 9; i++) {
        const w = wide(150, 124), h = 220 + rand(i * 3.3) * 330, px = (i - 4) * w * 1.04;
        scrap(x, rect(w, h, px, 340 - h / 2), i % 3 === 0 ? "#d8cdb8" : i % 3 === 1 ? "#4a4541" : "#8f8577", i + 3, { rough: 2.5, white: 4, high: 0.4, inside: (q) => { for (let r = 0; r < 12; r++) for (let c = 0; c < 4; c++) { q.fillStyle = rand(i * 50 + r * 4 + c) > 0.45 ? "rgba(255,246,220,.85)" : "rgba(20,16,14,.55)"; q.fillRect(px - w * 0.34 + c * w * 0.19, 340 - h + 24 + r * 42, w * 0.11, 24); } } });
      }
    });
    const paperNews = (w, h, n, back = "#e9e1cf") => piece(w + 60, h + 60, (x) => scrap(x, rect(w, h), back, n, { rough: 7, white: 6, high: 0.6, inside: (q) => news(q, w - 30, h, 11, "rgba(40,36,34,.55)", n) }));
    const umbrella = piece(620, 520, (x) => {
      lay(x, torn(rect(13, 400, 0, 40), 1, 0.8), INK, { high: 0.3 });
      const top = -190;
      for (let i = 0; i < 6; i++) { const a = -270 + i * 90, b = a + 90, q = new Path2D(); q.moveTo(0, top - 50); q.quadraticCurveTo(a * 0.92, top - 30, a, top + 150); q.quadraticCurveTo((a + b) / 2, top + 108, b, top + 150); q.quadraticCurveTo(b * 0.92, top - 30, 0, top - 50); lay(x, q, i % 2 ? "#2c9a93" : TEAL, { high: 0.25 }); }
    });
    const year = (text, back, color) => piece(560, 290, (x) => { scrap(x, [[-230, -96], [222, -110], [236, 92], [-218, 108]], back, 7, { rough: 5, white: 7 }); x.font = "800 190px Geist"; x.letterSpacing = "-9px"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = color; x.fillText(text, 0, 8); tape(x, -190, -104, 130, 42, -0.4); });
    const Y1 = year("1974", CREAM, INK), Y2 = year("1996", INK, CREAM);
    const burst = (r, color, n, spikes = 15) => piece(r * 2 + 60, r * 2 + 60, (x) => scrap(x, Array.from({ length: spikes * 2 }, (_, i) => { const a = (i / spikes) * Math.PI, q = i % 2 ? r * 0.66 : r; return [Math.cos(a) * q, Math.sin(a) * q]; }), color, n, { rough: 1.5, white: 5, high: 0.6 }));
    const speaker = sticker(printed(piece(300, 560, (x) => { const g = x.createLinearGradient(-150, 0, 150, 0); g.addColorStop(0, "#777"); g.addColorStop(1, "#2a2a2a"); x.fillStyle = g; x.fillRect(-145, -275, 290, 550); for (const [y, r] of [[-150, 84], [105, 128]]) { ell(x, 0, y, r, r, 0, "#111"); ell(x, 0, y, r * 0.84, r * 0.84, 0, glow(x, 0, y, r, "#999", "#1b1b1b")); ell(x, 0, y, r * 0.34, r * 0.34, 0, glow(x, 0, y, r * 0.4, "#eee", "#444")); } }, 1.2), { cell: 6.5, ink: "#20164a" }), 6);
    const mic = sticker(printed(piece(120, 620, (x) => { x.fillStyle = "#555"; x.fillRect(-7, -210, 14, 520); ell(x, 0, 300, 58, 9, 0, "#222"); x.fillStyle = "#333"; x.fillRect(-15, -240, 30, 84); ell(x, 0, -262, 34, 40, 0, glow(x, 0, -262, 40, "#eee", "#444")); }, 1.3), { cell: 5 }), 5);
    const ray = piece(W * 1.6, W * 1.6, (x) => { for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; lay(x, torn([[0, 0], [Math.cos(a) * W, Math.sin(a) * W], [Math.cos(a + 0.26) * W, Math.sin(a + 0.26) * W]], i, 2, 30), "#3c5be0", { high: 0.2, edge: null }); } }, 0.7);
    const tag = piece(250, 340, (x) => { lay(x, torn([[-60, -120], [60, -120], [96, -74], [96, 130], [-96, 130], [-96, -74]], 2, 1), "#f3dfb4"); ell(x, 0, -84, 13, 13, 0, "#8b6f3e"); x.fillStyle = INK; x.textAlign = "center"; x.font = "600 46px Fraunces"; x.fillText("one", 0, 2); x.fillText("of one", 0, 50); x.fillStyle = RED; x.fillRect(-52, 78, 104, 7); });
    const hook = piece(460, 260, (x) => { x.strokeStyle = "#8d8f96"; x.lineWidth = 13; x.lineCap = "round"; x.lineJoin = "round"; Object.assign(x, { shadowColor: "rgba(30,20,15,.35)", shadowBlur: 10, shadowOffsetY: 8 }); x.beginPath(); x.moveTo(-26, -70); x.bezierCurveTo(-30, -120, 36, -116, 26, -72); x.bezierCurveTo(20, -50, 0, -52, 0, -18); x.moveTo(0, -18); x.lineTo(-150, 64); x.moveTo(0, -18); x.lineTo(150, 64); x.stroke(); });
    const A = [
      [[big(MUSTARD, 1), cx, H / 2, 0, -9, 0], [paperNews(wide(560, 420), wide(760, 560), 5), wide(210, 180), wide(300, 420), -0.09, 0, -1], [paperNews(wide(460, 420), wide(520, 480), 8, "#dcd3c0"), W - wide(170, 160), wide(240, 320), 0.07, 0.1, 1], [city, cx, H - wide(300, 560), 0, 0.2, 2], [piece(W + 200, 420, (x) => scrap(x, rect(W + 140, 330), "#6d6862", 4, { rough: 8, white: 9 })), cx, H - wide(20, 120), 0.01, 0.3, 2], [Y1, wide(390, 866), wide(260, 1222), -0.07, 0.55, tall ? 1 : -1, wide(1, 0.7)]],
      [[big(BLUE, 2), cx, H / 2, 0, -9, 0], [ray, cx, neck + 90, 0, 0.0, 3], [burst(wide(210, 200), PINK, 2), wide(330, 210), wide(760, 1180), 0.2, 0.25, -1], [burst(wide(150, 150), MUSTARD, 5, 11), W - wide(240, 180), wide(190, 360), 0.1, 0.35, 1], [speaker, wide(250, 170), H - wide(330, 660), -0.04, 0.3, 2], [speaker, W - wide(250, 170), H - wide(330, 660), 0.05, 0.4, 2], [piece(W + 200, 420, (x) => scrap(x, rect(W + 140, 330), PINK, 9, { rough: 8, white: 9 })), cx, H - wide(20, 120), -0.01, 0.2, 2], [Y2, wide(330, 205), wide(210, 1190), 0.06, 0.55, -1, wide(1, 0.7)]],
      [[big(CREAM, 3), cx, H / 2, 0, -9, 0], [piece(wide(900, 900), wide(980, 1300), (x, w, h) => scrap(x, rect(w - 60, h - 60), SKY, 12, { rough: 9, white: 10 })), cx, H / 2 - wide(0, 60), 0.03, 0.05, 2]],
    ];
    const C = [["She wore it\nto meet him.", "She wore it to meet him."], ["Her daughter\nwore it on stage.", "Her daughter wore it on stage."], ["Now it needs\nsomebody new.", "Now it needs somebody new."]].map(([a, b], i) => strip(tall ? a : b, tall ? 92 : 74, { n: i + 1, back: i === 1 ? MUSTARD : "#fffaf0" }));
    const name = letters("Secondly", tall ? 138 : 230), line = strip("Clothes with a past.", tall ? 78 : 66, { n: 6, back: "#fffaf0" });
    const nameW = name.reduce((a, p) => a + p.w - 52, 0);

    /** Slides in from a side in a few big steps, then sits still with a tiny shake. */
    const land = (ctx, t, [p, x, y, turn, at, from, size = 1], n) => {
      const q = at < 0 ? 1 : ease.soft(span(t, at, at + 0.3));
      if (q <= 0) return;
      const [a, b, c] = nudge(t, n, at < 0 ? 0 : 1), far = 1 - q;
      show(ctx, p, x + a + (from === 1 ? W * 0.6 : from === -1 ? -W * 0.6 : 0) * far, y + b + (from === 2 ? H * 0.8 : 0) * far, turn + c + far * 0.14 * (from || 0), from === 3 ? q * size : size);
    };
    const person = (ctx, t, scene, s) => {
      const beat = (t / B) % 1, hop = scene === 1 ? Math.abs(Math.sin((t / B) * Math.PI)) * 20 : scene === 0 ? Math.sin(t * 2.2) * 3 : 0, lean = scene === 1 ? Math.sin((t / B) * Math.PI) * 0.045 : scene === 0 ? Math.sin(t * 1.6) * 0.012 : Math.sin(t * 2.4) * 0.03;
      ctx.save();
      ctx.translate(cx, neck - hop + (scene === 2 ? 20 : 0));
      ctx.scale(S, S);
      ctx.rotate(lean);
      const [a, b, c] = nudge(t, 40 + scene, 0.8);
      const head = scene === 2 ? null : scene ? P.singer : P.mother;
      if (scene === 0) show(ctx, umbrella, 104, -160, 0.16 + Math.sin(t * 2) * 0.02, 1.02 * spring(s, 0.5, 9, 0.4));
      if (scene < 2) show(ctx, scene ? P.legs2 : P.legs1, a, 560, 0);
      if (head) show(ctx, head, a, -96 + b, c * 2 + (scene ? Math.sin((t / B) * Math.PI) * 0.08 : Math.sin(t * 1.3) * 0.03), 1.02);
      if (scene === 2) {
        // Nobody is in the coat: only a line that says "cut here".
        show(ctx, hook, 0, -48, 0);
        ctx.save();
        ctx.strokeStyle = INK;
        ctx.lineWidth = 7;
        ctx.lineCap = "round";
        ctx.setLineDash([22, 18]);
        ctx.lineDashOffset = -Math.round(t * 12) * 5;
        ctx.globalAlpha = span(s, 0.5, 0.8);
        ctx.beginPath();
        ctx.ellipse(0, -128, 88, 104, 0, 1.95, 7.47);
        for (const d of [-1, 1]) { ctx.moveTo(d * 24, 490); ctx.lineTo(d * 24, 640); ctx.lineTo(d * 104, 640); ctx.lineTo(d * 84, 490); }
        ctx.stroke();
        ctx.restore();
      }
      const up = scene === 1 ? 2.5 + Math.sin((t / B) * Math.PI) * 0.25 : 0;
      const arm = scene === 2 ? P.bare : P.arm;
      const swing = (side, turn) => { ctx.save(); ctx.translate(side * 104, 46); ctx.rotate(turn); show(ctx, arm, 0, 0, 0, side, 1); ctx.restore(); };
      swing(-1, scene === 1 ? up : 0.2 + Math.sin(t * 2) * 0.03);
      if (scene !== 0) swing(1, scene === 1 ? -0.75 - beat * 0.05 : -0.2 - Math.sin(t * 2) * 0.03);
      show(ctx, P.coat, 0, 250, 0);
      if (scene === 0) { ctx.save(); ctx.translate(106, 52); ctx.rotate(-2.55); ctx.scale(1, 0.62); show(ctx, P.arm, 0, 0, 0, 1, 1); ctx.restore(); }
      if (scene === 2) { ctx.save(); ctx.translate(112, 262); ctx.rotate(Math.sin(t * 3) * 0.1 - 0.1); ctx.strokeStyle = "#8b6f3e"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 70); ctx.stroke(); show(ctx, tag, 0, 150, 0, 0.95 * spring(s, 0.7, 9, 0.4)); ctx.restore(); }
      ctx.restore();
    };

    return (ctx, time) => {
      const t = step(time), n = CUT.findLastIndex((c) => t >= c - 1e-6), zoom = 1 + (time - CUT[n]) * 0.006;
      ctx.fillStyle = CREAM;
      ctx.fillRect(0, 0, W, H);
      const world = (i) => {
        // The first scene has already begun when the film starts.
        const s = t - CUT[i] + (i ? 0 : 0.55);
        A[i].forEach((a, j) => land(ctx, s, a, i * 20 + j));
        if (i === 0) { ctx.fillStyle = "rgba(45,110,140,.75)"; for (let r = 0; r < 46; r++) { const q = (rand(r) + t * 1.3) % 1, x = rand(r + 0.4) * W * 1.15 - q * 130; ctx.save(); ctx.translate(x, q * (H + 160) - 80); ctx.rotate(0.14); ctx.fillRect(0, 0, 6, 54 + rand(r) * 30); ctx.restore(); } }
        person(ctx, t, i, s);
        if (i === 1) show(ctx, mic, cx + wide(118, 150), neck + wide(196, 300), 0.06, wide(0.92, 1.25) * clamp(span(s, 0.3, 0.5)));
        const q = ease.soft(span(s, i ? 0.9 : 1.1, i ? 1.15 : 1.35));
        if (q > 0) { const [a, b, c] = nudge(t, 77 + i, 0.6); show(ctx, C[i], cx + a + (1 - q) * W * 0.7 * (i % 2 ? -1 : 1), (tall ? 1470 : H - 104) + b, -0.015 + i * 0.012 + c); }
      };
      ctx.save();
      ctx.translate(cx, H / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-cx, -H / 2);
      if (n < 3) {
        world(n);
      } else {
        // The last page: the coat grows small, the name lands letter by letter.
        const s = t - CUT[3];
        show(ctx, A[2][0][0], cx, H / 2);
        [[MUSTARD, wide(180, 120), wide(150, 250), 0.2], [TEAL, W - wide(170, 130), wide(190, 330), -0.15], [PINK, wide(220, 130), H - wide(130, 170), -0.1], [BLUE, W - wide(230, 130), H - wide(140, 190), 0.13]].forEach(([c, x, y, r], i) => { P["s" + i] ??= piece(620, 460, (q) => scrap(q, [[-260, -150], [240, -180], [270, 140], [-220, 190]], c, i + 20, { rough: 8, white: 9 })); land(ctx, s, [P["s" + i], x, y, r, -0.12 + i * 0.05, x < cx ? -1 : 1], 200 + i); });
        let x = cx - nameW / 2;
        name.forEach((p, i) => {
          const q = spring(s, 0.1 + i * 0.085, 12, 0.35), w = p.w - 52, [a, b, c] = nudge(t, 300 + i, 0.7);
          if (q > 0) show(ctx, p, x + w / 2 + a, (tall ? 800 : 430) + b + (rand(i * 3) - 0.5) * 34 - (1 - q) * 160, (rand(i + 5) - 0.5) * 0.18 + c, q);
          x += w;
        });
        const q = ease.soft(span(s, 1.15, 1.4)), [a, b, c] = nudge(t, 320, 0.6);
        if (q > 0) show(ctx, line, cx + a + (1 - q) * W, (tall ? 1010 : 650) + b, -0.012 + c);
      }
      ctx.restore();
      overlay(ctx, paper, 0.6);
      signoff(ctx, env, time, 13.3, INK);
    };
  },
  music: (m) => {
    // Three short songs that share one tune: soft, loud, then soft again with a question.
    const tune = [64, 67, 71, 72, 71, 67, 69, 64];
    for (const b of [0, 0.3, 0.6, 7, 7.3, 7.6, 14, 14.2, 19, 19.2]) m.paper(b, 1.3);
    m.every(0, 7, 1, (b, i) => (i % 2 ? m.brush(b, 0.9) : m.bass(b, [40, 45, 38, 43][i >> 1], 0.9)));
    m.every(0, 7, 0.5, (b, i) => m.keys(b, tune[i % 8], i % 2 ? 0.5 : 0.85));
    m.pad(0, [52, 55, 59, 64], 3.5, 0.6);
    m.pad(3.5, [50, 57, 60, 66], 3.4, 0.6);
    m.every(0, 7, 0.25, (b, i) => m.click(b, 0.1 + rand(i) * 0.12));
    m.boom(7, 0.7);
    m.every(7, 14, 1, (b, i) => { m.kick(b, 0.95); if (i % 2) m.clap(b, 0.9); });
    m.every(7, 14, 0.5, (b, i) => { m.hat(b + 0.25, 0.7); m.pluck(b, tune[i % 8] + 12, i % 2 ? 0.7 : 1); });
    m.every(7, 14, 0.5, (b, i) => m.bass(b, [40, 40, 45, 45, 38, 38, 43, 43][i % 8], 0.4, 0.8));
    m.roll(14.2, [59, 64, 67, 71], "keys", 0.9, 0.12);
    m.every(15, 19, 1, (b, i) => m.keys(b, [72, 71, 67, 66][i], 0.8, 2));
    m.every(16, 19, 1, (b) => m.click(b, 0.5));
    for (let i = 0; i < 8; i++) { m.pop(19.16 + i * 0.136, 0.8, 62 + [0, 2, 4, 5, 7, 9, 11, 12][i]); m.paper(19.16 + i * 0.136, 0.5, 0.1); }
    m.boom(19.3, 0.5);
    m.pad(19.4, [40, 52, 59, 64, 67], 4.6, 0.9, 1300);
    m.every(19.4, 23, 1, (b, i) => { m.bass(b, [40, 40, 45, 40][i], 0.9); m.snap(b + 0.5, 0.6); });
    m.paper(20.9, 1.2);
    m.roll(21, [64, 67, 71, 76], "keys", 1, 0.14);
    m.roll(22.4, [71, 76, 79, 83], "bell", 0.8, 0.12);
  },
};
