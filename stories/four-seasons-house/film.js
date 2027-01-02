// A whole life from one spot. The camera never moves, and the years go by.
import { corners, dot, ease, home, mix, puff, rand, ridge, sky, snow, span, story, tree, tune, walker } from "../../kit/story.js";

const AT = [0, 1.05, 2.1, 3.15];
const LOOKS = [
  { sky: ["#8fd0ee", "#d8f0f4", "#fbf4dc"], hill: "#93cf7b", far: "#b9dfa0", leaf: "#f6a9c0", people: 1 },
  { sky: ["#3aa7e0", "#9fdcf2", "#fff1c9"], hill: "#5cb85a", far: "#8fd083", leaf: "#3f9e4f", people: 2 },
  { sky: ["#e98d5a", "#f8c98a", "#fdeac6"], hill: "#d9a14a", far: "#e8c07a", leaf: "#dd6a2c", people: 3 },
  { sky: ["#8aa0c4", "#c5d2e6", "#f3eef2"], hill: "#eef3fa", far: "#d7e0ee", leaf: "#e6edf7", people: 2 },
];
export default story({
  line: "Home is who stays.", bpm: 84, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "calm", key: 53 }); AT.slice(1).forEach((a) => m.whoosh(s(a + 0.1), 0.5, 0.4)); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const base = tall ? 1330 : 800, k = tall ? 1 : 0.86, cx = W / 2, draw = (i) => {
      const L = LOOKS[i], grow = 0.55 + i * 0.16, u = t - AT[i];
      sky(ctx, W, H, ...L.sky);
      dot(ctx, W * mix(0.2, 0.8, span(t, 0, 4.4)), base - (tall ? 620 : 430) - Math.sin(span(t, 0, 4.4) * Math.PI) * 120, 62, i === 3 ? "#fffaf2" : "#fff3b8");
      for (let c = 0; c < 4; c++) puff(ctx, ((c * 620 + t * 260) % (W + 400)) - 200, base - 560 - (c % 2) * 130 - (tall ? 160 : 0), 120, "rgba(255,255,255,.8)");
      ridge(ctx, W, H, base - 60, 90, L.far, 3, 200); ridge(ctx, W, H, base + 30, 40, L.hill, 1, 900, 900);
      const y = base + 30;
      home(ctx, cx - 210 * k, y, 300 * k, 210 * k, { wall: "#fbf0dc", roof: i === 3 ? "#f4f8ff" : "#c9503c", lit: i > 1 ? 1 : 0, glass: "#5a7088" });
      if (i > 1) for (let p = 0; p < 4; p++) { const q = (t * 0.6 + p / 4) % 1; ctx.globalAlpha = 0.5 * (1 - q); dot(ctx, cx - 130 * k + q * 60, y - 360 * k - q * 200, 14 + q * 30, "#fff"); ctx.globalAlpha = 1; }
      tree(ctx, cx + 260 * k, y + 8, 620 * k * grow, L.leaf, "#6b4a3c");
      if (i === 0 || i === 2) for (let p = 0; p < 26; p++) { const q = (rand(p) + t * 0.35) % 1; dot(ctx, cx + 260 * k + (rand(p * 3) - 0.5) * 380 - q * 260 + Math.sin(t * 3 + p) * 20, y - 430 * k * grow + q * 430 * k * grow, 6, L.leaf); }
      const two = i === 3 ? "#b8bcc8" : "#3a2a24", X = cx + 60 * k;
      walker(ctx, X, y + 26, 190 * k, { stand: true, coat: "#e0603f", pants: "#31405f", hair: two, hand: i > 2 ? undefined : [14, -64], long: true });
      if (L.people > 1 || i) walker(ctx, X + 86 * k, y + 30, 200 * k, { stand: true, dir: -1, coat: "#3f7fae", pants: "#2a2f45", hair: two, hand: [14, -64] });
      if (L.people === 1) { ctx.fillStyle = "#8a5a3c"; ctx.fillRect(X + 90 * k, y - 20, 60 * k, 46 * k); }
      if (L.people === 3) walker(ctx, X + 44 * k, y + 52, 112 * k, { stand: true, coat: "#f2c14e", pants: "#31405f", hand: [9, -100], hand2: [-9, -100] });
      if (i === 2) walker(ctx, X + 44 * k, y + 52, 112 * k, { stand: true, coat: "#f2c14e", hand: [9, -100], hand2: [-9, -100] });
      if (i === 3) { walker(ctx, X + 190 * k, y + 44, 196 * k, { stand: true, dir: -1, coat: "#f2c14e", hand: [22, -96] }); snow(ctx, W, H, t, { n: 130 }); }
    };
    draw(0);
    AT.slice(1).forEach((a, j) => { const q = ease.inOut(span(t, a - 0.12, a + 0.42)); if (q <= 0) return; ctx.save(); ctx.beginPath(); if (q < 1) ctx.rect(0, 0, W * q + 4, H); else ctx.rect(0, 0, W, H); ctx.clip(); draw(j + 1); ctx.restore(); if (q < 1) { ctx.fillStyle = "#fff"; ctx.fillRect(W * q, 0, 8, H); } });
    corners(ctx, W, H, 0.22, "60,30,20");
  },
});
