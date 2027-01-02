// A quiet train crosses a shallow sea at dusk. Nobody talks. Nothing happens, and that is the point.
import { corners, dot, ease, glow, home, mix, puff, rand, ridge, span, story, tree, tune } from "../../kit/story.js";

export default story({
  line: "Take the quiet way.", bpm: 72, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "calm", key: 48, scale: "dream" }); m.every(0, m.beats, 1, (b) => { m.brush(b, 0.5); m.brush(b + 0.2, 0.35); }); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const hz = tall ? 1010 : 640;
    const above = (x) => { const g = x.createLinearGradient(0, 0, 0, hz); [[0, "#3f5fa8"], [0.45, "#b48fc4"], [0.78, "#ffb08c"], [1, "#ffe0a6"]].forEach(([a, c]) => g.addColorStop(a, c)); x.fillStyle = g; x.fillRect(0, 0, W, hz + 2); glow(x, W * 0.66, hz - 50, 560, "255,225,160", 0.9); dot(x, W * 0.66, hz - 50, 74, "#fff3cf");
      for (const [a, b, q, c] of [[0.15, 380, 260, "rgba(255,214,200,.75)"], [0.5, 470, 340, "rgba(255,226,206,.7)"], [0.86, 330, 300, "rgba(240,196,210,.7)"], [0.3, 210, 200, "rgba(255,232,214,.6)"]]) puff(x, W * a - t * 12, hz - b * (tall ? 1.3 : 0.85), q, c);
      ridge(x, W, H, hz - 8, 46, "#9a84b4", 3, t * 20, 400); x.fillStyle = "#6a5c96"; const isle = ((W * 1.2 - t * 90) % (W * 1.6)); x.beginPath(); x.ellipse(isle, hz + 4, 190, 54, 0, Math.PI, 0); x.fill(); home(x, isle - 30, hz - 40, 90, 66, { wall: "#6a5c96", roof: "#544880", glass: "#ffd98a", door: "#544880", lit: 1 }); tree(x, isle + 70, hz - 30, 170, "#544880", "#544880");
      for (let i = -1; i < 9; i++) { const q = ((i * 300 - t * 520) % 2700 + 2700) % 2700 - 300; x.fillStyle = "#4b4274"; x.fillRect(q, hz - 250, 9, 270); x.fillRect(q - 30, hz - 232, 69, 8); } x.strokeStyle = "#4b4274"; x.lineWidth = 3; x.beginPath(); x.moveTo(0, hz - 232); x.lineTo(W, hz - 232); x.stroke(); };
    const train = (x) => { const k = tall ? 1.02 : 1.12, off = mix(W * 1.1, tall ? -40 : W * 0.13, ease.out(span(t, -0.4, 4.6))); x.save(); x.translate(off, hz + 70 + Math.sin(t * 9) * 1.5); x.scale(k, k);
      for (let c = 0; c < 3; c++) { x.save(); x.translate(c * 690, 0); x.fillStyle = "#d8553f"; x.beginPath(); x.roundRect(0, -190, 672, 176, [c ? 14 : 60, 14, 10, 10]); x.fill(); x.fillStyle = "#f6e6c8"; x.fillRect(4, -86, 664, 26); x.fillStyle = "#6e2f3a"; x.beginPath(); x.roundRect(20, -204, 632, 18, 8); x.fill(); for (let i = 0; i < 6; i++) { const wx = 48 + i * 102; x.fillStyle = "#ffe7ae"; x.beginPath(); x.roundRect(wx, -166, 78, 66, 10); x.fill(); if ((i + c * 2) % 3 === 1) { x.fillStyle = "#5a4478"; x.beginPath(); x.arc(wx + 40, -130, 15, 0, 7); x.fill(); x.beginPath(); x.roundRect(wx + 18, -116, 44, 20, [14, 14, 0, 0]); x.fill(); } } x.fillStyle = "#3a2a4c"; x.fillRect(30, -14, 612, 14); x.restore(); } x.restore(); };
    above(ctx); train(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(0, hz + 70, W, H); ctx.clip(); ctx.translate(0, (hz + 70) * 2); ctx.scale(1, -1); above(ctx); train(ctx); ctx.restore();
    const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, "rgba(90,110,190,.16)"); g.addColorStop(1, "rgba(38,44,110,.8)"); ctx.fillStyle = g; ctx.fillRect(0, hz + 70, W, H); ctx.fillStyle = "rgba(255,240,215,.5)"; for (let i = 0; i < 60; i++) { const z = rand(i * 3), y = hz + 84 + z * z * (H - hz - 90), w = 30 + z * 190; ctx.globalAlpha = 0.2 + 0.25 * Math.sin(t * 2 + i); ctx.fillRect((((rand(i) * (W + 400) - t * (60 + z * 300)) % (W + 400)) + W + 400) % (W + 400) - 200, y, w, 2 + z * 3); } ctx.globalAlpha = 1;
    corners(ctx, W, H, 0.3, "40,20,70");
  },
});
