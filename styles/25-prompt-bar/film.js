// Prompt Bar: one sentence in one box, and the box opens into finished work. Sample: Maren, a made-up AI helper.
import { box, clamp, dot, ease, font, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, face, label, panel, tick, typed } from "../../kit/ui.js";

const INK = "#1c1730", SOFT = "#8a83a3", WHITE = "#ffffff", ROSE = "#ff7d95", PEACH = "#ffb37f", SKY = "#8fc4ff", LILAC = "#b9a2ff";
const ASK = "Plan our launch for Friday", SEND = 2.75;

export default {
  seconds: 12,
  bpm: 96,
  poster: 6.4,
  grain: 0.012,
  make: (env) => {
    const { W, H, tall, cx } = env, mid = tall ? 800 : 500;
    // Soft colored light that always moves a little.
    const light = (ctx, t, strong) => {
      ctx.fillStyle = "#fbf6f4";
      ctx.fillRect(0, 0, W, H);
      [[0.16, 0.2, LILAC, 0], [0.86, 0.16, SKY, 2], [0.8, 0.86, PEACH, 4], [0.18, 0.84, ROSE, 1], [0.5, 1.02, "#ffd9a6", 3]].forEach(([x, y, c, p]) => {
        const px = (x + Math.sin(t * 0.55 + p) * 0.1) * W, py = (y + Math.cos(t * 0.45 + p * 1.7) * 0.07) * H, r = Math.max(W, H) * (0.5 + 0.1 * strong), g = ctx.createRadialGradient(px, py, 0, px, py, r);
        g.addColorStop(0, `${c}${Math.round(mix(165, 225, strong)).toString(16)}`); g.addColorStop(0.5, `${c}55`); g.addColorStop(1, `${c}00`);
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      });
    };
    const CW = tall ? 448 : 400, CH = tall ? 440 : 500, gap = 30;
    const spots = tall ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [(a * (CW + gap)) / 2, (b * (CH + gap)) / 2]) : [0, 1, 2, 3].map((i) => [(i - 1.5) * (CW + gap), 0]);
    const inside = [
      // The plan.
      (ctx, t) => { ["Thu  Test it", "Fri  Post it", "Sat  Rest"].forEach((s, i) => { const k = move(t, 0.25 + i * 0.28, 0.7 + i * 0.28), y = -20 + i * 82; ctx.globalAlpha = k; dot(ctx, -CW / 2 + 62, y - 11, 12, [LILAC, ROSE, SKY][i]); if (i < 2) { ctx.fillStyle = "#e5e0ee"; ctx.fillRect(-CW / 2 + 60, y + 8, 4, 50 * k); } label(ctx, s, -CW / 2 + 92, y, 34, INK, { weight: 550 }); ctx.globalAlpha = 1; }); },
      // The poster.
      (ctx, t) => { const k = spring(t, 0.3, 7, 0.3), w = CW - 84, h = CH - 190; at(ctx, 0, 55, k, () => { const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, ROSE); g.addColorStop(1, PEACH); ctx.save(); ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fillStyle = g; ctx.fill(); ctx.clip(); dot(ctx, w * 0.24, -h * 0.12 + 60 * (1 - move(t, 0.5, 1.3)), 62, "#fff3d9"); ctx.restore(); label(ctx, "It's", -w / 2 + 28, h / 2 - 82, 62, WHITE, { family: "Fraunces", track: -0.03 }); label(ctx, "Friday", -w / 2 + 28, h / 2 - 26, 62, WHITE, { family: "Fraunces", track: -0.03 }); }); },
      // The post, written while we watch.
      (ctx, t) => { face(ctx, -CW / 2 + 72, -24, 34, { back: "#dfeeff", long: true, shirt: "#6b5bff" }); label(ctx, "Draft", -CW / 2 + 122, -12, 34, INK); const all = "Hello, world. Our small thing is ready. Come and try it on Friday.", shown = typed(all, t, 0.35, 48); font(ctx, 34, 480, "Geist", -0.02); ctx.fillStyle = "#4c4561"; ctx.textAlign = "left"; let line = "", y = 62; for (const w of shown.split(" ")) { if (ctx.measureText(`${line}${w}`).width > CW - 88) { ctx.fillText(line, -CW / 2 + 42, y); line = ""; y += 46; } line += `${w} `; } ctx.fillText(line, -CW / 2 + 42, y); },
      // The list.
      (ctx, t) => ["Email", "Video", "Cake"].forEach((s, i) => { const y = -20 + i * 82, k = span(t, 0.7 + i * 0.4, 0.95 + i * 0.4); box(ctx, -CW / 2 + 42, y - 36, 50, 50, 17, k ? "#7a5cff" : "#ece8f4"); tick(ctx, -CW / 2 + 67, y - 11, 32, WHITE, k); label(ctx, s, -CW / 2 + 114, y + 2, 38, INK, { weight: 550 }); }),
    ];
    const NAMES = ["Plan", "Poster", "Post", "List"];
    return (ctx, t) => {
      const sent = move(t, SEND, SEND + 0.8);
      light(ctx, t, sent);
      const zoom = 1 + 0.02 * t, bye = move(t, 7.95, 8.5, ease.inOut);

      // The box, with the sentence in it.
      const go = move(t, SEND + 0.25, SEND + 0.95, ease.inOut), size = tall ? 64 : 66, fullW = tall ? 980 : 1240, bw = mix(fullW, 168, go), bh = mix(tall ? 300 : 176, 168, go), hide = move(t, 3.95, 4.25, ease.in), by = mid;
      if (hide < 1) at(ctx, cx, by, mix(0.94, 1, move(t, -0.3, 0.6)) * (1 - hide) * (1 - 0.03 * Math.sin(span(t, SEND - 0.08, SEND + 0.2) * Math.PI)), () => {
        // A ring of light runs around it after the question is sent.
        if (t > SEND) { ctx.save(); ctx.filter = "blur(26px)"; const g = ctx.createConicGradient(t * 5, 0, 0); [ROSE, PEACH, SKY, LILAC, ROSE].forEach((c, i) => g.addColorStop(i / 4, c)); box(ctx, -bw / 2 - 20, -bh / 2 - 20, bw + 40, bh + 40, 106, g); ctx.restore(); }
        panel(ctx, 0, 0, bw, bh, Math.min(88, bh / 2), "rgba(255,255,255,.94)", { blur: 90, drop: 36, shade: "rgba(90,60,140,.22)" });
        ctx.save(); ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, Math.min(88, bh / 2)); ctx.clip();
        ctx.globalAlpha = 1 - clamp(go * 2.5);
        const text = typed(ASK, t, 0.1, 13), lines = tall ? [text.slice(0, 15), text.slice(16)] : [text], x0 = -fullW / 2 + 72;
        lines.forEach((l, i) => label(ctx, l, x0, (tall ? -30 + i * 84 : 23), size, INK, { weight: 520 }));
        font(ctx, size, 520); const row = tall && text.length >= 16 ? 1 : 0, caret = ctx.measureText(lines[row]).width;
        if (t < SEND && (t < 2.2 || Math.floor(t * 3) % 2)) box(ctx, x0 + caret + 8, (tall ? -30 + row * 84 : 23) - size * 0.8, 6, size, 3, "#7a5cff");
        const ready = spring(t, 2.15, 10, 0.4), push = Math.sin(span(t, SEND - 0.1, SEND + 0.12) * Math.PI);
        at(ctx, fullW / 2 - 96, tall ? 54 : 0, mix(0.85, 1, ready) * (1 - push * 0.16), () => { dot(ctx, 0, 0, 56, ready > 0.3 ? INK : "#dcd6e8"); ctx.strokeStyle = WHITE; ctx.lineWidth = 10; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(0, 22); ctx.lineTo(0, -22); ctx.moveTo(-19, -4); ctx.lineTo(0, -23); ctx.lineTo(19, -4); ctx.stroke(); });
        ctx.restore();
        // Thinking: a small star that turns.
        if (go > 0.5) { ctx.globalAlpha = clamp(go * 2 - 1); ctx.save(); ctx.rotate(t * 2.2); ctx.fillStyle = "#7a5cff"; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 15 : 52; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1; }
      });
      // The work comes out of the box.
      if (t > 3.9 && bye < 1) spots.forEach(([x, y], i) => {
        const from = 4.0 + i * 0.16, k = spring(t, from, 7.5, 0.28), e = ease.inOut(clamp(bye * 1.3 - i * 0.1));
        if (k <= 0) return;
        at(ctx, cx + x * k * (1 - e) * (tall ? 1 : 1), mid + (tall ? -10 : -30) + y * k * (1 - e) + Math.sin(t * 1.5 + i * 1.4) * 9, mix(0.2, 1, k) * mix(1, 0.1, e), () => {
          panel(ctx, 0, 0, CW, CH, 56, "rgba(255,255,255,.95)", { blur: 80, drop: 34, shade: "rgba(90,60,140,.20)" });
          label(ctx, NAMES[i], -CW / 2 + 42, -CH / 2 + 82, 46, INK, { family: "Fraunces", track: -0.02 });
          const a = move(t, from + 0.3, from + 0.6); ctx.globalAlpha *= a; ctx.translate(0, tall ? 10 : -25); inside[i](ctx, t - from - 0.2);
        }, { turn: (1 - Math.min(1, k)) * (i % 2 ? 0.25 : -0.25), alpha: clamp(k * 3) * (1 - clamp(e * 1.8 - 0.5)) });
      });
      const o = { x: cx, color: INK, accent: "#7a5cff", family: "Fraunces", size: tall ? 118 : 104, track: -0.035 };
      words(ctx, t, "Just ask.", { ...o, y: tall ? 480 : 300, at: 0.5, out: 2.7 });
      words(ctx, t, "Done by *lunch.*", { ...o, y: tall ? 1440 : 930, at: 5.4, out: 7.9 });
      if (t > 8.1) {
        const k = spring(t, 8.12, 8, 0.35), y = tall ? 540 : 250;
        at(ctx, cx, y, k * (tall ? 1.5 : 1.2), () => { ctx.save(); ctx.rotate((1 - k) * 2 + Math.sin(t) * 0.08); const g = ctx.createLinearGradient(-90, -90, 90, 90); g.addColorStop(0, "#7a5cff"); g.addColorStop(1, ROSE); ctx.fillStyle = g; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 - Math.PI / 2, r = i % 2 ? 29 : 100; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); });
        words(ctx, t, "Maren", { ...o, y: tall ? 980 : 640, size: tall ? 320 : 320, track: -0.05, at: 8.35 });
        words(ctx, t, tall ? "Say it once.\nSee it done." : "Say it once. See it done.", { ...o, y: tall ? 1130 : 790, size: tall ? 84 : 72, family: "Geist", weight: 480, at: 9.15, lead: 1.18 });
        signoff(ctx, env, t, 10.1, INK);
      }
    };
  },
  music: (m) => {
    // Light and airy: keys, glass bells, a slow beat like a breath.
    const s = (x) => (x * 96) / 60;
    for (let i = 0; i < ASK.length; i++) if (ASK[i] !== " ") m.click(s(0.1 + (i + 1) / 13), 0.5 + 0.3 * rand(i));
    m.pad(0, [53, 60, 64, 69], 4.2, 0.9, 1100);
    m.keys(s(0.5), 72, 0.8, 2); m.keys(s(0.8), 76, 0.6, 2); m.bell(s(2.15), 84, 0.6);
    m.click(s(SEND), 1.5); m.pop(s(SEND), 1, 76); m.boom(s(SEND) + 0.05, 0.6);
    m.rise(s(2.9), s(4), 0.9);
    m.every(s(2.9), s(4), 0.125, (b, i) => m.bell(b, [72, 76, 79, 84][i % 4] + 12 * Math.floor(i / 8), 0.3, 0.4));
    [0, 0.16, 0.32, 0.48].forEach((d, i) => { m.pop(s(4 + d), 1, 69 + i * 4); m.bell(s(4 + d), [77, 81, 84, 89][i], 0.9, 1.4); });
    m.boom(s(4), 0.7);
    m.pad(s(4), [53, 57, 60, 64, 67], 3.2, 1, 1700); m.pad(s(6), [55, 59, 62, 67, 71], 3.2, 1, 1700);
    m.every(6.5, 13, 1, (b, i) => { m.kick(b, 0.6); if (i % 2) m.snap(b, 0.7); m.brush(b + 0.5, 0.7); });
    m.every(6.5, 13, 0.5, (b, i) => m.keys(b, [72, 76, 79, 81, 74, 79, 83, 86][i % 8], i % 2 ? 0.45 : 0.75, 1.3));
    m.bass(6.5, 29, 3, 0.9); m.bass(9.7, 31, 3, 0.9);
    m.whoosh(s(8.3), 0.7); m.boom(s(8.5), 0.7);
    m.pad(s(8.5), [48, 60, 64, 67, 71], 6, 1.1, 2000);
    m.roll(s(8.55), [60, 64, 67, 72, 76, 79, 84], "keys", 1, 0.1); m.roll(s(9.2), [84, 88, 91], "bell", 0.8, 0.16);
    m.bass(s(8.5), 36, 3, 1); m.every(15, 18.5, 1, (b) => { m.kick(b, 0.4); m.brush(b + 0.5, 0.6); });
  },
};
