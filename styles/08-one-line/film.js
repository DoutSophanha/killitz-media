// One Line: a single line that never lifts draws the whole story. Sample: Pedal, made-up coffee by bike.
import { clamp, ease, mix, move, signoff, span, words } from "../../kit/util.js";

const PAPER = "#faf6ee", INK = "#17202b", RED = "#ff5436";

/** Collects one long line from curves and arcs, as many small points that know how far along they are. */
const pen = () => {
  const pts = [[0, 0]];
  let [x, y] = pts[0];
  const to = (a, b) => { pts.push([a, b]); x = a; y = b; };
  const p = {
    pts,
    start: (a, b) => { pts[0] = [a, b]; x = a; y = b; return p; },
    line: (a, b) => { const [sx, sy] = [x, y], n = Math.max(2, Math.hypot(a - x, b - y) / 6); for (let i = 1; i <= n; i++) to(mix(sx, a, i / n), mix(sy, b, i / n)); to(a, b); return p; },
    curve: (ax, ay, bx, by, cx, cy) => {
      const [sx, sy] = [x, y];
      for (let i = 1; i <= 60; i++) { const k = i / 60, j = 1 - k; to(j ** 3 * sx + 3 * j * j * k * ax + 3 * j * k * k * bx + k ** 3 * cx, j ** 3 * sy + 3 * j * j * k * ay + 3 * j * k * k * by + k ** 3 * cy); }
      return p;
    },
    /** Along a part of a curve, also backwards. */
    along: (c, a, b) => { for (let i = 0; i <= 40; i++) { const k = mix(a, b, i / 40), j = 1 - k, at = (n) => j ** 3 * c[n] + 3 * j * j * k * c[n + 2] + 3 * j * k * k * c[n + 4] + k ** 3 * c[n + 6]; to(at(0), at(1)); } return p; },
    /** Around a circle, from one angle to another. Angles are in turns, 0 is right and 0.25 is down. */
    arc: (cx, cy, r, a, b, ry = r) => { const n = Math.max(12, Math.abs(b - a) * 90); for (let i = 1; i <= n; i++) { const k = mix(a, b, i / n) * Math.PI * 2; to(cx + Math.cos(k) * r, cy + Math.sin(k) * ry); } return p; },
    get here() { return pts.length - 1; },
  };
  return p;
};

// The road is at y = 0. Up is negative.
const draw = () => {
  const p = pen(), stop = {};
  p.start(-1500, 0).line(-330, 0);
  // A cup on the table. Its steam becomes the way out.
  p.curve(-290, 0, -250, 0, -210, 0).line(-130, 0).curve(-205, -20, -235, -120, -235, -250).line(235, -250);
  const side = [235, -250, 235, -120, 205, -20, 130, 0];
  p.curve(345, -262, 345, -88, 222, -112).along(side, 0.47, 0).along(side, 0, 1).line(-130, 0).line(330, 0);
  stop.cup = p.here;
  p.line(900, 0);
  // The bike. Back wheel, then the frame, then the front wheel.
  const r = 150, back = 1240, front = 1660, hub = -r;
  p.line(back, 0).arc(back, hub, r, 0.25, 2);
  p.line(back, hub).line(back + 105, hub - 190).line(back + 62, hub - 190).line(back + 148, hub - 190).line(back + 105, hub - 190);
  p.line(back + 172, hub).line(back, hub).line(back + 118, hub - 150).line(back + 330, hub - 150).line(back + 172, hub).line(back + 330, hub - 150);
  p.line(back + 312, hub - 226).curve(back + 350, hub - 250, back + 408, hub - 240, back + 392, hub - 196).curve(back + 408, hub - 240, back + 350, hub - 250, back + 312, hub - 226);
  p.line(back + 330, hub - 150).line(front, hub);
  const fork = Math.atan2(-150, back + 330 - front) / Math.PI / 2;
  p.line(front + Math.cos(fork * 2 * Math.PI) * r, hub + Math.sin(fork * 2 * Math.PI) * r).arc(front, hub, r, fork, 2.25 - 1);
  stop.bike = p.here;
  p.line(2360, 0);
  // A hill, because coffee by bike is work.
  p.curve(2560, 0, 2640, -330, 2860, -330).curve(3080, -330, 3160, 0, 3360, 0);
  stop.hill = p.here;
  p.line(3620, 0);
  // The house, with a door and a heart of steam from the chimney.
  p.line(3620, -330).line(3560, -330).line(3900, -610).line(4010, -520).line(4010, -610);
  p.curve(4010, -700, 3880, -760, 3930, -840).curve(3970, -900, 4040, -860, 4040, -800).curve(4040, -860, 4110, -900, 4150, -840).curve(4200, -760, 4090, -700, 4080, -610);
  p.line(4080, -462).line(4240, -330).line(4180, -330).line(4180, 0).line(4000, 0).line(4000, -200).curve(4000, -280, 3880, -280, 3880, -200).line(3880, 0);
  stop.house = p.here;
  p.line(6200, 0);
  return { pts: p.pts, stop };
};

export default {
  seconds: 12,
  bpm: 110,
  poster: 4.6,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env, { pts, stop } = draw();
    const far = [0];
    for (let i = 1; i < pts.length; i++) far.push(far[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const keys = [[0, 1130], [2.3, far[stop.cup]], [4.9, far[stop.bike] + 30], [6.1, far[stop.hill]], [7.9, far[stop.house]], [9.2, far.at(-1)]];
    const reach = (t) => {
      for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], ((x) => mix(x, ease.inOut(x), 0.45))(span(t, keys[i - 1][0], keys[i][0])));
      return far.at(-1);
    };
    // The camera: [time, x in the world, y in the world, zoom].
    const s = tall ? 0.82 : 1;
    const shots = [[0, 0, -130, 1.55 * s], [2.2, 20, -130, 1.45 * s], [3.1, 1440, -170, 1.28 * s], [4.9, 1470, -170, 1.22 * s], [5.7, 2860, -190, 1.1 * s], [6.5, 3880, -330, 0.8 * s], [7.9, 3900, -350, 0.76 * s], [8.9, tall ? 2050 : 2050, tall ? -360 : -210, tall ? 0.215 : 0.385]];
    const camera = (t) => {
      for (let i = 1; i < shots.length; i++) if (t <= shots[i][0]) { const k = ease.inOut(span(t, shots[i - 1][0], shots[i][0])), [, x, y, z] = shots[i - 1], [, u, v, w] = shots[i]; return [mix(x, u, k), mix(y, v, k), z * (w / z) ** k]; }
      return shots.at(-1).slice(1);
    };
    const until = (len, ctx, from = 0) => {
      ctx.beginPath();
      let last = null;
      for (let i = 0; i < pts.length; i++) {
        if (far[i] < from) continue;
        if (far[i] > len) { const k = (len - far[i - 1]) / (far[i] - far[i - 1] || 1); last = [mix(pts[i - 1][0], pts[i][0], k), mix(pts[i - 1][1], pts[i][1], k)]; ctx.lineTo(...last); break; }
        ctx.lineTo(...pts[i]);
        last = pts[i];
      }
      return last;
    };
    return (ctx, t) => {
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, W, H);
      const [x, y, zoom] = camera(t), len = reach(t), midY = tall ? 800 : 500;
      ctx.save();
      ctx.translate(cx, midY);
      ctx.scale(zoom, zoom);
      ctx.translate(-x, -y);
      // One spot of color for each thing, a little off the line, like a print.
      const spot = (at, f) => { const k = ease.back(span(t, at, at + 0.45)); if (k > 0) { ctx.save(); ctx.fillStyle = RED; f(k); ctx.restore(); } };
      spot(1.85, (k) => { ctx.beginPath(); ctx.ellipse(12, -214, 200 * k, 24 * k, 0, 0, 7); ctx.fill(); });
      spot(4.5, (k) => { ctx.translate(1262, -432); ctx.scale(k, k); ctx.beginPath(); ctx.roundRect(-190, -4, 150, 130, 16); ctx.fill(); });
      spot(7.3, (k) => { ctx.translate(3952, 0); ctx.scale(1, k); ctx.beginPath(); ctx.roundRect(-60, -250, 120, 250, [60, 60, 0, 0]); ctx.fill(); });
      ctx.strokeStyle = INK;
      ctx.lineWidth = mix(11, 15, move(t, 8, 8.9)) / Math.max(zoom, 0.34) ** 0.55;
      ctx.lineCap = ctx.lineJoin = "round";
      const tip = until(len, ctx);
      ctx.stroke();
      if (t < 9.1) { ctx.beginPath(); ctx.arc(...tip, 17 / zoom ** 0.6, 0, 7); ctx.fillStyle = RED; ctx.fill(); }
      ctx.restore();

      const o = { x: cx, y: tall ? 1230 : 905, size: tall ? 108 : 96, color: INK, accent: RED };
      words(ctx, t, "Fresh coffee.", { ...o, at: 0.15, out: 2.35 });
      words(ctx, t, "On a bike.", { ...o, at: 3.1, out: 5.05 });
      words(ctx, t, "At your *door.*", { ...o, at: 6.5, out: 7.95 });
      words(ctx, t, "Pedal", { ...o, y: tall ? 1160 : 815, size: tall ? 260 : 220, at: 8.7, weight: 700, track: -0.05 });
      words(ctx, t, "Coffee by bike.", { ...o, y: tall ? 1270 : 900, size: tall ? 72 : 58, at: 9.3, weight: 500 });
      signoff(ctx, env, t, 10, INK);
    };
  },
  music: (m) => {
    // A light walk: plucked bass, brushes, and a tune that climbs when the road does.
    const roots = [48, 45, 41, 43, 48, 45, 41, 43];
    m.every(0, 16, 2, (b, i) => { m.bass(b, roots[i % 8] - 12, 0.7); m.bass(b + 1, roots[i % 8] - 5, 0.5, 0.8); });
    m.every(0, 16, 0.5, (b, i) => m.brush(b, i % 2 ? 0.9 : 0.45));
    m.every(1, 16, 2, (b) => m.snap(b, 0.5));
    const tune = [72, 76, 79, 76, 81, 79, 76, 72, 77, 81, 84, 81, 79, 77, 74, 71];
    m.every(0, 16, 0.5, (b, i) => (i % 4 === 3 ? 0 : m.pluck(b, tune[(i >> 1) % 16] - (i % 2 ? 12 : 0), i % 2 ? 0.4 : 0.85, 0.22)));
    [3.4, 8.25, 13.4].forEach((b) => m.pop(b, 0.9, 79));
    m.every(8.9, 10, 0.25, (b, i) => m.bell(b, 84 + i * 2, 0.35, 0.5));
    m.whoosh(15.6, 0.8, 0.9);
    m.kick(16, 0.8);
    m.pad(16, [48, 60, 64, 67, 74], 6, 0.9, 1500);
    m.roll(16, [60, 64, 67, 72, 76, 79, 84], "pluck", 1, 0.125);
    m.bass(16, 36, 3);
    m.every(17, 20, 1, (b, i) => { m.snap(b, 0.5); m.pluck(b + 0.5, [79, 84, 88][i], 0.7); });
    m.roll(20, [60, 67, 72, 76, 84], "keys", 1, 0.06);
  },
};
