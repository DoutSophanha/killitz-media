// Perfect symmetry. Everything in the picture is a mirror of itself, and things happen in pairs.
import { dot, ease, mix, move, poly, sky, span, story, tree, tune, walker } from "../../kit/story.js";

export default story({
  line: "Everything in its place.", ink: "#5a2436", bpm: 112, poster: 3.3,
  music: (m, s) => { tune(m, { mood: "play", key: 55 }); for (const a of [0.7, 1.2, 1.7]) m.pop(s(a), 0.7); m.bell(s(2.6), 86, 0.8); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    sky(ctx, W, H, "#f8d9c4", "#fbe7d3", "#f6cdb8");
    const cx = W / 2, zoom = mix(1, 1.09, ease.inOut(span(t, 0, 5))), base = tall ? 1500 : 980, k = tall ? 1 : 0.72;
    ctx.translate(cx, base); ctx.scale(zoom * k, zoom * k);
    for (const s of [-1, 1]) { ctx.save(); ctx.scale(s, 1); for (let i = 0; i < 4; i++) poly(ctx, [[260 + i * 250, 10], [470 + i * 270, -330 - (i % 2) * 190], [720 + i * 290, 10]], i % 2 ? "#dba3a0" : "#e6b8ae"); for (let i = 0; i < 6; i++) tree(ctx, 560 + i * 150, 4, 210 + (i % 2) * 60, i % 2 ? "#7f9c86" : "#93ad95", "#7c5a50", "pine"); ctx.restore(); }
    ctx.fillStyle = "#e9a9ac"; ctx.fillRect(-1900, 0, 3800, 600);
    ctx.fillStyle = "#f4c9c6"; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(110, 0); ctx.lineTo(420, 560); ctx.lineTo(-420, 560); ctx.fill();
    const wall = "#e58c98", dark = "#c96a7c", cream = "#fbe9d4", wing = (x, w, h) => { ctx.fillStyle = wall; ctx.fillRect(x - w / 2, -h, w, h); ctx.fillStyle = cream; ctx.fillRect(x - w / 2 - 12, -h - 16, w + 24, 22); ctx.fillStyle = dark; ctx.fillRect(x - w / 2, -h * 0.36, w, 8); };
    for (const s of [-1, 1]) { wing(s * 330, 260, 560); poly(ctx, [[s * 330 - 150, -576], [s * 330, -700], [s * 330 + 150, -576]], "#8a4a63"); }
    wing(0, 420, 720); poly(ctx, [[-225, -736], [-150, -850], [150, -850], [225, -736]], "#8a4a63");
    ctx.fillStyle = "#8a4a63"; ctx.fillRect(-3, -980, 6, 140); const wave = Math.sin(t * 5) * 8; for (const s of [-1, 1]) poly(ctx, [[0, -978], [s * 66, -962 + wave], [0, -940]], "#f2c14e");
    const pane = (x, y, at, w = 62, h = 92) => {
      const o = move(t, at, at + 0.45, ease.inOut); ctx.fillStyle = cream; ctx.beginPath(); ctx.roundRect(x - w / 2 - 8, y - h - 8, w + 16, h + 16, [w / 2, w / 2, 4, 4]); ctx.fill();
      ctx.fillStyle = o > 0.1 ? "#ffd98a" : "#7d5a78"; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h, w, h, [w / 2, w / 2, 0, 0]); ctx.fill();
      for (const s of [-1, 1]) { const q = (w / 2) * (1 - o * 0.82); ctx.fillStyle = "#b8d0c4"; ctx.fillRect(s < 0 ? x - w / 2 : x + w / 2 - q, y - h + 20, q, h - 20); }
      if (o > 0.6) { const up = move(t, at + 0.4, at + 0.9); dot(ctx, x, y - 26 * up, 17, "#e5ad8b"); ctx.fillStyle = "#6d3b57"; ctx.fillRect(x - 17, y - 54 * up, 34, 15 * up); }
    };
    for (const s of [-1, 1]) for (let r = 0; r < 3; r++) for (const [i, x] of [270, 390].entries()) pane(s * x, -250 - r * 110 + (r ? -10 : 0), 0.5 + r * 0.5 + i * 0.16, 52, 76);
    for (const s of [-1, 1]) for (let r = 0; r < 2; r++) pane(s * 130, -350 - r * 170, 0.9 + r * 0.5);
    ctx.fillStyle = cream; ctx.fillRect(-50, -640, 100, 430); ctx.fillStyle = "#a55067"; ctx.fillRect(-40, -630, 80, 420);
    const lift = -215 - 320 * ease.inOut(span(t, 0.6, 2.7)); ctx.fillStyle = "#f2c14e"; ctx.fillRect(-36, lift - 90, 72, 90); dot(ctx, 0, lift - 42, 13, "#e5ad8b"); ctx.fillStyle = "#7c3654"; ctx.fillRect(-14, lift - 30, 28, 30); ctx.fillRect(-14, lift - 62, 28, 10);
    ctx.strokeStyle = "#fbe9d4"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -630); ctx.lineTo(0, lift - 90); ctx.stroke();
    const open = move(t, 2.5, 3.2, ease.inOut); ctx.fillStyle = "#ffe3a8"; ctx.fillRect(-60, -170, 120, 170);
    for (const s of [-1, 1]) { ctx.fillStyle = "#7c3654"; const q = 60 * (1 - open * 0.8); ctx.fillRect(s < 0 ? -60 : 60 - q, -170, q, 170); }
    ctx.fillStyle = "#fbe9d4"; ctx.beginPath(); ctx.roundRect(-150, -208, 300, 40, 8); ctx.fill();
    for (const s of [-1, 1]) { const out = move(t, 2.9, 4.3, ease.soft); ctx.save(); ctx.translate(s * (40 + out * 150), out * 110); walker(ctx, 0, 0, 118 + out * 40, { dir: s, k: t * 1.2, stand: t > 4.3, coat: "#7c3654", pants: "#5a2436", hat: (c) => { c.fillStyle = "#7c3654"; c.fillRect(-9, -107, 18, 10); } }); ctx.restore(); ctx.save(); ctx.scale(s, 1); tree(ctx, 200, 20, 170, "#8fb08f", "#8a4a63"); ctx.restore(); }
  },
});
