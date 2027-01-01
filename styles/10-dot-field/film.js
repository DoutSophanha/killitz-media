// Dot Field: thousands of dots, and every picture is made from the same ones. Sample: Drift, a made-up sleep tracker.
import { clamp, ease, font, mix, move, rand, signoff, span, words } from "../../kit/util.js";

const N = 7600, NIGHT = "#060a18", GOLD = [255, 190, 112], ICE = [176, 205, 255];

/** Places for the dots that together spell a word. */
const spell = (text, size, W, cx, y) => {
  const c = Object.assign(document.createElement("canvas"), { width: W, height: Math.ceil(size * 1.3) }), x = c.getContext("2d", { willReadFrequently: true });
  font(x, size, 700, "Geist", -0.045);
  x.textAlign = "center";
  x.fillText(text, cx, size);
  const d = x.getImageData(0, 0, c.width, c.height).data;
  let area = 0;
  for (let i = 3; i < d.length; i += 4) area += d[i] > 128;
  const step = Math.sqrt(area / (N * 0.97)), out = [];
  for (let v = 0, r = 0; v < c.height; v += step, r++) for (let u = (r % 2) * step * 0.5; u < c.width; u += step) if (d[(Math.floor(v) * c.width + Math.floor(u)) * 4 + 3] > 128) out.push([u, y - size + v]);
  return out;
};

export default {
  seconds: 12,
  bpm: 80,
  rate: 3.9, // Mbit per second. Thousands of dots make large files.
  poster: 7.2,
  grain: 0.01,
  make: (env) => {
    const { W, H, tall, cx } = env, mid = tall ? 800 : 450, R = tall ? 400 : 330;
    const name = spell("Drift", tall ? 400 : 430, W, cx, tall ? 930 : 590);
    const LINES = tall ? 26 : 20;
    // Where dot `i` is in each picture: [x, y, brightness, size].
    const pictures = [
      // Restless: everywhere, always moving.
      (i, t) => [rand(i) * W * 1.1 - W * 0.05 + Math.sin(t * 1.7 + i) * 46 + Math.sin(t * 3.1 + i * 2.3) * 22, rand(i + 0.33) * H + Math.cos(t * 1.9 + i * 1.7) * 46, 0.25 + rand(i + 0.6) * 0.75, 1.2 + rand(i + 0.9) ** 3 * 3.4],
      // A night as waves. High is awake, low is deep sleep.
      (i, t) => {
        const row = i % LINES, k = (Math.floor(i / LINES) + 0.5) / (N / LINES), x = k * W * 1.08 - W * 0.04, d = row / (LINES - 1);
        const calm = Math.max(0, Math.sin(k * Math.PI)) ** 1.4;
        const h = Math.sin(k * 11 + d * 2.2 + t * 0.9) * 74 + Math.sin(k * 23 - d * 3 + t * 1.3) * 30;
        return [x, mid + (d - 0.5) * (tall ? 820 : 430) + h * mix(0.35, 1.25, calm), 0.2 + 0.8 * clamp(0.5 + h / 150), 1.25 + 0.9 * clamp(h / 90)];
      },
      // The moon: a real ball of dots, lit from one side, turning slowly.
      (i, t) => {
        const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996 + t * 0.32, x = Math.cos(a) * r, z = Math.sin(a) * r;
        const crater = Math.sin(Math.cos(i * 2.39996) * r * 6 + 1) * Math.sin(y * 7 + 2) * 0.18, light = clamp(x * 0.78 + y * 0.35 + z * 0.5 + crater);
        const front = z > -0.15 ? 1 : 0.1;
        return [cx + x * R, mid - y * R, (0.05 + light * 1.05) * front, (1.1 + light * 1.7) * mix(0.8, 1.1, (z + 1) / 2)];
      },
      // The name. Dots without a place in it become stars.
      (i, t) => {
        const p = name[(i * 7919) % N];
        return p ? [p[0] + Math.sin(t * 1.4 + p[0] * 0.02) * 1.5, p[1] + Math.sin(t * 1.7 + p[0] * 0.012) * 5, 1, tall ? 1.9 : 2.1] : [rand(i) * W, rand(i + 0.33) * H, 0.25, 1.1];
      },
    ];
    const cuts = [2.25, 5.25, 8.25], LEVELS = 14;
    return (ctx, t) => {
      ctx.fillStyle = NIGHT;
      ctx.fillRect(0, 0, W, H);
      const glow = ctx.createRadialGradient(cx, mid, 0, cx, mid, H * 0.75);
      glow.addColorStop(0, "#17224a");
      glow.addColorStop(1, "rgba(6,10,24,0)");
      ctx.globalAlpha = mix(0.35, 1, move(t, 2, 5));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
      ctx.globalAlpha = 1;

      let n = 0;
      while (n < 3 && t > cuts[n] + 1.6) n++;
      const bins = Array.from({ length: LEVELS * 2 }, () => new Path2D());
      const warm = move(t, 5.25, 6.6, ease.inOut) * (1 - move(t, 8.3, 9.2, ease.inOut));
      for (let i = 0; i < N; i++) {
        let [x, y, b, s] = pictures[n](i, t);
        if (n < 3 && t > cuts[n]) {
          // Every dot leaves at its own moment and takes a curved way.
          const k = ease.inOut(span(t, cuts[n] + rand(i + 5) * 0.55, cuts[n] + 1 + rand(i + 5) * 0.55));
          if (k > 0) {
            const [u, v, c, d] = pictures[n + 1](i, t), bow = Math.sin(k * Math.PI) * (rand(i + 8) - 0.5) * 0.7;
            const dx = u - x, dy = v - y;
            x += dx * k - dy * bow;
            y += dy * k + dx * bow;
            b = mix(b, c, k);
            s = mix(s, d, k);
          }
        }
        // Dots get darker close to the words, so the words are always easy to read.
        if (t < 8.4) b *= clamp(Math.hypot((x - cx) / (tall ? 620 : 760), (y - (tall ? 1290 : 915)) / 150) ** 2 - 0.25) + move(t, 7.9, 8.4);
        b = clamp(b);
        if (b < 0.04) continue;
        const bin = bins[Math.min(LEVELS - 1, Math.floor(clamp(b) * LEVELS)) + (rand(i + 2) < 0.22 + warm * 0.78 ? LEVELS : 0)];
        bin.moveTo(x + s, y);
        bin.arc(x, y, s, 0, 6.3);
      }
      const white = move(t, 8.6, 9.6) * 0.55, appear = mix(0.55, 1, move(t, 0, 0.8));
      bins.forEach((p, i) => {
        const [r, g, b] = (i >= LEVELS ? GOLD : ICE).map((v) => mix(v, 255, white));
        ctx.fillStyle = `rgba(${r},${g},${b},${(((i % LEVELS) + 1) / LEVELS) * appear})`;
        ctx.fill(p);
      });
      // A soft glow: the same picture again, blurred, added as light.
      ctx.globalCompositeOperation = "lighter";
      ctx.filter = "blur(16px)";
      ctx.globalAlpha = 0.5;
      ctx.drawImage(ctx.canvas, 0, 0);
      ctx.filter = "none";
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      const o = { x: cx, y: tall ? 1320 : 945, size: tall ? 104 : 92, color: "#fff", accent: "#ffcf96" };
      words(ctx, t, "Was it a good night?", { ...o, size: 92, at: 0.3, out: 2.3 });
      words(ctx, t, "Now you can *see* it.", { ...o, size: tall ? 96 : 92, at: 3.0, out: 5.2 });
      words(ctx, t, "Every night.", { ...o, at: 6.0, out: 8.0 });
      words(ctx, t, "See your sleep.", { ...o, y: tall ? 1120 : 770, size: tall ? 92 : 78, at: 9.5, weight: 500 });
      signoff(ctx, env, t, 10.3, "#dbe6ff");
    };
  },
  music: (m) => {
    // Slow and wide. Almost no drums, a low pulse like breathing.
    m.pad(0, [45, 57, 60, 64, 71], 3, 0.9, 700);
    m.every(0, 3, 0.25, (b, i) => m.bell(b, [76, 83, 71, 88, 79, 72, 84, 81, 76, 90, 74, 86][i], 0.32, 0.6));
    m.whoosh(3.3, 0.7, 1);
    m.pad(3, [41, 53, 60, 64, 67], 4, 1, 1000);
    m.pad(7, [48, 55, 60, 64, 71], 4, 1, 1200);
    m.every(3, 11, 1, (b, i) => { m.kick(b, 0.42); if (i % 2) m.brush(b, 0.7); });
    m.every(3, 11, 2, (b, i) => m.bass(b, [29, 29, 36, 36][i], 1.6, 0.9));
    m.every(4, 11, 0.5, (b, i) => m.keys(b, [72, 76, 79, 84, 83, 79, 76, 79, 71, 76, 79, 83, 84, 79][i], i % 2 ? 0.4 : 0.7, 1.4));
    m.whoosh(7.3, 0.6, 1);
    m.rise(9.5, 11.3, 0.5);
    m.whoosh(11.4, 0.9, 1);
    m.boom(12, 0.7);
    m.pad(12, [43, 55, 59, 62, 69, 74], 4, 1.1, 1500);
    m.roll(12, [62, 67, 71, 74, 78, 83, 86], "bell", 0.9, 0.14);
    m.bass(12, 31, 3);
    m.keys(14, 86, 0.6, 2);
  },
};
