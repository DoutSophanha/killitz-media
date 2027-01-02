// A small house falls into pieces. The same pieces become a rocket.
import { blink, clay, corners, ease, glow, mix, move, orb, put, rand, sky, span, stars, story, THREE, tune, world } from "../../kit/story.js";
import { build, ground, P, PLATE, toy } from "../../kit/bricks.js";

// Both things use the same 2 by 2 bricks, so every brick has a place in the house and a place in the rocket.
const W = "#fffaf0", R = "#ff4f45", B = "#3f8fff", Y = "#ffc93a", G = "#8a93a8", house = [], rocket = [];
for (let r = 0; r < 4; r++) for (let x = 0; x < 5; x++) for (let z = 0; z < 2; z++) house.push([x * 2 - 5, r * 3, z * 2 - 2, z && x === 2 && r < 2 ? Y : z && (x === 0 || x === 4) && r === 1 ? B : W]);
for (let r = 0; r < 3; r++) for (let x = 0; x < 6 - r * 2; x++) for (let z = 0; z < 2; z++) house.push([x * 2 - (6 - r * 2), 12 + r * 3, z * 2 - 2, R]);
const want = { [W]: [], [R]: [], [B]: [], [Y]: [] };
for (const z of [-3, 1]) for (const y of [6, 3]) want[R].push([-1, y, z]);
for (let r = 0; r < 6; r++) for (const x of [-3, -1, 1]) for (const z of [-2, 0]) want[z === 0 && x === -1 && (r === 1 || r === 3) ? B : W].push([x, 9 + r * 3, z]);
for (const x of [-3, -1, 1]) for (const z of [-2, 0]) want[R].push([x, 27, z]);
want[R].push([-2, 30, -1], [0, 30, -1], [-1, 33, -1]); for (const [a, y] of [[4, 12], [4, 9], [6, 9], [6, 6], [4, 6], [6, 3]]) for (const q of [-1, 1]) want[R].push([q * a - 1, y, -1]); want[Y].push([-1, 0, -1], [-1, 3, -1]);
house.forEach(([, , , c]) => rocket.push(want[c].shift() ?? [-1, 6, -1]));
export default story({
  line: "Better than before.", tall: 1.15, shade: [0, 0.45], bpm: 120, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "epic", key: 47 }); m.boom(s(1.4), 1.1); for (let i = 0; i < 18; i++) m.click(s(2.6 + i * 0.07), 0.6); m.roll(s(3.8), [71, 75, 78, 83], "bell", 0.9, 0.06); },
  scene: (env) => {
    const s = world(env, { back: 1.5, fov: 30, light: { from: [-5, 9, 8], strength: 2.4, reach: 10, color: "#fff0dc" }, fill: "#9a9ac8" }); put(ground(70, 50, "#57c46a"), 0, 0, -5, s.scene); const list = house.map(([x, y, z, c]) => [x, y, z, 2, 2, c]), b = build(list), v = new THREE.Vector3(), flames = build([[-1, 0, -1, 2, 2, "#ffcf3a"], [-1, -3, -1, 2, 2, "#ff8a2e"], [-0.5, -6, -0.5, 1, 1, "#ff4f2e"], [-3, 0, -1, 2, 2, "#ff8a2e", 2], [1, 0, -1, 2, 2, "#ff8a2e", 2]], { emissive: "#ff7a1a", emissiveIntensity: 0.7 }); s.add(b, flames); const puffs = Array.from({ length: 16 }, (_, i) => put(build([[-1, 0, -1, 2, 2, i % 3 ? "#fff" : "#e6e9f5"]]), 0, 0, 0, s.scene)), trees = []; for (const [x, z] of [[-13, -6], [12, -7], [-17, -12], [18, -13], [-9, -14], [9, -16]]) trees.push([x, 0, z, 1, 1, "#8a5a3c"], [x - 1.5, 3, z - 1.5, 4, 4, "#2f9a55"], [x - 0.5, 6, z - 0.5, 2, 2, "#2f9a55"]); s.add(build(trees)); const kid = toy({ shirt: "#ff8ac4", pants: "#5a3fb8", skin: "#a86a48", hair: "curls", tint: "#2a1a1c", mark: "#ffe27a" }); s.add(kid.g); kid.g.scale.setScalar(0.92);
    return (ctx, t, sub) => {
      const boom = ease.out(span(t, 1.35, 2)), fly = ease.in(span(t, 4, 7)) * 0, hover = ease.out(span(t, 3.9, 4.7)) * 0.95 + Math.sin(t * 5) * 0.03 * span(t, 3.9, 4.2);
      b.each((i, [x, y, z], o) => { const a = rand(i) * 6.283, r = 1.6 + rand(i * 3) * 2.7, back = ease.inOut(span(t, 2.75 + (rocket[i][1] / 36) * 0.55, 3.3 + (rocket[i][1] / 36) * 0.55)), out = v.set(Math.cos(a) * r, 0.5 + rand(i * 7) * 4.9 + Math.sin(t * 2 + i) * 0.08, Math.sin(a) * r * 0.55 - 0.3); o.position.lerp(out, boom); const to = [(rocket[i][0] + 1) * P, (rocket[i][1] + 1.5) * PLATE + hover, (rocket[i][2] + 1) * P]; o.position.lerp(v.set(...to), back); const q = boom * (1 - back); o.rotation.set(q * (rand(i * 2) * 6 + t), q * (rand(i * 4) * 6 + t), q * rand(i * 6) * 6); if (t > 1 && t < 1.35) o.position.x += Math.sin(t * 70 + y) * 0.03; });
      flames.visible = t > 3.9; flames.position.set(0, hover - 0.1, 0); flames.scale.set(1, 0.85 + Math.sin(t * 40) * 0.15, 1); puffs.forEach((p, i) => { const q = (span(t, 3.9, 6) * 1.6 + i / 16) % 1, a = (i / 16) * 6.283; p.visible = t > 3.95; p.position.set(Math.cos(a) * (0.7 + q * 2.1), 0.05 + Math.sin(q * 3) * 0.3, Math.sin(a) * (0.6 + q * 1.1) + 0.2); p.scale.setScalar(0.35 + Math.sin(q * Math.PI) * 0.75); p.rotation.y = a + t; });
      const joy = t > 3.7; kid.g.position.set(t < 1.35 ? 3.3 : 3.6, 0, 1.3); kid.pose({ mood: t < 1 ? "smile" : t < 3.4 ? "oh" : "open", turn: -0.5, arms: joy ? [0.95, 0.95] : boom > 0 ? [0.55, 0.55] : [0, 0], blink: blink(t), hop: joy ? Math.abs(Math.sin(t * 6)) * 0.18 : 0, look: t > 1 ? -0.3 : 0 });
      sky(ctx, env.W, env.H, "#7f6bff", "#ffb3d0", "#ffe6c0"); const z = ease.inOut(span(t, 1, 2)), e = ease.inOut(span(t, 3, 4)); s.view([mix(0.8, 0.4, z), mix(2.6, 2.4, z), mix(mix(10.6, 12.2, z), 17, e)], [0.5, mix(mix(1.75, 2.5, z), 3.95, e), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.16, "60,20,110");
    };
  },
});
