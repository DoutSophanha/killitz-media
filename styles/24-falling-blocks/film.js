// Falling Blocks: a full calendar behaves like a puzzle game. Sample: Gapp, a made-up calendar that finds free time.
import { box, clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, cursor, label } from "../../kit/ui.js";

const BACK = "#ff4f3f", PAPER = "#fffaf3", INK = "#2b1210", PINK = "#ff9ec4", BLUE = "#4a74ff", SUN = "#ffc63a", MINT = "#3ecf8e", VIOLET = "#9a7bff";
const COLS = 5, ROWS = 8, BEAT = 60 / 132, PRESS = 4.95;
// Day, row, rows high, days wide, color, words. They fall in this order.
const FALL = [[0, 6, 2, 1, BLUE, "Sync"], [1, 7, 1, 2, SUN, "Call"], [3, 6, 2, 1, PINK, "Review"], [4, 7, 1, 1, VIOLET, "1:1"], [1, 5, 2, 1, MINT, "Plan"], [2, 6, 1, 1, BLUE, "Sync"], [4, 5, 2, 1, SUN, "Demo"], [0, 5, 1, 1, PINK, "Call"], [2, 4, 2, 2, VIOLET, "Workshop"], [0, 3, 2, 1, SUN, "Report"], [1, 4, 1, 1, PINK, "1:1"], [4, 3, 2, 1, BLUE, "Sync"], [1, 2, 2, 1, BLUE, "Sync"], [2, 3, 1, 2, MINT, "Sync about the sync"], [0, 2, 1, 1, MINT, "Call"], [4, 2, 1, 1, PINK, "Call"], [2, 1, 2, 1, SUN, "Review"], [3, 2, 1, 1, BLUE, "Sync"], [0, 0, 2, 1, VIOLET, "Budget"], [1, 0, 2, 2, PINK, "Sync?"], [3, 0, 2, 2, BLUE, "Big sync"]];
// What stays, and its new place. Everything else is not needed.
const KEEP = new Map([[1, [0, 7]], [4, [2, 6]], [2, [3, 6]], [8, [0, 5]], [6, [2, 4]], [9, [1, 3]]]);

export default {
  seconds: 12,
  bpm: 132,
  poster: 4.0,
  grain: 0.004,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const cw = tall ? 188 : 250, ch = tall ? 126 : 90, head = tall ? 104 : 84, w = COLS * cw, h = ROWS * ch, left = cx - w / 2, top = tall ? 380 : 190;
    const tile = (ctx, col, row, wide, high, color, text, { alpha = 1, scale = 1, flash = 0 } = {}) => {
      const x = left + col * cw + 6, y = top + row * ch + 6, bw = wide * cw - 12, bh = high * ch - 12;
      at(ctx, x + bw / 2, y + bh / 2, scale, () => {
        box(ctx, -bw / 2, -bh / 2, bw, bh, 20, color);
        box(ctx, -bw / 2, -bh / 2, 13, bh, [20, 0, 0, 20], "rgba(43,18,16,.22)");
        const size = Math.min(tall ? 40 : 42, ((bw - 44) / Math.max(4, text.length)) * 1.85);
        label(ctx, text, -bw / 2 + 30, -bh / 2 + size + 14, size, INK, { weight: 650 });
        if (flash) { ctx.globalAlpha *= flash; box(ctx, -bw / 2, -bh / 2, bw, bh, 20, "#fff"); }
      }, { alpha });
    };
    return (ctx, t) => {
      ctx.fillStyle = BACK;
      ctx.fillRect(0, 0, W, H);
      const full = span(t, 4.2, 4.5), shake = t > 4.2 && t < PRESS ? Math.sin(t * 70) * 7 * (1 - span(t, 4.2, PRESS) * 0.6) : 0, bye = move(t, 8.1, 8.5, ease.in);
      if (bye < 1) {
        ctx.save();
        ctx.translate(shake, -bye * 260);
        ctx.globalAlpha = 1 - bye;
        // The week.
        ctx.save(); ctx.shadowColor = "rgba(90,0,0,.28)"; ctx.shadowBlur = 70; ctx.shadowOffsetY = 30; box(ctx, left - 28, top - head - 14, w + 56, h + head + 42, 50, PAPER); ctx.restore();
        ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((d, i) => { label(ctx, d, left + (i + 0.5) * cw, top - 30, tall ? 46 : 44, INK, { align: "center", weight: 650 }); box(ctx, left + i * cw + 6, top + 6, cw - 12, h - 12, 20, i % 2 ? "#f6ecdf" : "#faf2e7"); });
        ctx.save();
        ctx.beginPath(); ctx.rect(left - 28, top - 2, w + 56, h + 30); ctx.clip();
        FALL.forEach(([c, r, hi, wi, color, text], i) => {
          // Blocks fall faster and faster, and land on the beat.
          const land = 0.12 + (i < 8 ? i * BEAT * 0.5 : 8 * BEAT * 0.5 + (i - 8) * BEAT * 0.37), k = span(t, land - 0.26, land), steps = Math.floor(k * 9) / 9;
          if (i && !k) return;
          let row = mix(-hi - 0.6, r, i ? mix(steps, k, 0.55) : Math.max(k, 0.4)), col = c;
          const bump = Math.exp(-Math.max(0, t - land) * 16) * (t > land ? 0.05 : 0), keep = KEEP.get(i), go = PRESS + 0.1 + (ROWS - r) * 0.05;
          if (!keep) { const f = span(t, go, go + 0.16), off = move(t, go + 0.12, go + 0.42, ease.in); tile(ctx, col, row, wi, hi, color, text, { alpha: 1 - off, scale: (1 + bump) * (1 - off * 0.6), flash: f }); return; }
          const m = move(t, PRESS + 0.75, PRESS + 1.3, ease.inOut), s = spring(t, PRESS + 0.75, 9, 0.25);
          col = mix(c, keep[0], m); row = mix(row, keep[1], t > PRESS + 0.75 ? s : 0);
          tile(ctx, col, row, wi, hi, color, text, { scale: 1 + bump });
        });
        // The free day.
        const f = spring(t, PRESS + 1.45, 7, 0.3);
        if (f > 0) { const y = h * (1 - Math.min(1, f)); ctx.save(); ctx.beginPath(); ctx.roundRect(left + 4 * cw + 6, top + 6 + y, cw - 12, h - 12 - y, 20); ctx.fillStyle = MINT; ctx.fill(); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.22)"; for (let i = -3; i < 12; i++) { ctx.beginPath(); const a = top + i * 130 + ((t * 40) % 130); ctx.moveTo(left + 4 * cw, a + 80); ctx.lineTo(left + 5 * cw, a); ctx.lineTo(left + 5 * cw, a + 50); ctx.lineTo(left + 4 * cw, a + 130); ctx.fill(); } ctx.restore(); at(ctx, left + 4.5 * cw, top + h / 2, f, () => label(ctx, "Free", 0, 22, tall ? 74 : 84, INK, { align: "center", weight: 750 })); }
        ctx.restore();
        ctx.restore();
      }
      // One button.
      const b = spring(t, 4.35, 9, 0.35), press = Math.sin(span(t, PRESS - 0.1, PRESS + 0.14) * Math.PI), off = move(t, PRESS + 0.2, PRESS + 0.5, ease.in), by = top + h * 0.46;
      if (b > 0 && off < 1) at(ctx, cx, by, b * (1 - off) * (1 - press * 0.09), () => { ctx.shadowColor = "rgba(43,18,16,.5)"; ctx.shadowBlur = 80; ctx.shadowOffsetY = 30; box(ctx, -300, -92, 600, 184, 92, INK); ctx.shadowColor = "transparent"; label(ctx, "Find a gap", 0, 32, 92, "#fff", { align: "center", weight: 680 }); });
      const come = move(t, 4.2, 4.85, ease.inOut), leave = move(t, PRESS + 0.25, PRESS + 0.75, ease.in);
      if (come > 0 && leave < 1) cursor(ctx, mix(W + 90, cx + 150, come) + leave * 900, mix(H * 0.9, by + 26, come) + leave * 500, 2.9, INK);

      const o = { x: cx, color: "#fff", accent: SUN, y: tall ? 1532 : 1035, size: tall ? 104 : 84, weight: 680 };
      words(ctx, t, "Your week.", { ...o, at: 0.1, out: 2.0 });
      words(ctx, t, "Full again.", { ...o, at: 3.3, out: 4.75 });
      words(ctx, t, "Friday is *yours.*", { ...o, at: PRESS + 1.6, out: 8.05 });
      if (t > 8.25) {
        // Blocks write the sign: a stack with a hole in it.
        const u = tall ? 128 : 100, y0 = tall ? 430 : 120;
        [[0, 2, 1, BLUE], [1, 2, 2, SUN], [0, 1, 1, PINK], [2, 1, 1, VIOLET], [0, 0, 2, PAPER], [1, 1, 1, MINT]].forEach(([c, r, wi, color], i) => { const a = 8.35 + i * 0.1 + (i === 5 ? 0.25 : 0), k = move(t, a, a + 0.24, ease.in); if (k) { const bump = Math.exp(-Math.max(0, t - a - 0.24) * 12) * (t > a + 0.24 ? 10 : 0); box(ctx, cx + (c - 1.5) * u + 6, mix(-300, y0 + r * u, k) + 6 + bump, wi * u - 12, u - 12, u * 0.2, color); } });
        words(ctx, t, "Gapp", { ...o, y: tall ? 1110 : 690, size: tall ? 340 : 300, weight: 780, track: -0.055, at: 8.65 });
        words(ctx, t, tall ? "Finds the free time\nin your week." : "Finds the free time in your week.", { ...o, y: tall ? 1240 : 820, size: tall ? 80 : 70, weight: 560, at: 9.25, lead: 1.15 });
        signoff(ctx, env, t, 10.1, "#fff");
      }
    };
  },
  music: (m) => {
    // A bouncy game tune. Our own notes, faster until it is full, then suddenly a lot of room.
    const s = (x) => (x * 132) / 60, tune = [69, 72, 76, 72, 74, 77, 81, 77, 76, 72, 69, 72, 71, 74, 68, 71];
    FALL.forEach((_, i) => { const b = s(0.12) + (i < 8 ? i * 0.5 : 4 + (i - 8) * 0.37); m.wood(b, 40 + (i % 5) * 3, 1); m.pop(b, 0.7, 60 + i); });
    m.every(0, 9, 0.5, (b, i) => { m.pluck(b, tune[i % 16], 0.9, 0.14); m.pluck(b + 0.25, tune[i % 16] - 12, 0.5, 0.1); m.bass(b, [33, 45, 38, 45, 33, 45, 40, 44][i % 8], 0.25, 0.8); m.hat(b + 0.25, 0.7); });
    m.every(0, 9, 1, (b, i) => { m.kick(b, 0.85); if (i % 2) m.clap(b, 0.6); });
    for (let i = 0; i < 6; i++) m.pluck(s(4.2) + i * 0.25, i % 2 ? 51 : 52, 1, 0.15);
    m.click(s(PRESS), 1.7); m.boom(s(PRESS) + 0.05, 0.9);
    m.roll(s(PRESS + 0.15), [69, 72, 76, 81, 84, 88, 93], "bell", 0.9, 0.13); m.whoosh(s(PRESS + 0.5), 0.9);
    m.pad(s(PRESS + 0.2), [57, 64, 69, 73], 6, 0.9, 1700);
    [1.0, 1.2].forEach((d) => m.wood(s(PRESS + d), 45, 1)); m.pop(s(PRESS + 1.45), 1, 81);
    m.every(14, 18, 1, (b, i) => { m.kick(b, 0.8); m.snap(b + 0.5, 0.8); m.bass(b, [33, 38, 40, 33][i], 0.7, 0.9); });
    m.every(14, 18, 0.5, (b, i) => m.pluck(b, [69, 73, 76, 81, 78, 76, 73, 76][i % 8], 0.8, 0.22));
    for (let i = 0; i < 6; i++) m.wood(s(8.59 + i * 0.1 + (i === 5 ? 0.25 : 0)), 52 + i * 4, 1);
    m.boom(s(8.65), 0.9); m.pad(s(8.65), [45, 57, 61, 64, 69], 7, 1.1, 2000);
    m.roll(s(9.2), [69, 73, 76, 81, 85], "bell", 0.9, 0.12);
    m.every(20, 25, 1, (b, i) => { m.kick(b, 0.5); m.snap(b + 0.5, 0.5); m.pluck(b, [81, 76, 73, 76, 81][i], 0.6, 0.25); });
    m.bass(s(8.65), 33, 3, 1);
  },
};
