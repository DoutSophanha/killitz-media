// A dark desk, one lamp, one file. The marker finds the words, and the red pen finds the missing piece.
import { dot, glow, poly, rand, span, story, tune } from "../../kit/story.js";
import { box } from "../../kit/util.js";
import { calm, dust, fly, marker, page, pool, ring, rows } from "../../kit/doc.js";
import { news, show } from "../../kit/paper.js";

export default story({
  line: "Every file has a secret.", accent: "#ffd257", bpm: 84, poster: 2.5,
  music: (m, s) => { tune(m, { mood: "tense", key: 40, scale: "minor" }); m.paper(s(0.1), 1); m.boom(s(1.2), 0.7); m.click(s(1.6), 1); m.boom(s(3), 0.9); m.rise(s(0.4), s(1.2), 0.5); },
  scene: ({ W, H, tall }) => {
    const file = page(760, 1000, (x) => {
      rows(x, ["CASE 07"], -310, -380, 84, { family: "Geist", weight: 800, track: -0.04 }); rows(x, ["The missing slice"], -310, -318, 40, { ink: "#8a7f6c" }); x.fillStyle = "#26221d"; x.fillRect(-310, -286, 620, 4);
      rows(x, ["The cake came at six. At seven, one", "piece was gone. Nobody saw a thing,", "but the kitchen light was still on,", "and there was sugar on the piano."], -310, -214, 37);
      x.save(); x.translate(0, 150); news(x, 620, 260, 17, "rgba(38,34,29,.42)", 3); x.restore(); x.save(); x.translate(190, 370); x.rotate(-0.16); x.strokeStyle = "rgba(200,50,40,.75)"; x.lineWidth = 8; x.strokeRect(-150, -46, 300, 92); rows(x, ["OPEN"], -98, 24, 70, { ink: "rgba(200,50,40,.75)", family: "Geist", weight: 800, track: 0.06 }); x.restore();
    });
    const back = page(860, 1090, (x) => { x.fillStyle = "rgba(90,55,20,.18)"; x.fillRect(-430, -545, 860, 60); }, { color: "#c79b62", n: 4 });
    const photo = page(520, 600, (x) => {
      x.save(); x.translate(0, -36); x.beginPath(); x.rect(-230, -230, 460, 440); x.clip(); x.fillStyle = "#575049"; x.fillRect(-230, -230, 460, 440); x.fillStyle = "#3b352f"; x.fillRect(-230, 70, 460, 140);
      x.fillStyle = "#cfc6b6"; x.beginPath(); x.ellipse(0, 110, 190, 46, 0, 0, 7); x.fill(); x.fillStyle = "#8d7f70"; x.beginPath(); x.ellipse(0, 80, 145, 38, 0, 0, 7); x.fill(); x.fillRect(-145, -30, 290, 110); x.fillStyle = "#f1e9da"; x.beginPath(); x.ellipse(0, -30, 145, 40, 0, 0, 7); x.fill(); x.fillRect(-145, -32, 290, 26); for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(-128 + i * 32, -4, 17, 0, 7); x.fill(); }
      poly(x, [[4, -24], [128, -8], [84, 14], [40, 20]], "#4b413a"); poly(x, [[40, 18], [84, 12], [86, 110], [42, 118]], "#5d5046"); poly(x, [[84, 12], [130, -8], [130, 88], [86, 110]], "#6f6054"); for (const [a, b] of [[-90, -46], [-40, -54], [-64, -26]]) dot(x, a, b, 13, "#a33"); x.restore();
      rows(x, ["6:58, kitchen"], -218, 252, 40, { ink: "#4a433a" });
    }, { color: "#faf6ec", n: 7 });
    const note = page(400, 260, (x) => rows(x, ["Ask the", "piano player!"], -160, -24, 52, { ink: "#2d3f8f" }), { color: "#ffe38a", n: 9 });
    return (ctx, t) => {
      ctx.fillStyle = "#3a281b"; ctx.fillRect(0, 0, W, H); const sway = Math.sin(t * 1.7) * Math.exp(-t * 0.35) * 120;
      ctx.save(); fly(ctx, W, H, t, tall ? [[0, 0, 60, 0.98, -0.1], [1.2, -250, -150, 1.42, 0.02], [2.5, -210, -130, 1.5, 0], [3.3, 420, -110, 1.62, -0.05], [3.9, 420, -110, 1.66, -0.05], [4.8, 60, -10, 0.84, 0.02], [6, 60, -10, 0.87, 0.02]] : [[0, 60, 0, 0.92, -0.08], [1.2, -290, -140, 1.9, 0.02], [2.5, -240, -120, 2, 0], [3.3, 440, -120, 1.9, -0.05], [3.9, 440, -120, 1.95, -0.05], [4.8, 60, -170, 1, 0.01], [6, 60, -170, 1.05, 0.01]]);
      for (let i = -14; i < 15; i++) { ctx.fillStyle = `rgba(0,0,0,${0.06 + rand(i + 40) * 0.14})`; ctx.fillRect(-2200, i * 120, 4400, 5 + rand(i * 3 + 50) * 50); }
      show(ctx, back, -330, 10, -0.035); show(ctx, file, -300, 0, 0.01); ctx.save(); ctx.translate(-300, 0); ctx.rotate(0.01); marker(ctx, -248, -115, 480, 46, span(t, 1.5, 2.2)); marker(ctx, -310, -60, 594, 46, span(t, 2.2, 2.7)); ctx.restore();
      show(ctx, note, 470, 400, -0.07); show(ctx, photo, 430, -110, 0.07); ring(ctx, 505, -90, 96, 104, span(t, 3.15, 3.6));
      ctx.save(); ctx.translate(40, 560); ctx.rotate(-0.5); box(ctx, -210, -16, 420, 32, 16, "#1c1a20"); box(ctx, 120, -16, 60, 32, 4, "#e0372b"); ctx.restore(); ctx.restore();
      glow(ctx, W * 0.5 + sway, H * 0.52, H * 0.75, "255,196,110", 0.2); pool(ctx, W, H, W * 0.5 + sway, H * 0.53, Math.max(W, H) * 0.62, 0.95); dust(ctx, W, H, t, 46); calm(ctx, W, H, span(t, 3.6, 4.2));
    };
  },
});
