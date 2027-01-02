// One head in profile, and a whole world moving inside it.
import { blink, dot, ease, glow, mix, poly, ridge, sky, span, story, towers, tree, tune } from "../../kit/story.js";

export default story({
  line: "You are where you have been.", ink: "#20242c", logo: "#fff", glowing: false, bpm: 88, poster: 3, grain: 0.02,
  music: (m) => tune(m, { mood: "night", key: 45, scale: "minor" }),
  scene: ({ W, H, tall }) => {
    const k = tall ? 1.02 : 0.9, cx = W / 2, cy = tall ? 1000 : 640;
    const head = new Path2D("M-60 -420C-250 -420 -330 -270 -310 -110C-300 -20 -250 30 -235 100C-225 170 -250 260 -330 330L-420 380L-420 620L330 620L330 430C290 400 205 395 170 340C150 305 165 275 215 272C262 270 285 250 280 210C278 190 268 182 272 168C276 156 290 150 288 132C286 118 272 112 276 98C280 84 318 78 322 54C326 28 268 -40 262 -90C258 -140 282 -170 266 -230C240 -350 110 -420 -60 -420Z");
    const shots = [
      (x, t) => { sky(x, W, H, "#ff9a5c", "#ffd08a", "#ffe9c2"); dot(x, cx - 40, cy - 110, 110, "#fff4d0"); ridge(x, W, H, cy + 120, 120, "#b5527a", 2, t * 60); ridge(x, W, H, cy + 220, 90, "#6d2f63", 4, t * 110); ridge(x, W, H, cy + 340, 60, "#35194a", 6, t * 190); for (let i = 0; i < 9; i++) tree(x, ((i * 190 - t * 190 + 3800) % 1900) + cx - 950, cy + 340, 190, "#35194a", "#35194a", "pine"); },
      (x, t) => { sky(x, W, H, "#101a44", "#35357c", "#d4608a"); towers(x, W, H, { color: "#232a66", n: 3, min: H * 0.4, max: H * 0.62, wide: 120, shift: t * 50, light: "#ffcf7a", on: 0.35 }); towers(x, W, H, { color: "#0f1440", n: 6, min: H * 0.2, max: H * 0.46, wide: 160, shift: t * 120, light: "#7fe0ff", on: 0.3, cell: 34 }); for (let i = 0; i < 5; i++) { glow(x, ((i * 300 + t * 420) % 1700) + cx - 800, cy + 300, 70, "255,220,150", 1); } },
      (x, t) => { sky(x, W, H, "#0c6f9c", "#2fa6c4", "#a6e6dc"); for (let r = 0; r < 7; r++) { ridge(x, W, H, cy - 130 + r * 95, 30 + r * 7, ["#8fdcd8", "#5cc2cf", "#3aa6c4", "#2489b4", "#176c9c", "#0f5384", "#0a3c68"][r], r, t * (90 + r * 45) * (r % 2 ? 1 : -1), 210); } const a = cx - 40 + Math.sin(t) * 60, y = cy - 120 + Math.sin(t * 2.4) * 16; x.save(); x.translate(a, y); x.rotate(Math.sin(t * 2.4) * 0.1); poly(x, [[-80, 0], [80, 0], [50, 44], [-50, 44]], "#fff"); poly(x, [[0, -10], [0, -170], [84, -20]], "#ff6a4d"); x.restore(); },
    ];
    return (ctx, t) => {
      const look = Math.sin(t * 0.6) * 8;
      sky(ctx, W, H, "#f4efe6", "#e9e2d5"); glow(ctx, cx + 200, cy - 200, 700, "255,255,255", 0.9);
      ctx.translate(cx - 20 + look, cy); ctx.scale(k, k); ctx.save(); ctx.clip(head); ctx.scale(1 / k, 1 / k); ctx.translate(-cx, -cy);
      const at = [0, 1.45, 2.8], i = at.findLastIndex((a) => t >= a); shots[i](ctx, t);
      if (i < 2) { const q = ease.inOut(span(t, at[i + 1] - 0.55, at[i + 1])); if (q > 0) { ctx.save(); ctx.beginPath(); ctx.arc(cx + 60, cy - 60, q * 900, 0, 7); ctx.clip(); shots[i + 1](ctx, t); ctx.restore(); } }
      ctx.restore(); ctx.save(); ctx.clip(head); ctx.strokeStyle = "rgba(20,20,40,.35)"; ctx.lineWidth = 46; ctx.filter = "blur(18px)"; ctx.stroke(head); ctx.restore();
      ctx.strokeStyle = "#20242c"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); const lid = blink(t, 1); ctx.moveTo(178, -62); ctx.quadraticCurveTo(205, mix(-84, -56, lid), 236, -60); ctx.stroke(); dot(ctx, 214, -58, 10 * (1 - lid), "#20242c"); ctx.beginPath(); ctx.moveTo(160, -128); ctx.quadraticCurveTo(200, -152, 244, -132); ctx.stroke(); ctx.beginPath(); ctx.moveTo(222, 158); ctx.quadraticCurveTo(250, 166, 272, 152); ctx.stroke();
    };
  },
});
