// Command Line: one typed command, and letters build everything else. Sample: Ploy, a made-up tool that puts code online.
import { clamp, ease, font, mix, move, rand, signoff, span, words } from "../../kit/util.js";
import { label, tick, typed } from "../../kit/ui.js";

const BACK = "#0a0d0b", TEXT = "#dcefe0", DIM = "#5d6f62", GREEN = "#4df08a", AMBER = "#ffc24b";
const ENTER = 1.95, GLOBE = 5.3, NAME = 8.0;
const STEPS = [["Read", "the project"], ["Build", "the pages"], ["Test", "every button"], ["Send", "to 30 cities"]];
const GLYPHS = "01<>/{}+*=;:#$%&";

/** The places where small letters must go to write a word. */
const spell = (text, size, step) => {
  const c = Object.assign(document.createElement("canvas"), { width: 1700, height: 760 }), x = c.getContext("2d", { willReadFrequently: true });
  font(x, size, 800, "Geist", -0.05);
  x.textAlign = "center";
  x.fillText(text, 850, 480);
  const d = x.getImageData(0, 0, 1700, 760).data, out = [];
  for (let v = 0; v < 760; v += step * 1.25) for (let u = 0; u < 1700; u += step) if (d[(Math.round(v) * 1700 + Math.round(u)) * 4 + 3] > 120) out.push([u - 850, v - 360]);
  return out;
};

export default {
  seconds: 12,
  bpm: 124,
  poster: 9.6,
  grain: 0.01,
  make: (env) => {
    const { W, H, tall, cx, cy } = env;
    const places = spell("Ploy", tall ? 430 : 640, tall ? 13.5 : 15), N = places.length;
    const order = places.map((_, i) => i).sort((a, b) => rand(a + 3) - rand(b + 3));
    const ball = Array.from({ length: N }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / N, a = i * 2.39996, r = Math.sqrt(1 - y * y);
      // Land and sea: some soft patches have bright letters, the rest is dim.
      const land = Math.sin(Math.atan2(Math.sin(a), Math.cos(a)) * 2.1 + y * 4) + Math.cos(y * 7 + Math.cos(a) * 2.4) > 0.35;
      return { x: Math.cos(a) * r, y, z: Math.sin(a) * r, land, g: GLYPHS[Math.floor(rand(i) * GLYPHS.length)], city: rand(i + 77) > 0.975 };
    });
    const mono = (size, weight = 500) => font(ctx0, size, weight, "Geist Mono", 0);
    let ctx0;
    return (ctx, t) => {
      ctx0 = ctx;
      ctx.fillStyle = BACK;
      ctx.fillRect(0, 0, W, H);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.7);
      glow.addColorStop(0, `rgba(40,120,75,${0.2 + 0.16 * span(t, GLOBE, GLOBE + 1)})`);
      glow.addColorStop(1, "rgba(40,120,75,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // The command. Very large first, then it becomes the first line of a page.
      const small = move(t, ENTER, ENTER + 0.5, ease.inOut), left = tall ? 90 : 330, away = move(t, GLOBE - 0.3, GLOBE + 0.15, ease.in);
      if (away < 1) {
        const size = mix(tall ? 196 : 300, tall ? 74 : 72, small), cmd = typed("ploy up", t, 0.15, 6.4), blink = t > 1.3 ? Math.floor(t * 3.2) % 2 === 0 : true;
        mono(size);
        ctx.textAlign = "left";
        const one = ctx.measureText("0").width, full = one * (tall && small < 1 ? 7 : 9), x = mix(cx - full / 2, left, small), y = mix(tall ? 900 : 640, tall ? 470 : 270, small) - away * 200;
        ctx.globalAlpha = 1 - away;
        const lead = tall ? mix(0, 2, small) : 2;
        if (!tall || small > 0.4) { ctx.globalAlpha = (1 - away) * (tall ? span(small, 0.4, 1) : 1); ctx.fillStyle = GREEN; ctx.fillText("$", x, y); }
        ctx.globalAlpha = 1 - away;
        ctx.fillStyle = TEXT;
        ctx.fillText(cmd, x + one * lead, y);
        if (blink && t < ENTER + 0.1) { ctx.fillStyle = GREEN; ctx.fillRect(x + one * (lead + cmd.length) + 6, y - size * 0.76, one * 0.86, size * 0.95); }
        ctx.globalAlpha = 1;
      }
      // Four steps, one on every second beat.
      STEPS.forEach(([a, b], i) => {
        const from = ENTER + 0.45 + i * 0.66, k = move(t, from, from + 0.3), done = move(t, from + 0.1, from + 0.6, ease.soft);
        if (!k || away >= 1) return;
        const y = (tall ? 660 : 420) + i * (tall ? 190 : 138) - away * (200 + i * 60), size = tall ? 60 : 58, end = tall ? 990 : 1590;
        ctx.globalAlpha = k * (1 - away);
        label(ctx, a, left, y, size, TEXT, { family: "Geist Mono", weight: 500 });
        label(ctx, b, left + (tall ? 0 : 290), y + (tall ? 62 : 0), tall ? 44 : 58, DIM, { family: "Geist Mono", weight: 500 });
        // A bar made from little blocks.
        const n = tall ? 14 : 15, w = tall ? 22 : 24, x0 = end - 90 - n * (w + 5);
        for (let j = 0; j < n; j++) { ctx.fillStyle = j / n < done ? (done < 1 ? AMBER : GREEN) : "#1c2620"; ctx.fillRect(x0 + j * (w + 5), y - 38, w, 40); }
        tick(ctx, end - 30, y - 18, 52, GREEN, span(t, from + 0.52, from + 0.75));
        ctx.globalAlpha = 1;
      });

      // The letters fly out, become the world, and then write the name.
      if (t > GLOBE - 0.35) {
        const R = tall ? 400 : 345, gy = tall ? 800 : 450, turn = t * 0.75, ny = tall ? 800 : 500, sizeA = tall ? 27 : 26, sizeB = tall ? 21 : 23;
        const groups = new Map();
        for (let i = 0; i < N; i++) {
          const b = ball[i], d = rand(i + 5) * 0.35, k = move(t, GLOBE - 0.35 + d, GLOBE + 0.55 + d), m = move(t, NAME - 0.25 + d, NAME + 0.6 + d, ease.inOut);
          if (!k) continue;
          const ca = Math.cos(turn), sa = Math.sin(turn), x3 = b.x * ca + b.z * sa, z3 = b.z * ca - b.x * sa, yy = b.y * 0.94 - z3 * 0.26, zz = z3 * 0.96 + b.y * 0.26;
          const px = cx + x3 * R * mix(3.4, 1, k), py = gy + yy * R * mix(3.4, 1, k), q = places[order[i]];
          const depth = clamp((zz + 1) / 2), x = mix(px, cx + q[0], m), y = mix(py, ny + q[1], m);
          const shine = clamp(1 - Math.abs((t - NAME - 0.9) * 1500 - q[0] - 500) / 260);
          const a = mix((b.land ? 0.45 + 0.6 * depth : 0.14 + 0.26 * depth) * (zz < -0.1 ? 0.22 : 1), 1, m) * clamp(k * 2), key = `${Math.round(a * 8)}|${m > 0.5 && shine > 0.5 ? 1 : 0}`;
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push([b.g, x, y]);
        }
        mono(mix(sizeA, sizeB, span(t, NAME, NAME + 0.6)), 800);
        ctx.textAlign = "center";
        for (const [key, list] of groups) { const [a, s] = key.split("|"); ctx.globalAlpha = a / 8; ctx.fillStyle = s === "1" ? "#ffffff" : GREEN; for (const [g, x, y] of list) ctx.fillText(g, x, y); }
        ctx.globalAlpha = 1;
        // Cities wake up one after another.
        ball.forEach((b, i) => {
          const k = span(t, GLOBE + 0.7 + rand(i) * 1.2, GLOBE + 1.5 + rand(i) * 1.2), ca = Math.cos(turn), sa = Math.sin(turn), z3 = b.z * ca - b.x * sa, zz = z3 * 0.96 + b.y * 0.26;
          if (!b.city || !k || zz < 0.1 || t > NAME - 0.1) return;
          const x = cx + (b.x * ca + b.z * sa) * R, y = gy + (b.y * 0.94 - z3 * 0.26) * R;
          ctx.fillStyle = ctx.strokeStyle = AMBER;
          ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
          ctx.globalAlpha = 1 - k; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 8 + k * 70, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
        });
      }
      const o = { x: cx, size: tall ? 96 : 84, color: TEXT, accent: GREEN };
      words(ctx, t, tall ? "One command.\n*Live* *everywhere.*" : "One command. *Live* *everywhere.*", { ...o, y: tall ? 1330 : 950, at: GLOBE + 0.6, out: NAME - 0.45 });
      words(ctx, t, tall ? "Your code,\nonline." : "Your code, online.", { ...o, y: tall ? 1170 : 850, at: NAME + 1, weight: 500, size: tall ? 88 : 72 });
      signoff(ctx, env, t, 10, GREEN);
    };
  },
  music: (m) => {
    // Keys on a keyboard, then a small machine that gets faster.
    for (let i = 0; i < 7; i++) m.click(0.35 + i * 0.322, 1.1);
    m.click(4.03, 1.6); m.boom(4.05, 0.7);
    m.every(4, 16, 1, (b) => m.kick(b, 0.85));
    m.every(4, 16, 0.5, (b, i) => m.hat(b + 0.25, i % 2 ? 0.5 : 0.8));
    m.every(4, 10.5, 0.5, (b, i) => m.pluck(b, [57, 64, 69, 64, 60, 67, 72, 67][i % 8], 0.7, 0.18));
    for (let i = 0; i < 4; i++) { const b = (1.95 + 0.45 + i * 0.66 + 0.55) * (124 / 60); m.bell(b, [76, 79, 81, 88][i], 0.9, 0.7); }
    m.every(4, 16, 0.5, (b, i) => m.bass(b, [33, 33, 36, 31][Math.floor(i / 4) % 4], 0.35, 0.75));
    m.rise(8.6, 11, 1);
    m.whoosh(11, 1); m.boom(11, 0.8);
    m.pad(11, [57, 60, 64, 67, 71], 5, 1, 1700);
    m.every(11, 16, 0.25, (b, i) => m.pluck(b, [69, 72, 76, 79, 81, 79, 76, 72][i % 8], 0.55, 0.16));
    m.whoosh(16.6, 1); m.boom(17, 1); m.clap(17, 0.8);
    m.pad(17, [53, 60, 64, 69, 72], 7, 1.1, 2100);
    m.roll(17, [57, 64, 69, 72, 76, 81], "keys", 1, 0.06);
    m.every(18, 23, 1, (b, i) => { m.kick(b, 0.6); m.snap(b + 0.5, 0.5); m.pluck(b + 0.5, [76, 81, 79, 84, 81][i], 0.5, 0.25); });
    m.bass(17, 29, 3, 0.9); m.bass(20, 33, 3, 0.9);
  },
};
