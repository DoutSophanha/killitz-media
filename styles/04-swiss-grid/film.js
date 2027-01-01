// Swiss Grid: flat color, a strict grid, and one shape that means everything. Sample: Linje, a made-up night train.
import { clamp, dot, ease, font, mix, move, signoff, span, words } from "../../kit/util.js";

const RED = "#e8311f", INK = "#121212", PAPER = "#f3f0e8";

/** One digit of the clock. It rolls up through the numbers, the way old station clocks do. */
const digit = (ctx, value, x, y, size, cell, color) => {
  const low = Math.floor(value), part = ease.inOut(value - low), h = size * 0.98;
  ctx.fillStyle = color;
  for (const [n, d] of [[low, 0], [low + 1, 1]]) ctx.fillText(String(n % 10), x + cell / 2, y + (d - part) * h);
};

export default {
  seconds: 12,
  bpm: 120,
  poster: 1.9,
  grain: 0.008,
  make: (env) => (ctx, t) => {
    const { W, H, tall } = env;
    const M = tall ? 84 : 96, left = M;
    // The background changes in one clean wipe: night, then morning.
    const day = move(t, 6, 6.5, ease.inOut), out = move(t, 9, 9.45, ease.inOut);
    ctx.fillStyle = INK;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, H * (1 - day), W, H);

    // One circle. First it is the moon, then the sun.
    const sky = tall ? 790 : 430, R = tall ? 290 : 330, ground = tall ? 1190 : 640;
    const arrive = move(t, 0, 0.9), ride = ease.inOut(span(t, 3, 6.4));
    const px = tall ? W - M - R + 40 : W - M - R;
    const moonY = mix(-R * 1.2, sky, arrive) + ride * H * 0.95;
    if (t < 6.5) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, ground);
      ctx.clip();
      dot(ctx, px, moonY, R, PAPER);
      // The shadow that makes it a moon.
      dot(ctx, px - R * (mix(1.2, 0.42, move(t, 0.5, 1.5)) + t * 0.045), moonY - R * 0.1, R * 0.94, INK);
      ctx.restore();
    }
    if (t >= 5.9) {
      const up = move(t, 6, 7.2), grow = ease.inOut(span(t, 9, 9.5));
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, grow > 0 || !tall ? H : ground);
      ctx.clip();
      dot(ctx, mix(px, W / 2, grow), mix(H + R, sky, up) - Math.max(0, t - 6.6) * 20, R * mix(1, 4.6, grow), RED);
      ctx.restore();
    }

    // The train: one long bar that crosses the whole picture at night.
    const go = span(t, 3, 6.3);
    if (go > 0 && go < 1) {
      const h = tall ? 190 : 160, y = ground - h - 16, len = W * 2.6, x = mix(W + 100, -len - 200, ease.inOut(go) * 0.55 + go * 0.45);
      ctx.fillStyle = RED;
      ctx.beginPath();
      ctx.roundRect(x, y, len, h, [h * 0.62, 0, 0, h * 0.62]);
      ctx.fill();
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = i % 7 === 3 ? INK : PAPER;
        ctx.fillRect(x + h * 0.9 + i * (len / 25), y + h * 0.27, len / 36, h * 0.3);
      }
      ctx.fillStyle = PAPER;
      ctx.fillRect(x + h * 0.5, y + h * 0.76, len, 6);
    }
    if (t > 2.6 && t < 6.6) {
      const line = move(t, 2.6, 3.3), gone = move(t, 6.1, 6.5, ease.inOut);
      ctx.fillStyle = "#5a5a5a";
      ctx.fillRect(W * gone, ground - 6, W * (line - gone), 6);
    }

    // The clock. 20:10 to 07:45, and it is always in the same place.
    if (t < 9.3) {
      const size = tall ? 322 : 400, y = tall ? 1490 : H - M, color = day > 0.55 ? INK : PAPER;
      const minutes = mix(20 * 60 + 10, 31 * 60 + 45, ease.inOut(span(t, 3, 6.5)));
      const hh = minutes / 60, flat = (v) => Math.floor(v) + clamp((v % 1) * 8 - 7);
      const hours = flat(hh) % 24, tens = Math.floor(hours / 10) + (hours % 10 > 9 ? hours % 1 : 0) + (hours >= 23 ? hours - 23 : 0);
      font(ctx, size, 700, "Geist", -0.05);
      const w = ctx.measureText("0").width, c = ctx.measureText(":").width * 1.15;
      ctx.textAlign = "center";
      const enter = move(t, 0.25, 0.9), lift = (1 - enter) * size + out * size * 1.4;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, y - size * 0.77, W, size * 0.82);
      ctx.clip();
      const m = Math.round(minutes) % 60;
      digit(ctx, hours >= 23 ? 2 - (hours - 23) * 2 : tens, left - size * 0.02, y + lift, size, w, color);
      digit(ctx, hours % 10 === 0 ? 0 : hours % 10, left + w, y + lift, size, w, color);
      ctx.fillText(":", left + w * 2 + c / 2, y + lift - size * 0.05);
      digit(ctx, Math.floor(m / 10), left + w * 2 + c, y + lift, size, w, color);
      digit(ctx, m % 10, left + w * 3 + c, y + lift, size, w, color);
      ctx.restore();
    }

    const size = tall ? 104 : 92, o = { x: left, y: tall ? 330 : M + 76, size, align: "left", track: -0.045, lead: 1.02 };
    words(ctx, t, "Fall asleep\nin Berlin.", { ...o, at: 0.5, out: 2.85, color: PAPER });
    words(ctx, t, "We drive.", { ...o, at: 3.25, out: 5.8, color: PAPER });
    words(ctx, t, "Wake up\nin Vienna.", { ...o, at: 6.5, out: 8.8, color: INK });

    if (t > 9.3) {
      words(ctx, t, "Linje", { x: left - 8, y: tall ? 900 : 620, size: tall ? 400 : 480, at: 9.35, color: PAPER, align: "left", weight: 700, track: -0.055 });
      const bar = move(t, 9.6, 10.3);
      ctx.fillStyle = PAPER;
      ctx.fillRect(left, tall ? 975 : 700, (W - M * 2) * bar, 12);
      words(ctx, t, "The night train.", { x: left, y: tall ? 1100 : 810, size: tall ? 92 : 72, at: 9.85, color: PAPER, align: "left", track: -0.04 });
      signoff(ctx, env, t, 10.3, PAPER);
    }
  },
  music: (m) => {
    // A steady train rhythm: ta-dum, ta-dum.
    m.boom(0, 0.7);
    m.every(0, 6, 1, (b) => m.click(b, 0.5));
    [[0, 45], [2, 52], [4, 50]].forEach(([b, n]) => m.bass(b, n - 12, 1.6));
    m.every(0, 6, 2, (b, i) => m.keys(b, [69, 76, 74][i], 0.9));
    m.whoosh(6, 1, 0.8);
    m.every(6, 12, 1, (b) => { m.kick(b); m.wood(b + 0.5, 45, 0.5); m.wood(b + 0.75, 45, 0.8); m.hat(b + 0.5, 0.8); });
    m.every(6, 12, 0.5, (b, i) => m.pluck(b, [57, 64, 69, 64, 60, 67, 72, 67, 62, 69, 74, 69][i], 0.7, 0.2));
    m.every(6, 12, 2, (b, i) => m.bass(b, [33, 36, 38][i], 1.5));
    m.rise(10, 12, 0.7);
    m.boom(12, 0.8);
    m.pad(12, [57, 61, 64, 71], 6, 1, 1500);
    m.every(12, 18, 1, (b, i) => { m.kick(b, 0.8); if (i % 2) m.snap(b); m.bass(b, 33, 0.6); });
    m.every(12, 18, 1, (b, i) => m.keys(b, [69, 73, 76, 81, 76, 73][i], 0.9));
    m.boom(18.6);
    m.pad(18.6, [57, 61, 64, 69, 73], 5.4, 1.1, 1700);
    m.roll(18.7, [57, 64, 69, 73, 76, 81], "keys", 1, 0.12);
  },
};
