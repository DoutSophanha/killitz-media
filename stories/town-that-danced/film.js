// 2.5D: flat people in a 3D street. One dances, then three, then everybody.
import { blink, clay, cloud3, ease, mix, put, rand, sky, slab, span, story, tilt, tree3, tune, world } from "../../kit/story.js";
import { inked, person } from "../../kit/flat.js";
import { spoken } from "../../kit/doc.js";
import { timber } from "../../kit/old.js";

const A = [["In", 0.3], ["1518,", 0.45], ["one", 0.85], ["woman", 1.05], ["danced.", 1.35]], B = [["Then", 2.1], ["the", 2.3], ["street", 2.45], ["joined", 2.8], ["in.", 3.1]];
const bun = (c) => (x, front) => front ? inked(x, c, (p) => { p.moveTo(-98, 0); p.bezierCurveTo(-116, -134, 108, -146, 98, -12); p.quadraticCurveTo(50, -80, -10, -62); p.quadraticCurveTo(-66, -50, -98, 0); }, 9) : inked(x, c, (p) => p.arc(-54, -102, 44, 0, 7), 9);
const cap = (c) => (x) => inked(x, c, (p) => { p.moveTo(-106, -40); p.bezierCurveTo(-120, -160, 60, -190, 116, -58); p.quadraticCurveTo(0, -84, -106, -40); }, 9);
export default story({
  line: "The town that danced.", shade: [0.3, 0.5], bpm: 126, poster: 3.3,
  music: (m, s) => { tune(m, { mood: "play", key: 50 }); [0.3, 1.9, 2.3, 2.7, 3.1].forEach((a, i) => m.pop(s(a), 0.8, 70 + i * 3)); m.every(s(0.4), s(3.8), 1, (b) => m.clap(b, 0.5)); },
  scene: (env) => {
    const s = world(env, { floor: "#d8b48a", back: 1.5, fov: 30, light: { from: [-5, 8, 6], strength: 2.5, reach: 10, color: "#fff0d8" }, fill: "#9fb7d6" });
    [[-5.4, 0, 0.7, "#f3dcae", "#b5503c"], [-3.1, -2.6, 0.12, "#f7ead0", "#8d4a3a"], [-0.6, -3.1, 0, "#e9b98c", "#a5483a"], [1.9, -3, -0.05, "#f6e3bf", "#7f4438"], [4.3, -2, -0.35, "#dfc6a0", "#b5503c"], [6.3, 0.6, -0.9, "#f3dcae", "#8d4a3a"]].forEach(([x, z, r, w, c], i) => { const h = timber(2.1, 2.5 + rand(i) * 0.9, 1.6, w, c); h.rotation.y = r; put(h, x, 0, z, s.scene); });
    for (let i = 0; i < 90; i++) put(slab(0.34, 0.05, 0.26, 0.05, clay(i % 3 ? "#c79f76" : "#e6c8a0")), (rand(i) - 0.5) * 11, 0.005, -1.6 + rand(i * 3) * 6, s.scene); put(tree3(2.4, "#7dae5b"), -4, 0, 2.2, s.scene); put(tree3(2, "#8dbb60"), 5, 0, 2.4, s.scene); const clouds = [[-3, 6, -9], [4, 6.6, -11], [9, 5.4, -10]].map((p) => put(cloud3(1.3), ...p, s.scene));
    const cast = [[0, 0.5, 0, { top: "#d9483f", skirt: true, hair: "#8a4a24", style: bun("#8a4a24") }], [-1.25, 0, 1.85, { top: "#3f8f77", hat: cap("#e9b23f") }], [1.3, 0.1, 2.1, { top: "#5b6fc4", skin: "#c98a63", hair: "#2f2028" }], [-2.35, -0.6, 2.4, { top: "#e9a53f", skirt: true, style: bun("#3a2622") }], [2.45, -0.5, 2.55, { top: "#9a5aa8", hat: cap("#b5503c") }], [-0.62, -1, 2.75, { top: "#c9d3dd", skin: "#f0c6a0", hair: "#d9d2cc" }], [0.75, -1.05, 2.9, { top: "#4f9fc4", skirt: true, style: bun("#d99a3a") }], [-3.3, 0.5, 3.05, { top: "#7a8f4a", hat: cap("#5b6fc4") }], [3.4, 0.4, 3.15, { top: "#d96a8a", skirt: true, style: bun("#5a3322") }]].map(([x, z, at, o]) => Object.assign(put(person(o), x, 0, z, s.scene), { x0: x, at }));
    return (ctx, t, sub) => {
      cast.forEach((p, i) => { const k = ease.out(span(t, p.at - 0.35, p.at)), beat = t * 4.2 + i * 0.5, sw = Math.sin(beat * Math.PI); p.visible = i === 0 || k > 0; p.position.x = p.x0 + (1 - k) * Math.sign(p.x0 || 1) * 2.2 * (i ? 1 : 0); p.redraw({ hop: Math.abs(Math.sin(beat * Math.PI)) * 46, tip: sw * 0.09, walk: beat / 2, dir: i % 2 ? 1 : -1, hands: [[-150 - sw * 26, -560 + sw * 110], [150 - sw * 26, -560 - sw * 110]], eyes: [sw * 0.7, i ? 0 : 0.2], mouth: i ? "open" : t < 1.9 ? "smile" : "wow", brow: i ? 0 : -0.6, open: 1 - blink(t, i) }); });
      const q = ease.inOut(span(t, 0, 4.2)); s.view([mix(-1.6, 1, q), mix(1.3, 2.1, q), mix(5.2, 9.2, q)], [0, mix(1.05, env.tall ? 1.3 : 1.85, q), 0]); cast.forEach((p) => p.meet(s.camera)); clouds.forEach((c, i) => (c.position.x += 0 * i)); sky(ctx, env.W, env.H, "#4f9fe0", "#a8d6f2", "#fdf0cf"); s.paint(ctx, sub); tilt(ctx, env.W, env.H, 0.58, 0.36, 7);
      spoken(ctx, env, t, [A, B], { shade: "rgba(40,20,10,.8)" });
    };
  },
});
