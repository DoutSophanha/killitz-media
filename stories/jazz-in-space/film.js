// A cool pilot, flat colors, hard black shadows. Space has a slow beat.
import { dot, ease, line, mix, poly, rand, span, story, tune, walker } from "../../kit/story.js";

const INK = "#17111f", CREAM = "#fbecd0", RED = "#e2402f", GOLD = "#f4b02f", TEAL = "#12636b";
const ship = (ctx, P, flame) => {
  if (flame) for (const [l, c] of [[190 + flame * 40, GOLD], [110 + flame * 26, CREAM]]) poly(ctx, [[-196, -26], [-196 - l, 2], [-196, 30]], c);
  P("M-190 -34 L-262 -150 L-170 -150 L-70 -52Z", RED); P("M-206 -44 C-120 -84 40 -92 130 -62 C210 -38 262 -6 286 16 C200 52 -80 66 -206 42Z", CREAM); P("M-206 6 C-60 26 150 30 286 16 C200 52 -80 66 -206 42Z", INK);
  P("M34 -80 C64 -128 150 -116 176 -44 C130 -62 80 -74 34 -80Z", TEAL); P("M60 -84 C80 -108 110 -110 130 -98 L96 -72Z", CREAM); P("M-120 18 L-10 20 L-110 104 L-196 104Z", RED); P("M-120 18 L-60 19 L-150 104 L-196 104Z", INK); for (const x of [-150, -118, -86]) dot(ctx, x, -24, 9, RED);
};
export default story({
  line: "Take the long way home.", ink: CREAM, bpm: 112, poster: 0.9, glowing: false,
  music: (m, s) => { tune(m, { mood: "groove", key: 41, scale: "minor" }); m.every(0, m.beats, 1, (b, i) => m.bass(b, [29, 32, 34, 36][i % 4], 0.5, 0.9)); m.whoosh(s(1.9), 0.5, 0.6); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const P = (d, c) => { ctx.fillStyle = c; ctx.fill(new Path2D(d)); }, fill = (c) => { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); }, at = (x, y, k, r, f) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(k, k); f(); ctx.restore(); };
    if (t < 1.95) {
      const q = ease.soft(span(t, 0, 0.6)); fill(GOLD); ctx.fillStyle = RED; ctx.fillRect(W * (tall ? 0 : 0.56), tall ? H * 0.5 : 0, W, H); ctx.fillStyle = INK; if (tall) ctx.fillRect(0, H * 0.5 - 12, W * q, 24); else ctx.fillRect(W * 0.56 - 12, 0, 24, H * q);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = i === 2 ? CREAM : INK; ctx.fillRect(mix(-900, 0, ease.out(span(t, i * 0.08, 0.7 + i * 0.08))), H * 0.12 + i * 34, W * (0.24 - i * 0.035), 14); }
      at(W * (tall ? 0.5 : 0.56) + Math.sin(t) * 8, H * (tall ? 0.52 : 0.47), tall ? 1.32 : 1.18, Math.sin(t * 2.6) * 0.02, () => {
        for (let i = 0; i < 15; i++) { const a = 2.7 + i * 0.27; dot(ctx, Math.cos(a) * 158, -70 + Math.sin(a) * 150, 78, INK); } dot(ctx, 0, -110, 170, INK);
        P(`M130 290 C260 ${250 + Math.sin(t * 5) * 20} 380 ${330 + Math.sin(t * 5 + 1) * 24} 520 ${240 + Math.sin(t * 5 + 2) * 30} L540 ${330 + Math.sin(t * 5 + 2) * 30} C400 420 270 350 120 360Z`, CREAM);
        P("M-430 760 C-420 400 -240 300 -90 262 L90 262 C240 300 420 400 430 760Z", TEAL); P("M30 262 L90 262 C240 300 420 400 430 760 L60 760Z", INK); P("M-300 372 L-250 348 L-190 760 L-260 760Z", CREAM);
        P("M-66 120 L66 120 L80 290 L-80 290Z", "#a85f3c"); P("M-4 120 L66 120 L80 290 L0 290Z", INK); P("M-170 250 C-100 196 100 196 170 250 C190 330 110 366 0 366 C-110 366 -190 330 -170 250Z", CREAM); P("M20 216 C90 212 140 226 170 250 C190 330 110 366 10 366 L46 300Z", "#c9a98a");
        dot(ctx, -138, 0, 30, "#c97b4a"); P("M-136 -100 C-142 60 -92 178 0 192 C92 178 142 60 136 -100 C110 -190 -110 -190 -136 -100Z", "#c97b4a"); P("M8 -170 C90 -170 130 -130 136 -100 C142 60 92 178 0 192 L16 128 L40 78 L12 40Z", INK); P("M-136 -84 C-120 -160 -60 -176 0 -140 C60 -176 120 -160 136 -84 C150 -220 -150 -220 -136 -84Z", INK);
        ctx.fillStyle = INK; ctx.fillRect(-146, -42, 292, 34); for (const x of [-64, 64]) { dot(ctx, x, -20, 68, CREAM); dot(ctx, x, -20, 54, TEAL); ctx.save(); ctx.beginPath(); ctx.arc(x, -20, 54, 0, 7); ctx.clip(); poly(ctx, [[x - 50, 40], [x + 10, -90], [x + 38, -90], [x - 20, 40]], "#7fd0c8"); ctx.restore(); }
        line(ctx, [[-44, 126], [-6, 132], [26, 120]], "#5a2618", 9);
      });
    } else if (t < 3.8) {
      fill(INK); for (let i = 0; i < 46; i++) dot(ctx, rand(i) * W, rand(i * 3.1) * H, 2 + rand(i * 7) * 4, CREAM); const u = span(t, 1.95, 3.8), x = W * (tall ? 0.62 : 0.72), y = H * (tall ? 0.36 : 0.46), r = tall ? 430 : 400;
      const ring = (a, b) => { ctx.strokeStyle = GOLD; ctx.lineWidth = 46; ctx.beginPath(); ctx.ellipse(x, y, r * 1.55, r * 0.34, -0.3, a, b); ctx.stroke(); ctx.strokeStyle = CREAM; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(x, y, r * 1.72, r * 0.4, -0.3, a, b); ctx.stroke(); };
      ring(Math.PI, 7); dot(ctx, x, y, r, RED); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.rotate(-0.06); ctx.fillStyle = "#f2683a"; ctx.fillRect(x - r - 80, y - 210, r * 3, 70); ctx.fillRect(x - r - 80, y - 90, r * 3, 26); ctx.rotate(0.06); ctx.beginPath(); ctx.arc(x + r * 0.5, y + r * 0.34, r * 1.06, 0, 7); ctx.rect(x + r * 2, y - r * 2, -r * 4, r * 4); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.clip(); const q = new Path2D(); q.rect(x - r * 2, y - r * 2, r * 4, r * 4); q.moveTo(x + r * 0.7, y - r * 0.26); q.arc(x - r * 0.36, y - r * 0.26, r * 1.06, 0, 7); ctx.fillStyle = "#8c1d22"; ctx.fill(q, "evenodd"); ctx.restore(); ring(0, Math.PI);
      const sx = mix(W * 0.12, W * (tall ? 0.72 : 0.56), u), sy = mix(H * 0.86, H * (tall ? 0.6 : 0.5), u); poly(ctx, [[sx - 130, sy + 20], [sx - 1700, sy + 500], [sx - 1700, sy + 540], [sx - 130, sy + 56]], TEAL); at(sx, sy, tall ? 1.05 : 1.15, -0.28, () => ship(ctx, P, 0.5 + 0.5 * Math.sin(t * 40)));
    } else {
      fill(TEAL); for (let i = 0; i < 30; i++) dot(ctx, rand(i) * W, rand(i * 3.1) * H * 0.7, 2 + rand(i * 7) * 3, CREAM); const g = tall ? 1340 : 860, r = tall ? 430 : 350, cx = W * 0.5; dot(ctx, cx, g - r * 0.72, r, RED); dot(ctx, cx, g - r * 0.72, r * 0.84, "#f2683a"); dot(ctx, cx, g - r * 0.72, r * 0.64, GOLD);
      P(`M0 ${g + 10} C${W * 0.2} ${g - 50} ${W * 0.3} ${g + 24} ${W * 0.5} ${g} S${W * 0.8} ${g - 40} ${W} ${g + 20} L${W} ${H} L0 ${H}Z`, INK);
      const k = tall ? 0.95 : 1.05; for (const x of [-120, 110]) line(ctx, [[cx + (tall ? 130 : 190) + x * k, g - 70], [cx + (tall ? 130 : 190) + x * k * 1.2, g + 4]], INK, 14); at(cx + (tall ? 130 : 190), g - 130 * k, k, -0.02, () => ship(ctx, P, 0));
      const px = cx - (tall ? 250 : 230), h = 300, b = Math.sin(t * 5.8) * 0.03; walker(ctx, px, g + 6, h, { stand: true, lean: -0.1 + b, coat: TEAL, pants: INK, skin: "#c97b4a", hair: INK, shoes: RED, hand: [20, -84], hand2: [28, -88], hat: (c) => { for (let i = 0; i < 8; i++) dot(c, -3 + Math.cos(2.6 + i * 0.5) * 9, -97 + Math.sin(2.6 + i * 0.5) * 9, 6.4, INK); dot(c, 6, -93, 4, CREAM); c.strokeStyle = RED; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.moveTo(-6, -81); c.lineTo(6, -81); c.stroke(); c.strokeStyle = CREAM; c.lineWidth = 2.6; c.beginPath(); c.moveTo(11, -88); c.lineTo(38, -95); c.stroke(); poly(c, [[36, -96.5], [47, -105], [50, -92], [37, -93]], CREAM); } });
      for (let i = 0; i < 3; i++) { const q = (t * 0.45 + i / 3) % 1; ctx.globalAlpha = 1 - q; const nx = px + 160 + q * 150, ny = g - 330 - q * 130 + Math.sin(q * 9) * 14; dot(ctx, nx, ny, 12, CREAM); line(ctx, [[nx + 10, ny], [nx + 10, ny - 44], [nx + 30, ny - 34]], CREAM, 5); } ctx.globalAlpha = 1;
    }
  },
});
