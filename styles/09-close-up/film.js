// Close-Up: the camera lives inside the screen. Buttons are as big as buildings. Sample: Hush, a made-up app.
import { box, clamp, dot, ease, font, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";

const LOUD = "#ff5533", CALM = "#0d3b31", MINT = "#c8f5dd", INK = "#16130f", WHITE = "#ffffff";
const PINGS = [["Team chat", "12 new messages", "#5b5bf6"], ["Parcel", "3 stops away", "#f2a516"], ["Shop", "Sale ends tonight!", "#e0347c"], ["Photos", "Ana liked your picture", "#12a3c7"], ["Calendar", "Meeting moved to 16:30", "#e5392b"], ["Updates", "Restart to finish", "#6b7280"], ["News", "You won't believe this", "#111827"], ["Game", "Your energy is full", "#22a559"], ["Bank", "New message for you", "#1d4ed8"], ["Mail", "Re: Re: Fwd: Re:", "#0ea5e9"]];
const PRESS = 4.5;

const ping = (ctx, [app, text, color], n) => {
  ctx.save();
  ctx.shadowColor = "rgba(90,15,0,.3)";
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 26;
  box(ctx, -360, -84, 720, 168, 44, WHITE);
  ctx.restore();
  box(ctx, -328, -52, 104, 104, 28, color);
  // A simple sign for each app: a dot, a bar or a ring.
  ctx.fillStyle = ctx.strokeStyle = "rgba(255,255,255,.95)";
  if (n % 3 === 0) dot(ctx, -276, 0, 22, "rgba(255,255,255,.95)");
  else if (n % 3 === 1) box(ctx, -300, -12, 48, 24, 12, "rgba(255,255,255,.95)");
  else { ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(-276, 0, 20, 0, 7); ctx.stroke(); }
  font(ctx, 42, 650);
  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.fillText(app, -192, -8);
  font(ctx, 38, 450, "Geist", -0.025);
  ctx.fillStyle = "#6a635c";
  ctx.fillText(text, -192, 42);
  font(ctx, 30, 450, "Geist", -0.02);
  ctx.textAlign = "right";
  ctx.fillText("now", 322, -12);
};
const cursor = (ctx, x, y, size) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  const p = new Path2D("M0 0L0 46L12 35L20.5 54L30 50L21.5 31.5L38 31Z");
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = INK;
  ctx.fill(p);
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = WHITE;
  ctx.lineWidth = 3.4;
  ctx.lineJoin = "round";
  ctx.stroke(p);
  ctx.restore();
};

export default {
  seconds: 12,
  bpm: 120,
  poster: 2.45,
  grain: 0.008,
  make: (env) => {
    const { W, H, tall, cx } = env, mid = tall ? 800 : 470;
    return (ctx, t) => {
      ctx.fillStyle = LOUD;
      ctx.fillRect(0, 0, W, H);

      // The switch. Its place on the picture, and how big it is.
      const whip = move(t, 2.75, 3.35, ease.inOut), rest = move(t, 6.1, 6.9, ease.inOut);
      const big = (tall ? 1.16 : 1.3) * mix(1.25, 1, move(t, 2.9, 4.4)) * mix(1, 0.5, rest);
      const sx = cx, sy = mix(mid + (1 - whip) * H * 1.3, tall ? 560 : 300, rest);
      const on = spring(t, PRESS, 13, 0.25), squeeze = Math.sin(span(t, PRESS - 0.1, PRESS + 0.22) * Math.PI) * 0.05;

      // The calm color starts in the knob and fills everything.
      const flood = move(t, PRESS + 0.12, PRESS + 0.95, ease.inOut);
      if (flood > 0) dot(ctx, sx + 150 * big, sy, flood * Math.hypot(W, H), CALM);

      // Noise: cards drop on the camera, each one a little closer.
      if (t < 5.9) for (let i = 0; i < 24; i++) {
        const at = i < 4 ? i * 0.5 : 1.75 + (i - 4) * 0.05;
        const k = i ? move(t, at, at + 0.32) : 1;
        if (!k) continue;
        const gone = move(t, PRESS + 0.1 + rand(i) * 0.25, PRESS + 1 + rand(i) * 0.3, ease.in);
        const px = cx + (rand(i * 3 + 1) - 0.5) * (tall ? 480 : 1300) * (i ? 1 : 0), py = (tall ? 740 : 410) + (rand(i * 5 + 2) - 0.5) * (tall ? 980 : 620) * (i ? 1 : 0);
        ctx.save();
        ctx.translate(px + Math.sin(t * 34 + i * 2) * 3 * (1 - span(t, at, at + 0.7)), py - whip * H * 1.25 + gone * H * 1.3);
        ctx.rotate((rand(i + 40) - 0.5) * 0.2 + gone * (rand(i) - 0.5));
        const z = mix(2.1, (tall ? 1.14 : 1.22) + i * 0.012, k) * (1 + t * 0.012);
        ctx.scale(z, z);
        ctx.globalAlpha = i ? clamp(k * 3) : 1;
        ping(ctx, PINGS[i % 10], i);
        ctx.restore();
      }

      if (t > 2.7 && t < 8.35) {
        const away = move(t, 8.0, 8.35, ease.in);
        ctx.save();
        ctx.translate(sx, sy - away * 500);
        ctx.scale(big * (1 - squeeze), big * (1 - squeeze));
        ctx.save();
        ctx.shadowColor = "rgba(0,0,0,.22)";
        ctx.shadowBlur = 70;
        ctx.shadowOffsetY = 30;
        box(ctx, -300, -150, 600, 300, 150, "#d63c1d");
        ctx.restore();
        ctx.globalAlpha = clamp(on);
        box(ctx, -300, -150, 600, 300, 150, MINT);
        ctx.globalAlpha = 1;
        ctx.shadowColor = "rgba(0,0,0,.3)";
        ctx.shadowBlur = 40;
        ctx.shadowOffsetY = 16;
        const wide = Math.sin(span(t, PRESS, PRESS + 0.3) * Math.PI) * 50, kx = mix(-150, 150, on);
        box(ctx, kx - 122 - wide / 2, -122, 244 + wide, 244, 122, WHITE);
        ctx.shadowColor = "transparent";
        // Two waves on the knob while it is loud, a flat line when it is quiet.
        ctx.lineCap = "round";
        ctx.lineWidth = 15;
        ctx.strokeStyle = clamp(on) > 0.5 ? CALM : LOUD;
        ctx.beginPath();
        for (let x = -52; x <= 52; x += 4) ctx[x === -52 ? "moveTo" : "lineTo"](kx + x, Math.sin(x * 0.12 + t * 20) * 30 * (1 - clamp(on)) * Math.cos((x / 52) * 1.2));
        ctx.stroke();
        ctx.restore();
        const go = move(t, 3.35, 4.35, ease.inOut), leave = move(t, 5.1, 5.7, ease.in);
        if (leave < 1) cursor(ctx, mix(W + 60, sx - 120 * big, go) + leave * W * 0.5, mix(H * 0.95, sy + 30, go) + leave * H * 0.7, (tall ? 3 : 2.7) * (1 - Math.sin(span(t, PRESS - 0.1, PRESS + 0.16) * Math.PI) * 0.14));
      }

      // Quiet: one thin line that breathes.
      if (t > 6.3 && t < 8.5) {
        const k = move(t, 6.3, 7.3), off = move(t, 8.0, 8.4, ease.in);
        ctx.strokeStyle = MINT;
        ctx.globalAlpha = 0.5 * (1 - off);
        ctx.lineWidth = 5;
        ctx.beginPath();
        const y = tall ? 1000 : 590;
        for (let x = -1; x <= 1.001; x += 0.01) ctx.lineTo(cx + x * W * 0.5 * k, y + Math.sin(x * 5 + t * 2.2) * 15 * (1 - x * x));
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      const o = { x: cx, y: tall ? 1440 : 1000, size: tall ? 124 : 112, color: WHITE, accent: MINT };
      words(ctx, t, "Ping. Ping. Ping.", { ...o, at: 0, gap: 0.5, out: 2.6, speed: 0.3 });
      words(ctx, t, "One switch.", { ...o, y: tall ? 1290 : 930, at: 3.3, out: 5.0 });
      words(ctx, t, tall ? "Quiet until\n*you* *say* *so.*" : "Quiet until *you* *say* *so.*", { ...o, y: tall ? 1200 : 810, at: 6.5, out: 7.95 });
      if (t > 8.2) {
        words(ctx, t, "Hush", { ...o, y: tall ? 960 : 610, size: tall ? 380 : 400, at: 8.5, color: MINT, weight: 680, track: -0.055 });
        words(ctx, t, tall ? "All your noise.\nOne switch." : "All your noise. One switch.", { ...o, y: tall ? 1110 : 760, size: tall ? 80 : 68, at: 9.1, weight: 500, lead: 1.2 });
        signoff(ctx, env, t, 10, MINT);
      }
    };
  },
  music: (m) => {
    // The first half is too much on purpose. Then the switch, and air.
    const ding = [88, 91, 84, 93, 86, 90, 95, 83];
    for (let i = 0; i < 24; i++) { const b = (i < 4 ? i * 0.5 : 1.75 + (i - 4) * 0.05) * 2; m.bell(b, ding[i % 8], 0.9, 0.5); m.pop(b, 0.8, ding[i % 8] - 12); }
    m.every(0, 5.5, 0.5, (b) => { m.kick(b, 0.75); m.hat(b + 0.25, 0.9); });
    m.every(0, 5.5, 0.25, (b, i) => m.bass(b, i % 4 === 3 ? 39 : 38, 0.2, 0.7));
    m.whoosh(6, 1);
    m.every(6.5, 9, 1, (b) => m.kick(b, 0.5));
    m.rise(6.5, 9, 0.9);
    m.click(9, 1.4);
    m.boom(9.1, 1);
    m.pad(9.2, [48, 55, 59, 64, 67], 7, 0.9, 1000);
    [[11, 67], [12, 71], [13, 74], [14, 79], [15, 76], [16, 74]].forEach(([b, n]) => m.keys(b, n, 0.8, 2));
    m.bass(13, 36, 3, 0.8);
    m.every(13, 17, 1, (b) => m.brush(b, 0.5));
    m.boom(17, 0.6);
    m.pad(17, [45, 57, 60, 64, 71], 7, 1, 1400);
    m.roll(17, [57, 64, 69, 72, 76, 83], "keys", 1, 0.2);
    m.every(18, 22, 1, (b, i) => { m.brush(b, 0.6); m.keys(b + 0.5, [76, 79, 83, 79][i], 0.5, 1.6); });
    m.bass(17, 33, 4, 0.9);
  },
};
