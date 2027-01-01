// Three Inks: a poster printed with blue, red and yellow ink on rough paper. Sample: Inchling, a made-up children's library.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";

const PAPER = "#f7f0e1", BLUE = "#2449c8", RED = "#ff5a4e", YELLOW = "#ffc928", INK = "#1d2f86";
/** Each ink is a tiny bit out of place, as on a real press. */
const SLIP = { [BLUE]: [0, 0], [RED]: [4, -2], [YELLOW]: [-3, 3] };

/** The child at four ages: how tall, how big the head is, what they wear. `at` is when that age begins. */
const AGES = [
  { n: 4, at: 0, tall: 262, head: 62, shirt: YELLOW, legs: RED, hair: 0 },
  { n: 7, at: 2.0, tall: 364, head: 64, shirt: RED, legs: BLUE, hair: 1 },
  { n: 12, at: 3.8, tall: 486, head: 66, shirt: BLUE, legs: YELLOW, hair: 2 },
  { n: 18, at: 5.5, tall: 610, head: 68, shirt: YELLOW, legs: BLUE, hair: 3 },
];
const BOOK = [30, 42, 26, 36, 48, 28, 38, 24, 44, 32, 40, 27, 46, 34, 29, 43, 31, 25];
const tops = BOOK.reduce((a, h) => [...a, a.at(-1) + h], [0]);

export default {
  seconds: 12,
  bpm: 110,
  poster: 7.1,
  grain: 0.02,
  make: (env) => {
    const { W, H, tall } = env;
    const floor = tall ? 1310 : 905, kidX = tall ? 380 : 1060, pileX = tall ? 735 : 1440, scale = tall ? 1.12 : 1.16;
    const pile = [...BOOK.keys()];
    // Small spots where the ink did not reach the paper, and the soft color of the paper itself.
    const spots = Object.assign(document.createElement("canvas"), { width: W, height: H }), sx = spots.getContext("2d");
    sx.fillStyle = PAPER;
    for (let i = 0; i < 26000; i++) {
      sx.globalAlpha = 0.25 + rand(i) * 0.55;
      const r = 0.6 + rand(i + 0.3) ** 6 * 3.4;
      sx.fillRect(rand(i + 0.1) * W, rand(i + 0.7) * H, r, r);
    }

    return (ctx, t) => {
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "multiply";
      /** Prints a shape in one ink. Where two inks cross, they make a third color. */
      const ink = (color, f, strong = 1) => {
        ctx.save();
        ctx.globalAlpha *= strong;
        ctx.translate(...SLIP[color]);
        ctx.fillStyle = ctx.strokeStyle = color;
        ctx.lineCap = ctx.lineJoin = "round";
        ctx.beginPath();
        f();
        ctx.restore();
      };
      const oval = (x, y, rx, ry, turn = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), turn, 0, 7); ctx.fill(); };
      const slab = (x, y, w, h, r = 4) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); };
      /** A shape filled with dots, for a lighter version of an ink. */
      const dots = (x, y, w, h, gap, r) => { ctx.beginPath(); for (let j = 0; j * gap < h; j++) for (let i = 0; i * gap < w; i++) { const px = x + i * gap + (j % 2) * gap * 0.5, py = y + j * gap; ctx.moveTo(px + r, py); ctx.arc(px, py, r, 0, 7); } ctx.fill(); };

      const leave = move(t, 6.95, 7.75, ease.in);

      // The room: a floor, a window, and the year going by outside.
      ink(YELLOW, () => slab(-20, floor, W + 40, H - floor + 40, 0));
      const wx = tall ? 800 : 1665, wy = tall ? 100 : 130, ww = tall ? 190 : 180, wh = tall ? 200 : 230;
      ctx.save();
      ctx.beginPath();
      ctx.rect(wx - 8, wy - 8, ww + 16, wh + 16);
      ctx.clip();
      ink(BLUE, () => dots(wx, wy, ww + 20, wh + 20, 13, 3.4), 0.75);
      const sun = (t * 0.55) % 1, sunX = wx + ww * mix(-0.25, 1.25, sun), sunY = wy + wh * (0.62 - Math.sin(sun * 3.14) * 0.42);
      ink(t > 3.7 && t < 5.5 ? RED : YELLOW, () => oval(sunX, sunY, 38, 38));
      ink(BLUE, () => { ctx.beginPath(); ctx.moveTo(wx - 20, wy + wh + 20); ctx.lineTo(wx - 20, wy + wh * 0.82); ctx.quadraticCurveTo(wx + ww * 0.4, wy + wh * 0.62, wx + ww + 20, wy + wh * 0.86); ctx.lineTo(wx + ww + 20, wy + wh + 20); ctx.fill(); });
      ctx.restore();
      ink(BLUE, () => { ctx.lineWidth = 11; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke(); ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(wx - 18, wy + wh + 6); ctx.lineTo(wx + ww + 18, wy + wh + 6); ctx.stroke(); });

      // Which age is it, and how far is the jump to it?
      const now = AGES.findLastIndex((a) => t >= a.at), age = AGES[now], before = AGES[Math.max(0, now - 1)];
      const grow = now ? spring(t, age.at, 9, 0.34) : 1;
      const high = mix(before.tall, age.tall, grow);

      // The books. New ones fall on the pile just before the child reaches their height.
      const want = AGES.map((a) => tops.findIndex((h) => h >= a.tall - 14));
      pile.forEach((i) => {
        const group = want.findIndex((n) => i < n);
        if (group < 0) return;
        const first = group ? want[group - 1] : 0, at = group ? AGES[group].at - 0.34 + (i - first) * 0.085 : -1;
        if (t < at) return;
        const fall = ease.in(span(t, at, at + 0.26)), land = t - at - 0.26;
        const squash = land > 0 ? Math.sin(land * 30) * Math.exp(-land * 13) * 4 : 0;
        const y = floor - tops[i] * scale - (1 - fall) * 560 + squash, h = BOOK[i] * scale, w = (196 + rand(i + 4) * 62) * scale, x = pileX + (rand(i + 9) - 0.5) * 34 - w / 2;
        const color = [BLUE, RED, YELLOW, BLUE, YELLOW, RED][i % 6], turn = (1 - fall) * (rand(i) - 0.5) * 0.7;
        ctx.save();
        ctx.translate(x + w / 2, y - h / 2);
        ctx.rotate(turn);
        ink(color, () => slab(-w / 2, -h / 2 + 1, w, h - 2, 5));
        // Stripes and a title on the back of each book.
        const other = color === BLUE ? RED : BLUE;
        ink(other, () => { slab(-w / 2 + 16, -h / 2 + 1, 9, h - 2, 0); slab(w / 2 - 25, -h / 2 + 1, 9, h - 2, 0); if (i % 3 !== 1) slab(-w * 0.2, -h * 0.12, w * (0.26 + rand(i) * 0.16), h * 0.24, 3); }, 0.9);
        ctx.restore();
      });

      /** The child. (x) is where the feet are, `s` makes the whole child bigger. */
      const child = (x, height, a, { step = 0, wave = 0, look = 1, jump = 0, bag = false, point = 0 } = {}) => {
        ctx.save();
        ctx.translate(x, floor - jump);
        ctx.scale(scale, scale);
        const head = a.head, chin = height - head * 2, hip = chin * (0.42 + a.hair * 0.02), wide = 34 + a.hair * 6 + (a.n === 4 ? 8 : 0), swing = Math.sin(step * 6.283) * 26, lift = Math.abs(Math.cos(step * 6.283)) * (step ? 7 : 0);
        ctx.translate(0, -lift);
        // Legs and shoes.
        ink(a.legs, () => { ctx.lineWidth = 27 + a.hair * 2; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * wide * 0.42, -hip); ctx.lineTo(k * (wide * 0.44) + k * swing, -14); ctx.stroke(); } });
        ink(BLUE, () => { for (const k of [-1, 1]) oval(k * wide * 0.44 + k * swing + 9 * look, -9, 24, 11); });
        // The shirt, or a dress at seven.
        const flare = a.n === 7 ? 26 : 5;
        ink(a.shirt, () => { ctx.beginPath(); ctx.moveTo(-wide * 0.72, -chin + 4); ctx.quadraticCurveTo(0, -chin - 12, wide * 0.72, -chin + 4); ctx.lineTo(wide + flare, -hip + 14); ctx.quadraticCurveTo(0, -hip + 26, -wide - flare, -hip + 14); ctx.fill(); });
        if (a.n !== 7) ink(a.shirt === BLUE ? RED : BLUE, () => { for (let i = 0; i < 3; i++) { const y = mix(-chin + 34, -hip - 4, i / 2.6); slab(-wide * 0.86, y, wide * 1.72, 9, 2); } }, 0.9);
        // Arms. The child holds a book, points up, or waves.
        const arm = (from, mid, to) => { ctx.beginPath(); ctx.moveTo(...from); ctx.quadraticCurveTo(...mid, ...to); ctx.stroke(); };
        const sh = -chin + 20, hand = [look * (wide + 16), sh + (chin - hip) * 0.72];
        const up = [look * (wide + 34), sh - 60 - point * 20], other = wave ? [-look * (wide + 46) + Math.sin(t * 15) * 12, sh - 64] : [-look * (wide + 4), -hip + 6];
        ink(a.shirt, () => { ctx.lineWidth = 21; arm([look * wide * 0.6, sh], [look * (wide + 24), mix(sh + 46, sh - 4, point)], [mix(hand[0], up[0], point), mix(hand[1], up[1], point)]); arm([-look * wide * 0.6, sh], [-look * (wide + 26), wave ? sh + 10 : sh + 40], other); });
        ink(RED, () => { oval(mix(hand[0], up[0], point), mix(hand[1], up[1], point), 11, 11); oval(...other, 11, 11); }, 0.45);
        if (bag) ink(RED, () => { slab(-look * wide - 30 * (look > 0 ? 1 : 0) - 8, -chin + 8, 42, (chin - hip) * 0.86, 15); });
        else if (!point && !step) { ink(RED, () => slab(hand[0] - 22, hand[1] - 27, 46, 54, 3)); ink(BLUE, () => slab(hand[0] - 22, hand[1] - 27, 9, 54, 0)); }
        // Head, hair and face.
        ctx.translate(0, -height + head);
        ink(RED, () => oval(0, 0, head * 0.86, head * 0.94), 0.33);
        const hair = () => {
          ctx.beginPath();
          ctx.ellipse(0, -head * 0.12, head * 0.95, head * 0.96, 0, Math.PI, 0);
          ctx.quadraticCurveTo(look * head * 0.5, -head * 0.62, -look * head * 0.1, -head * 0.5);
          ctx.quadraticCurveTo(-look * head * 0.66, -head * 0.42, -look * head * 0.95, head * 0.02);
          ctx.fill();
          if (a.hair === 0) { for (const k of [-1, 1]) oval(k * head * 1.0, -head * 0.42, head * 0.33, head * 0.33); }
          if (a.hair === 1) { for (const k of [-1, 1]) { oval(k * head * 1.02, head * 0.28, head * 0.2, head * 0.62, k * -0.2); } }
          if (a.hair === 2) { oval(-look * head * 1.05, -head * 0.1, head * 0.26, head * 0.72, look * 0.5); }
          if (a.hair === 3) { slab(-head * 0.97, -head * 0.3, head * 0.34, head * 1.1, 16); slab(head * 0.63, -head * 0.3, head * 0.34, head * 1.1, 16); }
        };
        ink(BLUE, hair);
        ink(RED, hair, 0.85);
        const blink = (t * 0.8 + a.n * 0.1) % 1 > 0.95 ? 0.15 : 1;
        ink(BLUE, () => { for (const k of [-1, 1]) oval(look * 11 + k * 19, 7, 5, 6.5 * blink); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(look * 11, 17, 13, 0.35, 2.8); ctx.stroke(); });
        ink(RED, () => { for (const k of [-1, 1]) oval(look * 9 + k * 32, 22, 9, 6); }, 0.6);
        ctx.restore();
      };

      const hop = now ? Math.sin(clamp((t - age.at) / 0.42) * 3.14) * 46 : 0;
      const gone = tall ? -260 : -900;
      if (leave < 1) child(kidX + gone * 1.6 * leave, high, age, { jump: hop, wave: t > 6.2 ? 1 : 0, bag: now === 3, step: leave ? leave * 2.4 : 0, look: leave ? -1 : 1 });
      // A new small child looks up at the pile.
      if (t > 7.7) {
        const walk = span(t, 7.75, 8.75);
        child(mix(tall ? -140 : 560, kidX, ease.soft(walk)), 262, { ...AGES[0], shirt: BLUE, legs: RED, hair: 1, n: 5 }, { step: walk < 1 ? walk * 2.5 : 0, point: move(t, 8.8, 9.2), jump: Math.max(0, Math.sin((t - 9.2) * 7)) * (t > 9.2 && t < 10.55 ? 18 : 0) });
      }

      // A pencil line from the child's head to the books.
      const mark = now === 0 ? move(t, 0.7, 1.1) : move(t, age.at + 0.42, age.at + 0.75);
      const wipe = Math.max(leave * 3, AGES[now + 1] ? move(t, AGES[now + 1].at - 0.3, AGES[now + 1].at - 0.1) : 0);
      if (mark > 0 && wipe < 1) ink(BLUE, () => {
        ctx.setLineDash([16, 12]);
        ctx.lineWidth = 5;
        const y = floor - age.tall * scale - 4, a = kidX + 40, b = pileX + 130 * scale;
        ctx.beginPath();
        ctx.moveTo(a, y);
        ctx.lineTo(mix(a, b, mark), y);
        ctx.stroke();
      }, 1 - clamp(wipe));

      // The big number is part of the print.
      AGES.forEach((a, i) => {
        const out = AGES[i + 1]?.at ?? 7.5, k = i ? move(t, a.at, a.at + 0.4) : move(t, 0.15, 0.6), o = move(t, out - 0.14, out, ease.in);
        if (!k || o >= 1) return;
        const size = tall ? 470 : 560, y = tall ? 590 : 770, x = tall ? 90 : 105;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y - size * 0.8, tall ? 740 : 880, size * 0.84);
        ctx.clip();
        ctx.font = `700 ${size}px Geist`;
        ctx.letterSpacing = `${-size * 0.06}px`;
        const shift = (1 - k) * size * 0.9 - o * size * 0.9;
        ink(RED, () => ctx.fillText(a.n, x + 10, y + shift));
        ink(YELLOW, () => ctx.fillText(a.n, x - 4, y + shift + 8), 0.9);
        ctx.restore();
      });
      ctx.globalCompositeOperation = "source-over";
      const left = { x: tall ? 96 : 120, align: "left", color: INK };
      words(ctx, t, "Age", { ...left, y: tall ? 215 : 300, size: tall ? 84 : 92, at: 0.15, out: 7.35 });
      words(ctx, t, "Inchling", { ...left, y: tall ? 490 : 400, size: tall ? 212 : 226, at: 8.15, track: -0.055 });
      words(ctx, t, "Grow a book taller.", { ...left, y: tall ? 590 : 510, size: tall ? 74 : 76, at: 8.7, color: "#d83a33" });
      ctx.globalAlpha = 0.9;
      ctx.drawImage(spots, 0, 0);
      ctx.globalAlpha = 1;
      signoff(ctx, env, t, 9.7, INK);
    };
  },
  music: (m) => {
    // A toy piano, a walking bass and finger snaps. Each birthday goes one step higher.
    const steps = [0, 2, 4, 5], sec = (s) => (s * 110) / 60, tune = [72, 76, 79, 76, 81, 79, 76, 74];
    m.every(0, 13, 0.5, (b, i) => { const a = b < sec(2) ? 0 : b < sec(3.8) ? 1 : b < sec(5.5) ? 2 : 3; if (i % 8 !== 5) m.pluck(b, tune[i % 8] + steps[a] - 12, i % 2 ? 0.45 : 0.85, 0.24); });
    m.every(0, 13, 1, (b, i) => { const a = b < sec(2) ? 0 : b < sec(3.8) ? 1 : b < sec(5.5) ? 2 : 3; m.bass(b, [48, 43, 45, 43][i % 4] + steps[a] - 12, 0.5, 0.8); if (i % 2) m.snap(b, 0.7); });
    m.every(0.5, 13, 1, (b) => m.hat(b, 0.4));
    // Books landing, one after another.
    [[2, 3], [3.8, 4], [5.5, 4]].forEach(([s, n], a) => {
      for (let i = 0; i < n; i++) m.wood(sec(s - 0.08 + i * 0.085), 46 + i * 2 + a * 2, 1);
      m.pop(sec(s + 0.05), 1, 74 + a * 3);
      m.roll(sec(s + 0.1), [72, 76, 79, 84].map((x) => x + steps[a + 1]), "bell", 0.5, 0.1);
    });
    // A quiet room, then small feet.
    m.pad(sec(7.05), [53, 57, 60, 64], 2, 0.7, 900);
    m.every(sec(7.8), sec(8.75), 0.36, (b, i) => m.wood(b, i % 2 ? 72 : 76, 0.5));
    m.boom(sec(8.15), 0.4);
    m.roll(sec(8.15), [48, 60, 64, 67, 72, 76], "keys", 1, 0.07);
    m.pad(sec(8.15), [48, 55, 60, 64, 67], 6.4, 0.9, 1300);
    m.bass(sec(8.15), 36, 3);
    m.every(sec(9.2), sec(10.5), 0.82, (b, i) => m.pop(b, 0.6, 79 + i * 2));
    [[15.6, 72], [16.1, 76], [16.6, 79], [17.6, 84], [18.6, 83], [19.6, 84]].forEach(([b, n]) => m.pluck(b, n, 0.8, 0.6));
    m.every(17, 21, 1, (b, i) => i % 2 || m.snap(b, 0.5));
  },
};
