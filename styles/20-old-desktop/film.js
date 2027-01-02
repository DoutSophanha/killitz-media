// Old Desktop: a loud retro computer with far too many windows, and then just one. Sample: Onepane, a made-up office app.
import { box, clamp, dot, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, cursor, label, tick } from "../../kit/ui.js";

const DESK = "#9b8cff", CALM = "#fff3d6", INK = "#1a1330", PAPER = "#fffaf0", PINK = "#ff7ac2", MINT = "#7be3b4", YELLOW = "#ffd84a", SKY = "#7cc7ff";
const CLICK = 4.75, LINE = 7;
const MESS = [["report_final", "sheet"], ["report_final_2", "sheet"], ["notes", "text"], ["Oops", "warn"], ["report_REAL_final", "sheet"], ["inbox (214)", "mail"], ["calendar old", "cal"], ["Oops again", "warn"], ["chat", "text"], ["untitled 7", "sheet"], ["do not delete", "text"], ["Oops!!!", "warn"]];
const BARS = [PINK, SKY, MINT, YELLOW];

/** A chunky window. x, y is its middle. */
const pane = (ctx, x, y, w, h, title, bar, inside, s = 1, sy = s) => {
  if (s <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, sy);
  ctx.fillStyle = INK;
  ctx.fillRect(-w / 2 + 16, -h / 2 + 16, w, h);
  ctx.fillStyle = PAPER;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = bar;
  ctx.fillRect(-w / 2, -h / 2, w, 70);
  ctx.strokeStyle = INK;
  ctx.lineWidth = LINE;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + 70); ctx.lineTo(w / 2, -h / 2 + 70); ctx.stroke();
  label(ctx, title, -w / 2 + 24, -h / 2 + 47, 34, INK, { family: "Geist Mono", weight: 600 });
  const q = w / 2 - 50;
  ctx.fillStyle = PAPER; ctx.fillRect(q - 2, -h / 2 + 17, 36, 36); ctx.lineWidth = 5; ctx.strokeRect(q - 2, -h / 2 + 17, 36, 36);
  ctx.beginPath(); ctx.moveTo(q + 7, -h / 2 + 26); ctx.lineTo(q + 25, -h / 2 + 44); ctx.moveTo(q + 25, -h / 2 + 26); ctx.lineTo(q + 7, -h / 2 + 44); ctx.stroke();
  ctx.save();
  ctx.beginPath(); ctx.rect(-w / 2 + 4, -h / 2 + 74, w - 8, h - 78); ctx.clip();
  ctx.translate(0, 35);
  inside(w, h - 70);
  ctx.restore();
  ctx.restore();
};
const button = (ctx, x, y, w, text, fill = YELLOW, down = 0) => {
  ctx.fillStyle = INK; ctx.fillRect(x - w / 2 + 9, y - 38 + 9, w, 76);
  ctx.fillStyle = fill; ctx.fillRect(x - w / 2 + down * 8, y - 38 + down * 8, w, 76);
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(x - w / 2 + down * 8, y - 38 + down * 8, w, 76);
  label(ctx, text, x + down * 8, y + 13 + down * 8, 36, INK, { align: "center", weight: 650 });
};
const fillings = (ctx, kind) => (w, h) => {
  ctx.fillStyle = INK; ctx.strokeStyle = INK;
  if (kind === "sheet") { ctx.lineWidth = 3; ctx.fillStyle = "#d6f5e6"; ctx.fillRect(-w / 2, -h / 2, w, 46); for (let x = -w / 2; x < w / 2; x += 110) { ctx.beginPath(); ctx.moveTo(x, -h / 2); ctx.lineTo(x, h / 2); ctx.stroke(); } for (let y = -h / 2 + 46, r = 0; y < h / 2; y += 46, r++) { ctx.beginPath(); ctx.moveTo(-w / 2, y); ctx.lineTo(w / 2, y); ctx.stroke(); for (let c = 0; c < 6; c++) if (rand(r * 7 + c) > 0.35) { ctx.fillStyle = "rgba(26,19,48,.55)"; ctx.fillRect(-w / 2 + 16 + c * 110, y + 16, 30 + rand(r + c * 3) * 46, 12); } } }
  if (kind === "text") for (let i = 0; i < 9; i++) ctx.fillRect(-w / 2 + 30, -h / 2 + 34 + i * 38, (w - 60) * (0.5 + rand(i) * 0.5), 12);
  if (kind === "mail") for (let i = 0; i < 6; i++) { const y = -h / 2 + 50 + i * 66; dot(ctx, -w / 2 + 50, y, 20, BARS[i % 4]); ctx.fillStyle = INK; ctx.fillRect(-w / 2 + 88, y - 15, 150, 12); ctx.fillStyle = "rgba(26,19,48,.4)"; ctx.fillRect(-w / 2 + 88, y + 6, w * 0.6, 10); }
  if (kind === "cal") for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const s = (w - 60) / 7; ctx.fillStyle = rand(r * 9 + c) > 0.6 ? BARS[(r + c) % 4] : "#efe6d2"; ctx.fillRect(-w / 2 + 30 + c * s, -h / 2 + 26 + r * 70, s - 10, 60); }
  if (kind === "warn") { dot(ctx, -w / 2 + 92, -36, 50, YELLOW); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-w / 2 + 92, -36, 50, 0, 7); ctx.stroke(); label(ctx, "!", -w / 2 + 92, -10, 74, INK, { align: "center", weight: 800 }); label(ctx, "Which file", -w / 2 + 170, -42, 42, INK); label(ctx, "is the real one?", -w / 2 + 170, 8, 42, INK); button(ctx, 60, 84, 220, "No idea"); }
};

export default {
  seconds: 12,
  bpm: 126,
  poster: 4.3,
  grain: 0.004,
  make: (env) => {
    const { W, H, tall, cx } = env, mid = tall ? 780 : 480;
    return (ctx, t) => {
      const calm = move(t, CLICK + 0.35, CLICK + 1.0, ease.inOut);
      ctx.fillStyle = DESK;
      ctx.fillRect(0, 0, W, H);
      // A checked pattern, as old as the computer.
      ctx.fillStyle = "#8f7ff6";
      for (let y = 0; y < H; y += 48) for (let x = (y / 48) % 2 ? 48 : 0; x < W; x += 96) ctx.fillRect(x, y, 48, 48);
      if (calm > 0) { ctx.fillStyle = CALM; const k = calm; ctx.fillRect(cx - (W / 2) * k, mid - (mid + 10) * k, W * k, (H + 20) * k); }

      const beat = 60 / 126;
      MESS.forEach(([title, kind], i) => {
        const from = i < 4 ? i * beat - (i ? 0 : 0.25) : 4 * beat + (i - 4) * beat * 0.5, warn = kind === "warn", w = warn ? 620 : tall ? 720 : 760, h = warn ? 330 : 470;
        // Old computers leave a trail when they are tired.
        if (t < from) return;
        const a = i === 0 ? [0, 0] : [(rand(i * 3 + 1) - 0.5) * (tall ? 430 : 1120), (rand(i * 5 + 4) - 0.5) * (tall ? 1000 : 560)], shut = move(t, CLICK + 0.06 + (11 - i) * 0.02, CLICK + 0.26 + (11 - i) * 0.02, ease.in);
        if (shut >= 1) return;
        const k = spring(t, from, 15, 0.3), s = (tall ? 1 : 0.94) * mix(0.3, 1, k);
        const n = title === "Oops!!!" ? 9 : 1;
        for (let j = n - 1; j >= 0; j--) { const show = n === 1 ? 1 : t > from + 0.1 + (n - j) * 0.07; if (show) pane(ctx, mix(cx + a[0] * (n > 1 ? 0.2 : 1) - j * 46 + (n > 1 ? 180 : 0), cx, shut), mix(mid + a[1] * (n > 1 ? 0.2 : 1) - j * 46 + (n > 1 ? 190 : 0), mid, shut), w, h, title, warn ? PINK : BARS[i % 4], fillings(ctx, kind), s * mix(1, 0.1, shut), s * (1 - shut)); }
      });
      // The button nobody had in those days.
      const b = spring(t, 3.7, 9, 0.35), press = Math.sin(span(t, CLICK - 0.1, CLICK + 0.12) * Math.PI), off = move(t, CLICK + 0.15, CLICK + 0.4, ease.in);
      if (b > 0 && off < 1) at(ctx, cx, mid, b * (1 - off) * (tall ? 1.75 : 1.9), () => button(ctx, 0, 0, 340, "Close all", "#ffffff", press));
      const come = move(t, 3.85, 4.6, ease.inOut), leave = move(t, CLICK + 0.3, CLICK + 0.8, ease.in);
      if (come > 0 && leave < 1) cursor(ctx, mix(W + 80, cx + 120, come) + leave * 800, mix(H, mid + 20, come) + leave * 500, 2.9, "#fff", INK);

      // One window.
      const open = spring(t, 5.65, 8, 0.28), close = move(t, 8.1, 8.45, ease.in);
      if (open > 0 && close < 1) {
        const w = tall ? 940 : 1360, h = tall ? 1000 : 680, y = tall ? 760 : 430;
        pane(ctx, cx, y, w, h, "Monday", MINT, (ww, hh) => {
          // Three columns on a wide picture, three rows on a phone.
          [["To do", PINK, ["Call the bank", "New menu"]], ["Files", SKY, ["Report", "Photos"]], ["People", YELLOW, ["Sok, 10:00", "Lina, 14:30"]]].forEach(([name, color, rows], i) => {
            const k = spring(t, 5.95 + i * 0.18, 9, 0.3), cw = tall ? ww - 80 : (ww - 140) / 3, ch = tall ? (hh - 130) / 3 : hh - 80, x = tall ? 0 : (i - 1) * (cw + 30), yy = tall ? (i - 1) * (ch + 26) : 0;
            at(ctx, x, yy, k, () => {
              ctx.fillStyle = color; ctx.fillRect(-cw / 2, -ch / 2, cw, ch); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-cw / 2, -ch / 2, cw, ch);
              label(ctx, name, -cw / 2 + 32, -ch / 2 + 66, 48, INK, { weight: 700 });
              rows.forEach((r, j) => { const ry = tall ? 30 + (j - 0) * 0 : -ch / 2 + 160 + j * 130, rw = tall ? cw / 2 - 48 : cw - 60, rx = tall ? -cw / 2 + 32 + j * (rw + 32) : -cw / 2 + 30; ctx.fillStyle = PAPER; ctx.fillRect(rx, ry - 50, rw, 100); ctx.lineWidth = 5; ctx.strokeRect(rx, ry - 50, rw, 100); label(ctx, r, rx + (i ? 24 : 92), ry + 13, 36, INK, { weight: 550 }); if (!i) { ctx.strokeRect(rx + 24, ry - 22, 44, 44); tick(ctx, rx + 46, ry, 38, INK, span(t, 6.9 + j * 0.35, 7.1 + j * 0.35), 8); } });
            });
          });
        }, open * (1 - close) , open * (1 - close));
      }
      const o = { x: cx, color: INK, accent: "#6b4dff", size: tall ? 108 : 96, weight: 750 };
      words(ctx, t, tall ? "One window.\nAll your work." : "One window. All your work.", { ...o, y: tall ? 1385 : 925, at: 6.5, out: 8.05, size: tall ? 96 : 92 });
      if (t > 8.3) {
        const k = spring(t, 8.4, 9, 0.35), w = tall ? 960 : 1300, h = tall ? 560 : 560, y = tall ? 740 : 420;
        pane(ctx, cx, y, w, h, "hello", PINK, () => label(ctx, "Onepane", 0, tall ? 62 : 84, tall ? 210 : 290, INK, { align: "center", weight: 800, track: -0.06 }), k);
        words(ctx, t, tall ? "The office,\nwithout the mess." : "The office, without the mess.", { ...o, y: tall ? 1180 : 860, size: tall ? 88 : 76, weight: 600, at: 9.2, lead: 1.15 });
        signoff(ctx, env, t, 10.1, INK);
      }
    };
  },
  music: (m) => {
    // A cheerful old computer that gets too much. Then a clean little tune.
    const s = (x) => (x * 126) / 60, tune = [72, 76, 79, 76, 77, 74, 71, 74];
    MESS.forEach((_, i) => { const b = i < 4 ? i : 4 + (i - 4) * 0.5; m.pop(b, 1, 64 + ((i * 7) % 17)); m.click(b, 0.8); if (MESS[i][1] === "warn") { m.pluck(b, 51, 1.2, 0.3); m.pluck(b + 0.12, 50, 1.2, 0.35); } });
    m.every(0, 8, 1, (b, i) => { m.kick(b, 0.9); if (i % 2) m.clap(b, 0.7); });
    m.every(0, 8, 0.25, (b, i) => { m.hat(b, 0.45); m.pluck(b, tune[Math.floor(i / 2) % 8] + (i % 2 ? 12 : 0), 0.5, 0.1); });
    m.every(0, 8, 0.5, (b, i) => m.bass(b, [36, 48, 41, 43][Math.floor(i / 4) % 4], 0.3, 0.8));
    for (let i = 0; i < 9; i++) m.pluck(7.6 + i * 0.13, 51 - i, 0.9, 0.12);
    m.click(s(CLICK), 1.8); m.boom(s(CLICK) + 0.05, 1); m.whoosh(s(5.1), 1);
    m.pop(s(5.65), 1, 79);
    m.pad(s(5.65), [48, 60, 64, 67, 71], 5, 0.9, 1700);
    m.every(12, 17, 1, (b, i) => { m.kick(b, 0.8); m.snap(b + 0.5, 0.7); m.bass(b, [36, 41, 43, 36, 41][i], 0.6, 0.9); });
    m.every(12, 17, 0.5, (b, i) => m.wood(b, tune[i % 8], 0.8));
    [5.95, 6.13, 6.31, 6.95, 7.3].forEach((x, i) => m.pop(s(x), 0.8, 72 + i * 3));
    m.whoosh(s(8.3), 0.8); m.boom(s(8.42), 0.9); m.pop(s(8.42), 1, 76);
    m.pad(s(8.42), [48, 60, 64, 67, 74], 6.5, 1.1, 2000);
    m.roll(s(8.45), [60, 64, 67, 72, 76, 79, 84], "wood", 1, 0.1);
    m.every(19, 24, 1, (b, i) => { m.kick(b, 0.5); m.snap(b + 0.5, 0.5); m.pluck(b, tune[i], 0.6, 0.25); });
    m.bass(s(8.42), 36, 3, 1); m.bass(21, 36, 2.5, 0.8);
  },
};
