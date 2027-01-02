// Ribbons and stars turn around a sleepy person. When they are gone, the new outfit is there.
import { dot, ease, glow, line, mix, poly, rand, sky, span, story, tune } from "../../kit/story.js";
import { spring } from "../../kit/util.js";

const star = (ctx, x, y, r, c, a = 0, n = 5, deep = 0.5) => poly(ctx, Array.from({ length: n * 2 }, (_, i) => [x + Math.sin(a + (i * Math.PI) / n) * r * (i % 2 ? deep : 1), y - Math.cos(a + (i * Math.PI) / n) * r * (i % 2 ? deep : 1)]), c);
/** One person from the front, 720 high, feet at 0. `look` is home, light or stage. */
const person = (ctx, P, t, look) => {
  const L = look === "light", S = look === "stage", C = (c) => (L ? "#fff6ff" : c), skin = C("#a9684a"), hair = C("#3a1f3d"), b = Math.sin(t * 2) * 4;
  if (S) { const w = Math.sin(t * 3) * 14; P(`M-60 -500 C-190 -380 -250 -200 ${-300 + w} -60 C-180 -110 -100 -60 0 -110 C100 -60 180 -110 ${300 + w} -60 C250 -200 190 -380 60 -500Z`, "#5b2a86"); P(`M-50 -490 C-150 -360 -190 -220 ${-220 + w} -110 C-120 -150 -80 -120 0 -150 C80 -120 120 -150 ${220 + w} -110 C190 -220 150 -360 50 -490Z`, "#ffc64a"); }
  P("M-70 -560 C-130 -600 -130 -740 0 -744 C130 -740 130 -600 70 -560 C40 -540 -40 -540 -70 -560Z", hair);
  if (S) { dot(ctx, 0, -762, 42, hair); star(ctx, 46, -742, 30, "#ffc64a", 0.3); } else { dot(ctx, 34, -756, 30, hair); for (const [x, y] of [[-90, -700], [-96, -650], [96, -690]]) line(ctx, [[x * 0.8, y], [x * 1.25, y - 24]], hair, 12); }
  for (const q of [-1, 1]) { line(ctx, [[q * 34, -290], [q * (S ? 50 : 40), -30]], C(S ? "#2b9c97" : "#8fa0c4"), S ? 58 : 74); P(S ? `M${q * 50 - 36} -130 L${q * 50 + 36} -130 L${q * 50 + 34 + q * 14} 0 L${q * 50 - 34 + q * 14} 0Z` : `M${q * 44 - 50} -26 L${q * 44 + 50} -26 L${q * 44 + 54} 4 L${q * 44 - 54} 4Z`, C(S ? "#f2497a" : "#f4b6a6")); }
  const arm = (pts, c) => { line(ctx, pts, c, S ? 42 : 52); dot(ctx, ...pts.at(-1), 24, skin); };
  if (S || L) { arm([[-64, -470], [-160, -400], [-106, -310]], C("#f2497a")); arm([[64, -470], [150, -560], [176, -700 + b]], C("#f2497a")); } else { arm([[-64, -466], [-116, -370], [-96, -280]], C("#8fa0c4")); arm([[64, -466], [130, -390], [70, -396 + b]], C("#8fa0c4")); }
  P(S ? "M-76 -496 C-40 -520 40 -520 76 -496 L62 -360 L92 -262 L-92 -262 L-62 -360Z" : "M-80 -496 C-40 -516 40 -516 80 -496 L96 -240 L-96 -240Z", C(S ? "#f2497a" : "#a9b8d8"));
  if (S) { P("M-30 -506 L30 -506 L0 -400Z", "#fff3dc"); for (const y of [-384, -340, -296]) for (const q of [-1, 1]) star(ctx, q * 30, y, 13, "#ffc64a"); ctx.fillStyle = "#ffc64a"; for (const q of [-1, 1]) { ctx.beginPath(); ctx.ellipse(q * 76, -492, 34, 14, q * 0.3, 0, 7); ctx.fill(); } }
  else if (!L) { for (const y of [-440, -390, -340, -290]) dot(ctx, 0, y, 7, "#5f7098"); for (const x of [-58, 56]) line(ctx, [[x, -470], [x * 1.16, -250]], "#c6d2ea", 6); }
  ctx.fillStyle = skin; ctx.fillRect(-20, -550, 40, 50); P("M-74 -640 C-76 -570 -40 -536 0 -536 C40 -536 76 -570 74 -640 C70 -700 -70 -700 -74 -640Z", skin); P("M-78 -630 C-70 -700 -20 -690 20 -680 C50 -672 70 -660 78 -630 C90 -740 -90 -740 -78 -630Z", hair);
  if (L) return;
  for (const q of [-1, 1]) { if (S) { ctx.fillStyle = "#2a1428"; ctx.beginPath(); ctx.ellipse(q * 32, -612, 10, 14, 0, 0, 7); ctx.fill(); dot(ctx, q * 32 + 4, -617, 4, "#fff"); } else line(ctx, [[q * 32 - 15, -612], [q * 32, -605], [q * 32 + 15, -612]], "#2a1428", 6); dot(ctx, q * 50, -586, 11, "rgba(255,110,110,.45)"); }
  if (S) P("M-20 -582 C-10 -576 10 -576 20 -582 C16 -554 -16 -554 -20 -582Z", "#fff"); else { ctx.fillStyle = "#5c2430"; ctx.beginPath(); ctx.ellipse(0, -568, 12, 16, 0, 0, 7); ctx.fill(); }
  if (S) { line(ctx, [[176, -700 + b], [214, -800 + b]], "#fff3dc", 10); star(ctx, 220, -822 + b, 44, "#ffc64a", t); } else { ctx.fillStyle = "#f2497a"; ctx.fillRect(16, -430 + b, 54, 60); ctx.strokeStyle = "#f2497a"; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(14, -400 + b, 16, 1.6, 4.7); ctx.stroke(); }
};
export default story({
  line: "Ready in one turn.", ink: "#4a1d5e", bpm: 120, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "play", key: 53, scale: "major" }); m.whoosh(s(1.8), 1.6, 0.7); m.every(s(1.9), s(3.8), 0.25, (b, i) => m.bell(b, 72 + (i % 12) * 2, 0.4)); m.roll(s(3.8), [77, 81, 84, 89], "bell", 1, 0.06); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const P = (d, c) => { ctx.fillStyle = c; ctx.fill(new Path2D(d)); }, c = W / 2, g = tall ? 1400 : 950, k = tall ? 1.15 : t > 3.8 ? 0.84 : 1, put = (f, a = 1) => { ctx.save(); ctx.translate(c, g); ctx.scale(k * a, k); f(); ctx.restore(); };
    if (t < 1.95) {
      sky(ctx, W, H, "#3d4a78", "#566595"); const wx = W * (tall ? 0.76 : 0.74), wy = H * (tall ? 0.3 : 0.34); ctx.fillStyle = "#2a345e"; ctx.fillRect(wx - 170, wy - 210, 340, 420); sky2(ctx, wx - 150, wy - 190, 300, 380); dot(ctx, wx + 50, wy - 70, 46, "#fff0c0"); ctx.fillStyle = "#2a345e"; ctx.fillRect(wx - 6, wy - 190, 12, 380); ctx.fillRect(wx - 150, wy - 6, 300, 12);
      const bx = W * (tall ? 0.1 : 0.16); ctx.fillStyle = "#2f3a66"; ctx.fillRect(0, g - 30, W, H); ctx.fillStyle = "#7a5a78"; ctx.beginPath(); ctx.roundRect(bx - 400, g - 470, 96, 470, 30); ctx.roundRect(bx - 400, g - 150, 660, 110, 24); ctx.rect(bx + 200, g - 60, 34, 60); ctx.fill(); ctx.fillStyle = "#e6ebfa"; ctx.beginPath(); ctx.roundRect(bx - 310, g - 222, 560, 90, 34); ctx.fill(); ctx.fillStyle = "#c9d3ee"; ctx.beginPath(); ctx.roundRect(bx - 300, g - 300, 210, 96, 44); ctx.fill(); ctx.fillStyle = "#f4b6a6"; ctx.beginPath(); ctx.roundRect(bx - 70, g - 250, 336, 170, 44); ctx.fill(); ctx.fillStyle = "#4a5788"; ctx.beginPath(); ctx.ellipse(c, g, 330 * k, 44, 0, 0, 7); ctx.fill();
      put(() => person(ctx, P, t, "home")); glow(ctx, c + 300, g - 700 * k, 130 * span(t, 1, 1.9), "255,230,160", 1); star(ctx, c + 300, g - 700 * k, 34 * span(t, 0.9, 1.5), "#ffe39a", t); return;
    }
    const on = t > 3.8; sky(ctx, W, H, ...(on ? ["#ffe3cf", "#ffc2cf"] : ["#7a3fc0", "#f2609a"]));
    ctx.save(); ctx.translate(c, g - 400 * k); ctx.rotate(t * 0.25); for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); poly(ctx, [[0, 0], [-150, -1500], [150, -1500]], on ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.1)"); } ctx.restore();
    if (on) { star(ctx, c, g - 380 * k, (tall ? 480 : 430) * spring(t, 3.75, 9, 0.3), "#fff3dc", 0, 5, 0.62); P(`M0 ${g - 20} L${W} ${g - 20} L${W} ${H} L0 ${H}Z`, "#ff9fb8"); ctx.fillStyle = "#f2809f"; ctx.beginPath(); ctx.ellipse(c, g, 320 * k, 34, 0, 0, 7); ctx.fill(); } else glow(ctx, c, g - 400 * k, 640 * k, "255,230,250", 0.95);
    const n = 150, turns = on ? 0 : 3.4, rib = (front, R, h0, dir, c1, c2, seed) => { for (let i = 0; i < n; i++) { const f = (j) => { const u = j / n, a = dir * (u * turns * 6.283 + t * 6 + seed), r = R * (0.72 + 0.5 * Math.sin(u * 3.1)); return [c + Math.cos(a) * r, g + 40 - u * h0 + Math.sin(a) * r * 0.24, Math.sin(a)]; }, a = f(i), b = f(i + 1.25); if (a[2] > 0 !== front) continue; const w = 58 * Math.min(1, i / 16, (n - i) / 16); poly(ctx, [[a[0], a[1]], [b[0], b[1]], [b[0], b[1] + w], [a[0], a[1] + w]], front ? c1 : c2); } };
    if (!on) { const h = 860 * k; rib(false, 330, h, 1, "#ffc64a", "#d98a2a", 0); rib(false, 400, h, 1, "#7df0e0", "#2f9fa0", 3); ctx.save(); ctx.shadowColor = "#fff"; ctx.shadowBlur = 50; put(() => person(ctx, P, t, "light"), 1 - 0.1 * Math.abs(Math.sin(t * 4))); ctx.restore(); rib(true, 330, h, 1, "#ffc64a", "#d98a2a", 0); rib(true, 400, h, 1, "#7df0e0", "#2f9fa0", 3); }
    else put(() => person(ctx, P, t, "stage"));
    for (let i = 0; i < 26; i++) { const a = rand(i) * 6.28 + t * (on ? 0.2 : 1.1), r = (tall ? 420 : 520) + rand(i * 3) * 420, y = g - 420 * k + Math.sin(a) * r * 0.62; if (on && (y < H * 0.24 || y > g - 30)) continue; star(ctx, c + Math.cos(a) * r, y, 12 + rand(i * 5) * 24, on ? ["#f2497a", "#ffb02e", "#2b9c97"][i % 3] : "#fff3c4", t + i); }
  },
});
const sky2 = (ctx, x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, "#1d2654"); g.addColorStop(1, "#6a78b8"); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); };
