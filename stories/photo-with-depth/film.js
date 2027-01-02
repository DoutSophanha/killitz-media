// An old photo gets depth: every layer moves at its own speed, and we go inside.
import { corners, dot, ease, glow, home, mix, poly, rand, ridge, sky, span, story, tree, tune, walker } from "../../kit/story.js";
import { calm, dust } from "../../kit/doc.js";
import { grain, overlay } from "../../kit/paper.js";

export default story({
  line: "One photo. A whole life.", ink: "#fff4dd", bpm: 72, poster: 2.6,
  music: (m, s) => { tune(m, { mood: "calm", key: 45, scale: "major" }); m.click(s(0.25), 1); m.pad(0, [45, 52, 57], 6, 0.6, 500); },
  scene: ({ W, H, tall }) => {
    const g = grain(W, H, 70);
    return (ctx, t) => {
      const go = ease.inOut(span(t, 0.5, 4.2)), z = (d) => 1 + go * d, pan = mix(-1, 1, ease.inOut(span(t, 0, 5.5))), fw = tall ? 820 : 1180, fh = tall ? 1040 : 760, fx = W / 2, fy = H * 0.52, open = ease.inOut(span(t, 0.9, 2.9)), layer = (d, f) => { ctx.save(); ctx.translate(fx, fy + 120); ctx.scale(z(d), z(d)); ctx.translate(-fx - pan * d * 130, -fy - 120); f(); ctx.restore(); };
      ctx.fillStyle = "#5b4230"; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { ctx.fillStyle = `rgba(30,15,5,${rand(i) * 0.25})`; ctx.fillRect(0, i * (H / 30), W, 4 + rand(i * 3) * 30); }
      const cw = mix(fw, W * 1.3, open), ch = mix(fh, H * 1.3, open); ctx.save(); ctx.translate(fx, fy); ctx.rotate(-0.03 * (1 - open)); ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 70; ctx.shadowOffsetY = 30; ctx.fillStyle = "#f5ecd9"; ctx.fillRect(-cw / 2 - 44, -ch / 2 - 44, cw + 88, ch + 130); ctx.shadowColor = "transparent"; ctx.beginPath(); ctx.rect(-cw / 2, -ch / 2, cw, ch); ctx.clip(); ctx.rotate(0.03 * (1 - open)); ctx.translate(-fx, -fy);
      const k = mix(tall ? 0.94 : 0.84, 1, open); ctx.translate(fx, fy); ctx.scale(k, k); ctx.translate(-fx, -fy); const b = H * 0.74; sky(ctx, W, H, "#b79e7c", "#e6d3b0", "#f3e6c8"); ctx.fillRect(-W, -H, W * 3, H); sky(ctx, W, H, "#b79e7c", "#e6d3b0", "#f3e6c8");
      layer(0.06, () => { glow(ctx, W * 0.66, H * 0.36, 480, "255,246,220", 0.9); ctx.save(); ctx.translate(-W * 0.3, 0); ridge(ctx, W * 1.6, H * 1.4, H * 0.5, 130, "#b99f7b", 3); ctx.restore(); }); layer(0.14, () => { ctx.save(); ctx.translate(-W * 0.3, 0); ridge(ctx, W * 1.6, H * 1.4, H * 0.6, 70, "#9c8160", 6); ctx.restore(); });
      layer(0.28, () => { ctx.fillStyle = "#7d644a"; ctx.fillRect(-W, b - 70, W * 3, H); for (let i = -2; i < (tall ? 5 : 8); i++) { const x = (tall ? 120 : 130) + i * 285; home(ctx, x, b - 50, 200, 170 + rand(i + 9) * 70, { wall: i % 2 ? "#c9b08a" : "#b99e78", roof: "#6a5039", glass: "#57422f", door: "#5a4331" }); } });
      layer(0.5, () => { ctx.fillStyle = "#a58a67"; ctx.fillRect(-W, b + 14, W * 3, H); for (const x of tall ? [60, 1010] : [180, 1650]) tree(ctx, x, b + 60, 470, "#6d5a41", "#4c3b2a"); });
      layer(0.85, () => { const x = W * 0.47, y = b + 150, s = tall ? 330 : 300; ctx.fillStyle = "rgba(60,40,25,.35)"; ctx.beginPath(); ctx.ellipse(x + 80, y + 4, 330, 20, 0, 0, 7); ctx.fill(); walker(ctx, x - 120, y, s, { stand: true, coat: "#4b3a2b", pants: "#3b2d22", skin: "#d8bd95", hair: "#33261c", shoes: "#2b2018", hand: [15, -52] }); walker(ctx, x + 10, y, s * 0.6, { stand: true, coat: "#ead9b6", pants: "#5d4936", skin: "#d8bd95", hair: "#4a382a", shoes: "#2b2018", dir: -1, hand: [13, -84] }); ctx.strokeStyle = "#33271d"; ctx.lineWidth = 10; for (const q of [190, 400]) { ctx.beginPath(); ctx.arc(x + q, y - 74, 72, 0, 7); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(x + 190, y - 74); ctx.lineTo(x + 250, y - 172); ctx.lineTo(x + 362, y - 172); ctx.lineTo(x + 290, y - 74); ctx.closePath(); ctx.moveTo(x + 400, y - 74); ctx.lineTo(x + 352, y - 210); ctx.lineTo(x + 318, y - 214); ctx.moveTo(x + 250, y - 172); ctx.lineTo(x + 242, y - 200); ctx.stroke(); ctx.fillStyle = "#33271d"; ctx.fillRect(x + 212, y - 212, 62, 15); });
      layer(1.7, () => { for (let i = 0; i < 60; i++) { const x = -300 + i * ((W + 600) / 60), h = 60 + rand(i) * 110; poly(ctx, [[x, H * 1.02], [x + 16, H * 1.02], [x + 8 + Math.sin(t * 1.5 + i) * 10, H * 1.02 - h]], "#3d3022"); } }); ctx.restore();
      overlay(ctx, g, 0.75); dust(ctx, W, H, t, 60, "255,240,205", 0.7); const leak = Math.sin(span(t, 1.6, 3.2) * Math.PI); glow(ctx, W * mix(-0.1, 1.1, span(t, 1.6, 3.2)), H * 0.2, H * 0.8, "255,150,60", leak * 0.5); if (t > 0.2 && t < 0.5) { ctx.fillStyle = `rgba(255,255,255,${1 - span(t, 0.22, 0.5)})`; ctx.fillRect(0, 0, W, H); } corners(ctx, W, H, 0.5, "40,20,5"); calm(ctx, W, H, span(t, 3.5, 4.2), "52,32,16", 0.85);
    };
  },
});
