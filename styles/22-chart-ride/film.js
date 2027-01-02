// Chart Ride: a line in a chart becomes a road, and somebody small rides on it. Sample: Rideline, a made-up app that shows your sales.
import { box, clamp, dot, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, label } from "../../kit/ui.js";

const BACK = "#101214", LIME = "#d6ff3d", WHITE = "#f6f7f2", GREY = "#6d747b", DAY = 760, TOP = 860;
// Where the line goes: the day, and how high.
const LINE = [[-1.2, 0.62], [0, 0.6], [0.75, 0.42], [1.25, 0.47], [2.1, 0.1], [2.75, 0.19], [3.3, 0.13], [4.35, 0.86], [4.7, 0.9], [6.5, 1.25]];
const high = (x) => { for (let i = 1; i < LINE.length; i++) if (x <= LINE[i][0] || i === LINE.length - 1) { const [a, p] = LINE[i - 1], [b, q] = LINE[i], k = clamp((x - a) / (b - a)); return mix(p, q, (1 - Math.cos(k * Math.PI)) / 2); } };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];

/** A small rider on a board. 0, 0 is where the wheels touch the line. */
const rider = (ctx, bend, arms, happy) => {
  ctx.lineCap = ctx.lineJoin = "round";
  for (const x of [-38, 38]) { dot(ctx, x, -13, 13, WHITE); dot(ctx, x, -13, 5, BACK); }
  ctx.strokeStyle = "#ff5c38"; ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(-74, -44); ctx.quadraticCurveTo(-62, -32, -46, -32); ctx.lineTo(46, -32); ctx.quadraticCurveTo(62, -32, 74, -44); ctx.stroke();
  const hip = [-10 - bend * 16, -106 + bend * 30], chest = [6 + bend * 12, -172 + bend * 44];
  ctx.strokeStyle = "#5b7bff"; ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(-34, -46); ctx.quadraticCurveTo(-44 - bend * 14, -82, ...hip); ctx.moveTo(32, -46); ctx.quadraticCurveTo(40 + bend * 24, -84, ...hip); ctx.stroke();
  ctx.strokeStyle = WHITE; ctx.lineWidth = 42; ctx.beginPath(); ctx.moveTo(...hip); ctx.lineTo(...chest); ctx.stroke();
  ctx.lineWidth = 18; for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(chest[0], chest[1] + 4); ctx.quadraticCurveTo(chest[0] + d * 40, chest[1] + 20 - arms * 30, chest[0] + d * 72, chest[1] + 26 - arms * 92); ctx.stroke(); dot(ctx, chest[0] + d * 74, chest[1] + 24 - arms * 94, 11, "#c98658"); }
  const hx = chest[0] + 8, hy = chest[1] - 54;
  dot(ctx, hx, hy, 34, "#c98658");
  ctx.beginPath(); ctx.arc(hx, hy - 3, 38, Math.PI * 1.02, Math.PI * 1.98); ctx.fillStyle = "#ff5c38"; ctx.fill(); box(ctx, hx - 40, hy - 10, 82, 11, 5, "#ff5c38");
  dot(ctx, hx + 15, hy + 7, 4.5, BACK);
  ctx.strokeStyle = BACK; ctx.lineWidth = 4; ctx.beginPath(); if (happy) ctx.arc(hx + 14, hy + 13, 9, 0.2, Math.PI - 0.5); else { ctx.moveTo(hx + 9, hy + 20); ctx.lineTo(hx + 23, hy + 20); } ctx.stroke();
};

export default {
  seconds: 12,
  bpm: 128,
  poster: 5.1,
  grain: 0.01,
  make: (env) => {
    const { W, H, tall, cx } = env;
    // Downhill is fast and uphill is slow, like on a real street.
    const STEP = 1 / 240, trip = [0];
    for (let i = 0, x = -0.1; i < 12 * 240; i++) { const slope = high(x + 0.02) - high(x - 0.02); const push = i / 240 > 4.3 ? 1.5 : 0; x += Math.min(clamp(0.66 - slope * 6, 0.34, 1.15) + push, 1.45) * STEP * (x > 4.45 ? 0 : 1); trip.push(x); }
    const where = (t) => { const i = clamp(t, 0, 11.9) * 240, a = Math.floor(i); return mix(trip[a], trip[a + 1], i - a); };
    const P = (x) => [x * DAY, -high(x) * TOP];
    const road = (ctx, a, b) => { ctx.beginPath(); for (let x = a; x < b; x += 0.02) ctx.lineTo(...P(x)); ctx.lineTo(...P(b)); };
    return (ctx, t) => {
      ctx.fillStyle = BACK;
      ctx.fillRect(0, 0, W, H);
      const x = where(t), [px, py] = P(x), out = move(t, 6.35, 7.15, ease.inOut), bye = move(t, 8.15, 8.55, ease.in);
      // The camera looks a little ahead, and at the end it sees the whole week in its card.
      const z = mix((tall ? 1.16 : 1.05) * mix(1, 0.92, move(t, 4.2, 5.2)), tall ? 0.235 : 0.31, out), fx = mix(tall ? 380 : 700, tall ? 130 : 420, out), fy = mix(tall ? 930 : 620, tall ? 1030 : 715, out);
      const ox = mix(fx - (px + 40) * z, fx, out), oy = mix(fy - mix(py, py * 0.86 - 50, 0.8) * z, fy, out);
      if (bye < 1) {
        ctx.save();
        ctx.globalAlpha = 1 - bye;
        if (out > 0) { ctx.save(); ctx.globalAlpha *= out; const w = tall ? 940 : 1260, h = tall ? 760 : 640; box(ctx, cx - w / 2, (tall ? 820 : 490) - h / 2, w, h, 56, "#1b1e22"); label(ctx, "This week", cx - w / 2 + 56, (tall ? 820 : 490) - h / 2 + 96, 56, WHITE); dot(ctx, cx + w / 2 - 74, (tall ? 820 : 490) - h / 2 + 78, 13 + Math.sin(t * 7) * 3, LIME); ctx.restore(); }
        ctx.translate(ox, oy);
        ctx.scale(z, z);
        const from = mix(x - 1.6, -0.02, out), to = mix(x + (tall ? 1.3 : 2.2), 4.5, out);
        // Thin lines for the height, and the name of every day under the road.
        ctx.strokeStyle = "#23272c"; ctx.lineWidth = 3 / Math.sqrt(z);
        for (let i = 0; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(from * DAY, -i * 190); ctx.lineTo(to * DAY, -i * 190); ctx.stroke(); }
        DAYS.forEach((d, i) => label(ctx, d, i * DAY + mix(150, 60, out), mix(130, 210, out), mix(120, 150, out), i === 4 && t > 5 ? LIME : "#3a4047", { weight: 700 }));
        // Under the line: stripes that rise from the ground.
        road(ctx, from, Math.min(x, to)); ctx.lineTo(Math.min(x, to) * DAY, 0); ctx.lineTo(from * DAY, 0); ctx.closePath();
        const g = ctx.createLinearGradient(0, -TOP, 0, 0); g.addColorStop(0, "rgba(214,255,61,.42)"); g.addColorStop(1, "rgba(214,255,61,0)"); ctx.fillStyle = g; ctx.fill();
        ctx.lineCap = ctx.lineJoin = "round";
        road(ctx, x, to); ctx.strokeStyle = "#353a40"; ctx.lineWidth = 14; ctx.setLineDash([2, 34]); ctx.stroke(); ctx.setLineDash([]);
        road(ctx, from, Math.min(x, to)); ctx.strokeStyle = LIME; ctx.lineWidth = mix(20, 34, out); ctx.stroke();
        // The rider. A small jump at the top of Friday.
        const e = 0.03, a = Math.atan2(-(high(x + e) - high(x - e)) * TOP, 2 * e * DAY), j = span(t, 5.65, 6.35), jump = Math.sin(j * Math.PI) * 190;
        at(ctx, px, py - 9 - jump, mix(tall ? 1.25 : 1.1, 1.9, out), () => { ctx.translate(0, -125); ctx.rotate(j < 1 ? -ease.inOut(j) * Math.PI * 2 : 0); ctx.translate(0, 125); rider(ctx, clamp(Math.abs(a) * 1.1 + 0.15 - jump / 250, 0, 1), clamp(0.3 + Math.sin(t * 5) * 0.12 + jump / 190 + out), t > 4.6 || t < 0.7); }, { turn: a * 0.85 });
        // Dust behind the wheels.
        for (let i = 0; i < 7; i++) { const age = (t * 3 + i / 7) % 1, q = P(x - 0.05 - age * 0.16); if (jump < 5 && t < 6.3) dot(ctx, q[0], q[1] - 14 - age * 30 * rand(i), 9 * (1 - age), "rgba(246,247,242,.55)"); }
        ctx.restore();
      }
      const o = { x: cx, color: WHITE, accent: LIME, size: tall ? 108 : 96, y: tall ? 420 : 190 };
      words(ctx, t, "Monday was okay.", { ...o, at: 0.05, out: 1.5, speed: 0.35 });
      words(ctx, t, "Tuesday fell.", { ...o, at: 1.8, out: 3.1 });
      words(ctx, t, "Then came *Friday.*", { ...o, at: 4.1, out: 5.4 });
      words(ctx, t, tall ? "See it while\nit *happens.*" : "See it while it *happens.*", { ...o, y: tall ? 1340 : 950, at: 6.95, out: 8.1, size: tall ? 96 : 88 });
      if (t > 8.35) {
        words(ctx, t, "Rideline", { ...o, y: tall ? 890 : 590, size: tall ? 262 : 330, weight: 740, track: -0.055, at: 8.5, color: LIME });
        // The line comes back, and the rider crosses the name.
        const k = move(t, 8.6, 10.2, ease.inOut), bx = mix(-160, W + 160, k), y = tall ? 645 : 318, bow = (u) => y + 24 - Math.sin(clamp(u / W) * Math.PI) * 40;
        ctx.beginPath(); for (let u = 0; u < Math.min(bx, W); u += 12) ctx.lineTo(u, bow(u)); ctx.strokeStyle = WHITE; ctx.lineWidth = 9; ctx.stroke();
        at(ctx, bx, bow(bx) - 4, tall ? 1 : 0.95, () => rider(ctx, 0.3, 0.9, true), { turn: -Math.cos(clamp(bx / W) * Math.PI) * 0.07 });
        words(ctx, t, tall ? "Your week,\nas it happens." : "Your week, as it happens.", { ...o, y: tall ? 1050 : 760, size: tall ? 84 : 72, weight: 500, at: 9.2, lead: 1.15 });
        signoff(ctx, env, t, 10.2, WHITE);
      }
    };
  },
  music: (m) => {
    // A skate song: a dry beat, a low guitar made of plucks, and it lifts on Friday.
    const s = (x) => (x * 128) / 60, riff = [40, 40, 52, 43, 40, 45, 47, 43];
    m.every(0, 17, 1, (b, i) => { m.kick(b, 0.9); if (i % 2) m.clap(b, 0.8); });
    m.every(0, 17, 0.5, (b, i) => { m.hat(b + 0.25, 0.7); m.hat(b, 0.4); m.bass(b, riff[i % 8] - 12, 0.35, 0.85); m.pluck(b, riff[i % 8] + 12, 0.8, 0.16); });
    m.brush(0.1, 1); m.whoosh(s(2), 0.7);
    [3.1, 3.3, 3.5].forEach((x) => m.wood(s(x), 45, 0.6));
    m.rise(s(3.3), s(4.6), 0.9);
    m.every(s(4.5), 17, 0.5, (b, i) => m.pluck(b, [64, 67, 71, 76, 74, 71, 67, 79][i % 8], 0.8, 0.22));
    m.pad(s(4.4), [52, 59, 64, 67, 71], 5, 0.9, 1800);
    m.whoosh(s(5.7), 1); m.roll(s(5.7), [64, 67, 71, 76, 79, 83], "bell", 0.8, 0.12); m.boom(s(6.35), 0.9);
    m.whoosh(s(8.3), 0.9); m.boom(s(8.45), 0.9);
    m.pad(s(8.45), [52, 59, 64, 68, 71], 7, 1.1, 2000);
    m.roll(s(8.5), [64, 68, 71, 76, 80, 83], "keys", 1, 0.08);
    m.every(19, 24, 1, (b, i) => { m.kick(b, 0.6); m.snap(b + 0.5, 0.6); m.pluck(b, [76, 80, 83, 80, 88][i], 0.6, 0.3); m.bass(b, 28, 0.6, 0.7); });
  },
};
