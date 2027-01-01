// Paper Cut: a small world of cut paper with real shadows. Sample: Fern, a made-up tea.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";

const SKY = "#f7e6c8", CREAM = "#fff8ea", SUN = "#f2793a", INK = "#1f3a2d";
const HILLS = ["#bfd3a4", "#8fb58a", "#5d9473", "#35735c", "#1f5345"];
const FRAMES = ["#173f35", "#245c4b", "#3a7a61", "#6ba07c", "#a9c798"];

/** Paper is never perfectly flat in color. This draws its fibers once and lays them over everything. */
const fibers = (W, H) => {
  const c = Object.assign(document.createElement("canvas"), { width: W, height: H }), x = c.getContext("2d");
  const d = x.createImageData(W, H);
  for (let i = 0; i < W * H; i++) {
    const v = 128 + (rand(i * 0.37) - 0.5) * 46;
    d.data.set([v, v, v, 255], i * 4);
  }
  x.putImageData(d, 0, 0);
  x.lineWidth = 1.1;
  for (let i = 0; i < 2600; i++) {
    const px = rand(i) * W, py = rand(i + 0.5) * H, a = rand(i + 0.2) * 6.3, l = 8 + rand(i + 0.7) * 26;
    x.strokeStyle = rand(i + 0.9) > 0.5 ? "rgba(255,255,255,.2)" : "rgba(0,0,0,.14)";
    x.beginPath();
    x.moveTo(px, py);
    x.quadraticCurveTo(px + Math.cos(a) * l * 0.5 + 3, py + Math.sin(a) * l * 0.5, px + Math.cos(a) * l, py + Math.sin(a) * l);
    x.stroke();
  }
  return c;
};
/** Cuts one piece of paper: a soft shadow far away, a hard one close, and a light edge. */
const cut = (ctx, path, color, high = 1, rule = "nonzero") => {
  ctx.save();
  ctx.fillStyle = color;
  ctx.shadowColor = "rgba(20,35,25,.34)";
  ctx.shadowBlur = 34 * high;
  ctx.shadowOffsetX = 5 * high;
  ctx.shadowOffsetY = 20 * high;
  ctx.fill(path, rule);
  ctx.shadowColor = "rgba(20,35,25,.3)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 1;
  ctx.shadowOffsetY = 4;
  ctx.fill(path, rule);
  ctx.restore();
  ctx.save();
  ctx.clip(path, rule);
  ctx.strokeStyle = "rgba(255,255,255,.3)";
  ctx.lineWidth = 3;
  ctx.stroke(path);
  ctx.restore();
};
const hill = (W, H, top, n) => {
  const p = new Path2D(), wave = (x) => top + Math.sin(x * 0.0021 + n * 2.1) * 74 + Math.sin(x * 0.0052 + n * 4.7) * 30;
  p.moveTo(-160, H + 400);
  for (let x = -160; x <= W + 160; x += 16) p.lineTo(x, wave(x));
  p.lineTo(W + 160, H + 400);
  p.closePath();
  return p;
};
/** A sheet with a soft round hole in it. */
const hole = (W, H, cx, cy, rx, ry, n) => {
  const p = new Path2D();
  p.rect(-300, -300, W + 600, H + 600);
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * Math.PI * 2, r = 1 + Math.sin(a * 4 + n * 1.9) * 0.022 + Math.sin(a * 7 + n * 3.1) * 0.016;
    // Between an oval and a box with round corners, so it never looks like an eye.
    const bend = (v) => Math.sign(v) * Math.abs(v) ** 0.62;
    p[i ? "lineTo" : "moveTo"](cx + bend(Math.cos(a)) * rx * r, cy + bend(Math.sin(a)) * ry * r);
  }
  p.closePath();
  return p;
};
const leaf = (size) => {
  const p = new Path2D();
  p.moveTo(0, -size);
  p.quadraticCurveTo(size * 0.72, -size * 0.15, 0, size);
  p.quadraticCurveTo(-size * 0.72, -size * 0.15, 0, -size);
  return p;
};
const circle = (r) => {
  const p = new Path2D();
  p.arc(0, 0, Math.max(0.01, r), 0, 7);
  return p;
};
const put = (ctx, x, y, turn, f, size = 1) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  ctx.scale(size, size);
  f();
  ctx.restore();
};

export default {
  seconds: 12,
  bpm: 100,
  poster: 4.2,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env, paper = fibers(W, H), side = Math.max(W, H);
    const midY = tall ? 900 : 540;
    return (ctx, t) => {
      ctx.fillStyle = SKY;
      ctx.fillRect(0, 0, W, H);
      const push = 1 + t * 0.008;
      ctx.save();
      ctx.translate(cx, midY);
      ctx.scale(push, push);
      ctx.translate(-cx, -midY);

      // The sun is five circles of paper. It rises slowly behind the hills.
      const rise = ease.soft(span(t, 0.9, 4.2)), fall = move(t, 7.1, 7.9, ease.inOut);
      const sunX = tall ? cx : cx + 330, sunY = mix(H * 0.98, tall ? 690 : 370, rise) + fall * H;
      ["#fbd9a6", "#f9c27c", "#f6a75a", "#f4904a", SUN].forEach((c, i) => {
        const r = (tall ? 330 : 290) * (1 - i * 0.17) * (1 + Math.sin(t * 1.6 + i) * 0.012);
        put(ctx, sunX, sunY, t * 0.04 * (i % 2 ? 1 : -1), () => cut(ctx, circle(r), c, 0.35));
      });

      // Five hills come up one after another, and go down again when the cup arrives.
      const base = tall ? 1000 : 560, gap = tall ? 120 : 86;
      HILLS.forEach((c, i) => {
        const up = spring(t, 0.15 + i * 0.13, 6.5, 0.22), down = move(t, 7.0 + (4 - i) * 0.07, 7.8 + (4 - i) * 0.07, ease.inOut);
        const y = mix(H + 320, base + i * gap, up) + down * (H - base + 400);
        ctx.save();
        ctx.translate(Math.sin(t * 0.25 + i) * (4 + i * 4), 0);
        cut(ctx, hill(W, H, y, i), c, 0.6 + i * 0.14);
        // Rows of tea bushes on the front hills.
        if (i === 2 || (i === 1 && !tall)) for (let k = 0; k < 16; k++) {
          const px = ((k + 0.5 + (i % 2) * 0.5) * side) / 15, wave = y + Math.sin(px * 0.0021 + i * 2.1) * 74 + Math.sin(px * 0.0052 + i * 4.7) * 30;
          put(ctx, px, wave + 46, 0, () => cut(ctx, circle(15 + i * 3), HILLS[i - 1], 0.2), spring(t, 0.9 + k * 0.03 + i * 0.1, 10, 0.4));
        }
        ctx.restore();
      });

      // Leaves drift down in front.
      if (t > 4.5 && t < 9.2) for (let i = 0; i < 15; i++) {
        const go = (t - 4.55 - rand(i) * 1.5) / 2.9;
        if (go <= 0 || go >= 1) continue;
        // All leaves end in the cup.
        const aim = ease.inOut(clamp((go - 0.45) / 0.55)), sx = rand(i + 20) * W;
        const x = mix(sx + Math.sin(go * 9 + i) * 90, cx + (rand(i + 4) - 0.5) * 220, aim), y = mix(-100, tall ? 950 : 560, go ** 1.15);
        put(ctx, x, y, Math.sin(go * 8 + i * 2) * 1.1 + i, () => {
          cut(ctx, leaf(tall ? 54 : 46), i % 3 ? "#3a7a61" : "#8fb58a", 0.7);
          ctx.fillStyle = "rgba(255,255,255,.35)";
          ctx.fillRect(-1.5, -34, 3, 68);
        }, 1 - clamp((go - 0.9) * 10));
      }

      // The cup, also cut from paper.
      const cup = spring(t, 7.5, 7, 0.28);
      if (cup > 0) put(ctx, cx, mix(H + 400, tall ? 800 : 430, cup), 0, () => {
        const s = tall ? 1.18 : 0.94;
        ctx.scale(s, s);
        for (let i = 0; i < 3; i++) {
          const k = move(t, 8.3 + i * 0.16, 9.5 + i * 0.16), p = new Path2D(), x = (i - 1) * 86, sway = Math.sin(t * 2 + i) * 12;
          if (!k) continue;
          const y = -185, h = 190 * k;
          p.moveTo(x - 11, y);
          p.bezierCurveTo(x - 52 + sway, y - h * 0.35, x + 34 + sway, y - h * 0.65, x, y - h);
          p.bezierCurveTo(x + 62 + sway, y - h * 0.62, x - 20 + sway, y - h * 0.32, x + 11, y);
          cut(ctx, p, CREAM, 0.35);
        }
        const plate = new Path2D();
        plate.ellipse(0, 156, 320, 46, 0, 0, 7);
        cut(ctx, plate, "#f4904a", 0.8);
        const handle = new Path2D();
        handle.ellipse(214, -26, 92, 84, 0, 0, 7);
        handle.ellipse(214, -26, 50, 44, 0, 0, 7);
        cut(ctx, handle, "#f0e4cc", 0.5, "evenodd");
        const body = new Path2D();
        body.moveTo(-230, -140);
        body.lineTo(230, -140);
        body.bezierCurveTo(226, 60, 150, 150, 70, 152);
        body.lineTo(-70, 152);
        body.bezierCurveTo(-150, 150, -226, 60, -230, -140);
        cut(ctx, body, CREAM, 0.8);
        const rim = new Path2D();
        rim.ellipse(0, -140, 230, 44, 0, 0, 7);
        cut(ctx, rim, "#f0e4cc", 0.25);
        const tea = new Path2D();
        tea.ellipse(0, -134, 200, 32, 0, 0, 7);
        cut(ctx, tea, "#c9762f", 0.1);
        put(ctx, 0, 20, 0.35, () => cut(ctx, leaf(58), "#3a7a61", 0.25), spring(t, 8.3, 10, 0.4));
      });

      // You look through five sheets with a hole in them. They open like curtains.
      FRAMES.slice().reverse().forEach((c, i) => {
        const open = ease.out(span(t, 0.05 + i * 0.07, 1.5 + i * 0.07)), far = 1 + i * 0.13;
        const from = 0.3 + i * 0.05;
        const rx = (tall ? 470 : 850) * far * mix(from, 1, open), ry = (tall ? 800 : 462) * far * mix(from, 1, open);
        cut(ctx, hole(W, H, cx, midY, rx, ry, i + t * 0.05), c, 0.9, "evenodd");
      });
      ctx.restore();

      const o = { x: cx, size: 104, y: tall ? 1370 : 900, color: CREAM, family: "Fraunces", track: -0.02, lead: 1.1 };
      words(ctx, t, "Grown slowly.", { ...o, at: 1.5, out: 4.1 });
      words(ctx, t, "Picked by hand.", { ...o, at: 4.6, out: 6.9 });
      const end = { ...o, color: INK };
      words(ctx, t, "Fern", { ...end, y: tall ? 1240 : 800, size: tall ? 250 : 210, at: 8.1 });
      words(ctx, t, "Tea from one hill.", { ...end, y: tall ? 1340 : 888, size: tall ? 72 : 60, at: 8.7 });

      ctx.globalCompositeOperation = "soft-light";
      ctx.globalAlpha = 0.62;
      ctx.drawImage(paper, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      signoff(ctx, env, t, 9.6, INK);
    };
  },
  music: (m) => {
    // Small and wooden, like a music box on a kitchen table.
    const tune = [67, 71, 74, 79, 76, 74, 71, 69, 67, 71, 74, 78, 76, 74, 71, 74];
    for (let i = 0; i < 5; i++) m.paper(0.2 + i * 0.22, 1);
    m.pad(0, [43, 55, 59, 62], 4, 0.7, 900);
    m.every(1, 12, 0.5, (b, i) => m.wood(b, tune[i % 16], i % 2 ? 0.55 : 0.9));
    m.every(4, 12, 4, (b, i) => m.pad(b, [[40, 55, 59, 64], [36, 55, 60, 64]][i], 4, 0.7, 900));
    m.every(2, 12, 1, (b, i) => (i % 2 ? m.snap(b, 0.4) : m.bass(b, [43, 40, 36][Math.floor(b / 4)], 0.9, 0.9)));
    m.every(4, 12, 0.5, (b) => m.brush(b, 0.5));
    m.every(7.6, 11.6, 0.5, (b) => m.paper(b, 0.35, 0.14));
    m.paper(12, 1.4, 0.5);
    m.boom(12.6, 0.45);
    m.roll(13, [55, 62, 67, 71, 74, 79, 83], "wood", 1, 0.18);
    m.pad(13, [43, 55, 59, 62, 69], 7, 0.9, 1200);
    m.every(13, 18, 1, (b, i) => m.wood(b, [67, 74, 71, 79, 74][i], 0.7));
    m.bass(13, 43, 4);
    m.roll(18, [67, 71, 74, 79], "keys", 0.9, 0.16);
  },
};
