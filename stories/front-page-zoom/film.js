// A newspaper spins in, and the camera goes straight to the headline.
import { ease, glow, mix, span, story, tune } from "../../kit/story.js";
import { bars, calm, dust, fly, marker, page, rows } from "../../kit/doc.js";
import { grain, news, overlay, show, strip } from "../../kit/paper.js";
import { spring } from "../../kit/util.js";

export default story({
  line: "It made the front page.", accent: "#ffd257", bpm: 110, poster: 2.2,
  music: (m, s) => { tune(m, { mood: "epic", key: 43, scale: "minor" }); m.rise(s(0), s(0.9), 0.8); m.boom(s(0.95), 1); [2.3, 2.65, 3].forEach((a) => m.paper(s(a), 1)); m.boom(s(3.1), 0.8); },
  scene: ({ W, H, tall }) => {
    const front = (name, head, n, color) => page(1000, 1340, (x) => {
      rows(x, [name], -450, -560, 86, { weight: 600, track: -0.02 }); x.fillStyle = "#26221d"; x.fillRect(-450, -528, 900, 5); x.fillRect(-450, -516, 900, 2); rows(x, head, -450, -370, 150, { ink: "#191613", weight: 600, lead: 1, track: -0.045 });
      x.fillStyle = "#b9ae9a"; x.fillRect(-450, -150, 560, 420); x.save(); x.beginPath(); x.rect(-450, -150, 560, 420); x.clip(); x.fillStyle = "#8d8473"; x.beginPath(); x.moveTo(-450, 270); x.lineTo(-450, 120); x.lineTo(-300, -30); x.lineTo(-150, 90); x.lineTo(-40, 0); x.lineTo(110, 130); x.lineTo(110, 270); x.fill(); x.fillStyle = "#efe7d6"; x.fillRect(-450, 190, 560, 90); for (let i = 0; i < 46; i++) { x.beginPath(); x.arc(-450 + ((i * 97) % 560), -150 + ((i * 53) % 420), 4 + (i % 4) * 2, 0, 7); x.fill(); } x.fillStyle = "#4d463c"; x.fillRect(-250, 110, 130, 110); x.beginPath(); x.moveTo(-270, 114); x.lineTo(-185, 50); x.lineTo(-100, 114); x.fill(); x.restore();
      x.save(); x.translate(300, 60); news(x, 300, 420, 17, "rgba(38,34,29,.5)", n); x.restore(); x.save(); x.translate(0, 460); news(x, 900, 300, 17, "rgba(38,34,29,.5)", n + 4); x.restore();
    }, { color, n, rough: 1.2 });
    const main = front("The Morning Page", ["Snow falls", "in July"], 2, "#efe6d2"), others = [front("Town Paper", ["Nobody", "was ready"], 5, "#e9dfca"), front("Evening News", ["Children", "are happy"], 8, "#f3ecdc")], g = grain(W, H, 60), clips = ["all in one night", "the whole town", "white until Sunday"].map((a, i) => strip(a, 74, { n: i + 3, back: i === 1 ? "#ffd257" : "#fffaf0" }));
    return (ctx, t) => {
      ctx.fillStyle = "#1b2028"; ctx.fillRect(0, 0, W, H); glow(ctx, W / 2, H * 0.55, H * 0.8, "90,120,160", 0.35); ctx.save();
      fly(ctx, W, H, t, tall ? [[0, 0, 0, 0.8, 0], [1, 0, 0, 0.98, -0.03], [1.9, -70, -310, 1.26, 0.03], [3, -60, -290, 1.32, 0.02], [4, 0, -260, 0.86, -0.02], [6, 0, -260, 0.9, -0.02]] : [[0, 0, 0, 0.7, 0], [1, 0, -40, 0.82, -0.03], [1.9, -60, -330, 1.72, 0.03], [3, -40, -300, 1.8, 0.02], [4, 0, -250, 0.82, -0.02], [6, 0, -250, 0.86, -0.02]]);
      const late = ease.out(span(t, 3.1, 3.9)); show(ctx, others[0], mix(-1900, -760, late), 130, -0.2); show(ctx, others[1], mix(1900, 770, late), 120, 0.17);
      const k = ease.out(span(t, 0, 0.95)); show(ctx, main, 0, 0, (1 - k) * -11, Math.max(0.02, k)); marker(ctx, -452, -420, 716, 140, ease.out(span(t, 1.7, 2.1))); marker(ctx, -452, -272, 470, 140, ease.out(span(t, 2.1, 2.4)));
      clips.forEach((c, i) => { const q = spring(t, 2.3 + i * 0.35, 13, 0.25); if (t > 2.3 + i * 0.35) show(ctx, c, [-160, 200, -60][i] + (1 - q) * (i % 2 ? 900 : -900), -90 + i * 150, [-0.05, 0.04, -0.02][i]); }); ctx.restore();
      overlay(ctx, g, 0.5); dust(ctx, W, H, t, 30, "255,255,255", 0.35); bars(ctx, W, H, 1 - span(t, 3.4, 3.9), 0.07); calm(ctx, W, H, span(t, 3.5, 4.1), "16,19,26");
    };
  },
});
