// Big Type: only words, as large as the screen, one hit on every beat. Sample: Killitz Media itself.
import { clamp, ease, fit, font, mark, mix, move, span, words } from "../../kit/util.js";

const INK = "#0b0714", VIOLET = "#7540fa", LIME = "#d6ff3f", PAPER = "#f5f2fd";

/** One word that fills the width. Its letters go from thin to heavy as it lands. */
const giant = (ctx, env, t, at, text, color, { width = 0.9, y = 0.5, max = 0.9 } = {}) => {
  const k = move(t, at, at + 0.32), heavy = Math.round(mix(250, 760, k));
  const size = Math.min(fit(ctx, text, env.W * width, 760), env.H * max);
  ctx.save();
  font(ctx, size, heavy, "Geist", -0.05);
  ctx.textAlign = "center";
  ctx.fillStyle = color;
  ctx.translate(env.W / 2 - size * 0.02, env.H * y + size * 0.35);
  const grow = mix(1.16, 1, k) + (t - at) * 0.025;
  ctx.scale(grow, grow);
  ctx.fillText(text, 0, 0);
  ctx.restore();
};

const LIST = ["Dark studio", "White studio", "Big type", "Swiss grid", "Clear glass", "Paper cut", "Soft clay", "One line", "Close-up", "Dot field"];

export default {
  seconds: 12,
  bpm: 120,
  poster: 5.3,
  make: (env) => (ctx, t) => {
    const { W, H, tall, cx } = env;
    const fill = (c) => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); };
    if (t < 2) {
      // Four words, four beats, four colors.
      const shots = [["You", PAPER, INK], ["need", INK, PAPER], ["an", LIME, INK], ["ad.", VIOLET, "#fff"]];
      const i = Math.min(3, Math.floor(t / 0.5)), [word, back, ink] = shots[i];
      fill(back);
      giant(ctx, env, t, i * 0.5, word, ink, { max: tall ? 0.5 : 1.05 });
    } else if (t < 4) {
      fill(INK);
      words(ctx, t, tall ? "Not a\nteam.\nNot a\nbudget." : "Not a team.\nNot a budget.", { x: tall ? 90 : 130, y: tall ? 620 : 470, size: tall ? 250 : 260, at: 2, gap: 0.16, align: "left", color: PAPER, weight: 680, track: -0.05, lead: 0.98, speed: 0.4 });
    } else if (t < 7) {
      // The ten styles roll past like a drum, and "Ten styles." stays.
      fill(VIOLET);
      const size = tall ? 168 : 172, step = size * 1.06, roll = ease.inOut(span(t, 4, 6.6)) * (LIST.length - 1);
      const mid = tall ? 1060 : H / 2;
      ctx.save();
      ctx.beginPath();
      if (tall) ctx.rect(0, 560, W, 1100); else ctx.rect(W * 0.42, 0, W, H);
      ctx.clip();
      LIST.forEach((name, i) => {
        const far = i - roll, y = mid + far * step;
        if (Math.abs(far) > 4.2) return;
        const near = clamp(1 - Math.abs(far));
        font(ctx, size, Math.round(mix(300, 720, near)), "Geist", -0.05);
        ctx.globalAlpha = mix(0.22, 1, near) * clamp(4.2 - Math.abs(far));
        ctx.fillStyle = near > 0.5 ? LIME : "#fff";
        ctx.fillText(name, tall ? 84 : W * 0.44, y + size * 0.35);
      });
      ctx.restore();
      if (tall) words(ctx, t, "Ten styles.", { x: 84, y: 430, size: 176, at: 4, align: "left", weight: 720, track: -0.05 });
      else words(ctx, t, "Ten\nstyles.", { x: 120, y: 510, size: 190, at: 4, align: "left", weight: 720, track: -0.05, lead: 0.98 });
    } else if (t < 9) {
      // Copy. Paste. Film. Three bars that push each other up.
      const rows = [["Copy.", LIME, INK, 7], ["Paste.", PAPER, INK, 7.5], ["Film.", INK, PAPER, 8]];
      fill(VIOLET);
      const shown = rows.map((r) => move(t, r[3], r[3] + 0.35)), total = Math.max(0.0001, shown.reduce((a, b) => a + b, 0));
      let y = 0;
      rows.forEach(([word, back, ink], i) => {
        const h = (H * shown[i]) / total;
        if (h < 1) return;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y, W, h + 1);
        ctx.clip();
        ctx.fillStyle = back;
        ctx.fillRect(0, y, W, h + 1);
        const size = Math.min(330, h * 0.98);
        font(ctx, size, 740, "Geist", -0.05);
        ctx.fillStyle = ink;
        ctx.fillText(word, tall ? 70 : 110, y + h / 2 + size * 0.35);
        ctx.restore();
        y += h;
      });
    } else {
      fill(PAPER);
      const k = move(t, 9, 9.5), cy = tall ? 800 : 455;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((1 - k) * -1.2);
      mark(ctx, 0, 0, (tall ? 420 : 340) * mix(0.3, 1, k), VIOLET);
      ctx.restore();
      ctx.globalAlpha = move(t, 9.25, 9.6);
      // The name, large, under the logo.
      const name = tall ? 130 : 128;
      words(ctx, t, "Killitz *Media*", { x: cx, y: tall ? 1180 : 780, size: name, at: 9.25, color: INK, accent: VIOLET });
      words(ctx, t, tall ? "Ad prompts for everyone.\nFree and open source." : "Ad prompts for everyone. Free and open source.", { x: cx, y: tall ? 1290 : 870, size: tall ? 56 : 46, at: 9.75, color: "#5a5170", weight: 500, gap: 0.05, lead: 1.3, track: -0.025 });
    }
  },
  music: (m) => {
    const bass = [38, 38, 41, 36];
    m.every(0, 4, 1, (b) => { m.kick(b); m.clap(b + 0.5, 0.5); });
    m.boom(0, 0.8);
    m.every(4, 8, 1, (b, i) => { m.pluck(b, [62, 65, 69, 74][i], 0.9); m.hat(b + 0.5); });
    m.pad(4, [50, 57, 60, 65], 4, 0.9);
    m.rise(6, 8);
    m.every(8, 18, 1, (b, i) => { m.kick(b); if (i % 2) m.clap(b); m.hat(b + 0.5, 1, 0.06); m.bass(b + 0.5, bass[Math.floor(i / 4) % 4], 0.4); });
    m.every(8, 18, 0.5, (b, i) => m.pluck(b, [62, 65, 69, 72, 74, 72, 69, 65][i % 8], 0.55, 0.16));
    m.every(8, 13, 0.5, (b) => m.click(b, 0.6));
    [14, 15, 16].forEach((b) => m.whoosh(b, 0.7));
    m.boom(18);
    m.whoosh(18);
    m.kick(18);
    m.pad(18, [53, 60, 64, 67, 72], 6, 1.2, 1700);
    m.roll(18, [65, 69, 72, 76, 79], "bell", 0.8, 0.25);
    m.bass(18, 41, 4);
  },
};
