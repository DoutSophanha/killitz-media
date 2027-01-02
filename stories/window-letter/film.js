// Two windows, one street, one paper plane. Black and white, with one red thing.
import { dot, ease, mix, poly, puff, rand, sky, span, story, tune } from "../../kit/story.js";
import { grain, lay, overlay, piece, rect, show, step, torn } from "../../kit/paper.js";

const INK = "#23252c", RED = "#e8413a";
export default story({
  line: "Say it on paper.", ink: INK, accent: RED, glowing: false, bpm: 104, poster: 2.7, grain: 0.02,
  music: (m, s) => { tune(m, { mood: "calm", key: 55 }); m.paper(s(0.5), 1); m.whoosh(s(1.2), 0.8, 0.5); m.whoosh(s(2.2), 0.6, 0.5); m.bell(s(3.5), 88, 1); },
  scene: ({ W, H, tall }) => {
    const g = grain(W, H, 56), A = tall ? [225, 1130] : [330, 640], B = tall ? [W - 225, 800] : [W - 330, 560], bw = tall ? 400 : 560, wall = (c, n) => piece(bw + 90, H * 1.2, (x) => { const h = H * 1.1; lay(x, torn(rect(bw, h), n, 2, 14), c, { high: 1.2 }); x.fillStyle = "rgba(0,0,0,.05)"; for (let r = -h / 2 + 20; r < h / 2; r += 34) for (let i = 0; i < bw; i += 76) x.fillRect(-bw / 2 + i + ((r / 34) % 2 ? 38 : 0), r, 70, 28); }), L = wall("#d9d9d6", 2), Rr = wall("#c4c6c8", 5);
    const far = piece(W + 80, H, (x) => { for (let i = 0; i < 12; i++) { const h = 260 + rand(i) * (tall ? 700 : 420); lay(x, torn(rect(190, h), i, 2, 12), i % 2 ? "#eeeeeb" : "#e4e5e5", { high: 0.5 }); x.translate(0, 0); } }), towersP = Array.from({ length: 9 }, (_, i) => piece(230, 1100, (x) => { lay(x, torn(rect(170, 900), i, 2, 12), i % 2 ? "#f0f0ed" : "#e6e7e7", { high: 0.5 }); x.fillStyle = "rgba(40,44,54,.13)"; for (let a = -60; a < 60; a += 42) for (let b = -420; b < 400; b += 62) if (rand(i * 7 + a + b) > 0.35) x.fillRect(a, b, 22, 34); }));
    const pane = (x, px, py, lit) => { lay(x, torn(rect(300, 360, px, py), px, 1.5, 12), "#fbfaf6", { high: 0.5 }); x.fillStyle = lit ? "#f6e3b8" : "#7c818c"; x.fillRect(px - 126, py - 156, 252, 312); };
    const plane = (x, px, py, a, k, c = "#fff") => { x.save(); x.translate(px, py); x.rotate(a); x.scale(k, k); Object.assign(x, { shadowColor: "rgba(20,20,30,.3)", shadowBlur: 16, shadowOffsetY: 14 }); poly(x, [[70, 0], [-56, -34], [-30, 0]], c); x.shadowColor = "transparent"; poly(x, [[70, 0], [-30, 0], [-44, 30]], "#d5d6d8"); poly(x, [[70, 0], [-30, 0], [-36, 12]], RED); x.restore(); };
    const face = (x, px, py, s, k, o) => { x.save(); x.beginPath(); x.rect(px - 126, py - 156, 252, 312); x.clip(); x.translate(px + (o.in ?? 0), py + 156); x.scale(s, 1); lay(x, torn([[-84, 10], [-70, -96], [0, -118], [70, -96], [84, 10]], 3, 1, 12), o.coat, { high: 0.3 }); dot(x, 0, -150 - k * 4, 50, "#f0e9e2"); x.fillStyle = INK; x.beginPath(); x.arc(-4, -160 - k * 4, 54, 2.7, 6.3); x.quadraticCurveTo(20, -170, -50, -140); x.fill(); if (o.long) { x.beginPath(); x.roundRect(-62, -170 - k * 4, 34, 104, 16); x.fill(); } dot(x, 20, -150 - k * 4, 5, INK); x.strokeStyle = INK; x.lineWidth = 4; x.lineCap = "round"; x.beginPath(); x.arc(16, -136 - k * 4, 13, 0.3, 0.3 + 1.6 * o.smile); x.stroke(); dot(x, 34, -130 - k * 4, 9 * o.smile, "rgba(232,65,58,.4)"); x.restore(); };
    return (ctx, t0) => {
      const t = step(t0, 15); sky(ctx, W, H, "#f7f6f2", "#e9eaea"); towersP.forEach((p, i) => show(ctx, p, (i + 0.3) * (W / 8), H * 0.72 + rand(i) * 260 - (tall ? 100 : 0)));
      for (const q of [0, 1]) puff(ctx, W * (0.35 + q * 0.3) + t * 20, (tall ? 560 : 330) + q * 130, 90, "#fff");
      show(ctx, L, A[0] - (tall ? 30 : 50), H * 0.62); show(ctx, Rr, B[0] + (tall ? 30 : 50), H * (tall ? 0.56 : 0.6)); const lit = t > 3.4;
      for (const [x, y] of [[A[0], A[1] + 480], [B[0], B[1] + 480]]) pane(ctx, x, y, false); pane(ctx, ...A, true); pane(ctx, ...B, lit);
      const got = ease.out(span(t, 3.4, 3.9)), fling = span(t, 0.75, 0.95); face(ctx, ...A, 1, Math.sin(t * 3), { coat: INK, smile: 0.5 + 0.5 * span(t, 3.5, 4) }); face(ctx, ...B, -1, Math.sin(t * 3 + 1), { coat: RED, smile: got, long: true, in: mix(200, 0, ease.out(span(t, 2.7, 3.3))) });
      const P = (u) => { const a = u * Math.PI * 2, loop = Math.sin(span(u, 0.35, 0.72) * Math.PI), la = span(u, 0.35, 0.72) * Math.PI * 2; return [mix(A[0] + 168, B[0] - 168, u) + Math.sin(la) * 110 * loop, mix(A[1] + 60, B[1] + 60, u) - Math.sin(u * Math.PI) * (tall ? 150 : 130) + (1 - Math.cos(la)) * -70 * loop]; };
      const u = t < 0.9 ? 0 : mix(span(t, 0.9, 3.4), ease.soft(span(t, 0.9, 3.4)), 0.3), p = P(u), n = P(Math.min(1, u + 0.01)), m = P(Math.max(0, u - 0.01)); ctx.save(); ctx.strokeStyle = RED; ctx.globalAlpha = 0.55; ctx.lineWidth = 4; ctx.setLineDash([4, 16]); ctx.lineCap = "round"; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const [x, y] = P((u * i) / 40); ctx[i ? "lineTo" : "moveTo"](x, y); } if (u > 0.02) ctx.stroke(); ctx.restore();
      const pull = t < 0.75 ? Math.sin(span(t, 0.2, 0.75) * Math.PI) * -36 : 0; plane(ctx, p[0] + pull, p[1], u <= 0 || u >= 1 ? -0.15 : Math.atan2(n[1] - m[1], n[0] - m[0]), tall ? 1 : 1.1);
      if (t > 3.5) for (let i = 0; i < 2; i++) { const q = span(t, 3.5 + i * 0.3, 5 + i * 0.3), hx = B[0] - 60 + i * 70, hy = B[1] - 210 - q * 60, r = 17 * Math.min(1, q * 5); ctx.globalAlpha = 1 - q * 0.6; dot(ctx, hx - r * 0.8, hy, r, RED); dot(ctx, hx + r * 0.8, hy, r, RED); poly(ctx, [[hx - r * 1.65, hy + r * 0.55], [hx + r * 1.65, hy + r * 0.55], [hx, hy + r * 2.3]], RED); ctx.globalAlpha = 1; }
      overlay(ctx, g, 0.55);
    };
  },
});
