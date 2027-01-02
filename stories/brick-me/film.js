// Bricks fly together and become a small person who waves.
import { clay, corners, ease, mix, put, rand, sky, span, story, THREE, tune, world } from "../../kit/story.js";
import { build, ground, P, PLATE } from "../../kit/bricks.js";

// The person, layer by layer from the shoes up. Every letter is one stud.
const ROWS = [".ww..ww.", ".nn..nn.", ".nnnnnn.", ".rrrrrr.", ".yyyyyy.", ".rrrrrr.", "sssmmsss", "ssmssmss", "ssksskss", "hssssssh", "hhhhhhhh", ".hhhhhh."];
const C = { w: "#ffffff", n: "#2b4fb8", r: "#ff4f45", y: "#ffd23a", s: "#ffcb9a", h: "#6a3a24", k: "#2a1c22", m: "#a8323c" }, list = [];
ROWS.forEach((row, y) => { for (let d = 0; d < 2; d++) for (let x = 0; x < 8; ) { const c = row[x]; if (c === ".") { x++; continue; } const w = row[x + 1] === c && (x + y) % 2 === 0 ? 2 : 1, back = y > 6 ? C.h : y === 6 ? C.s : C[c]; list.push([x - 4, y * 3, d * 2 - 2, w, 2, d ? C[c] : back]); x += w; } });
const body = list.length; // Then the arm that hangs down, and the arm that waves.
for (const y of [15, 12, 9]) list.push([-5, y, -1, 2, 2, y === 9 ? C.s : C.r]);
const wave = list.length; list.push([3, 15, -1, 2, 2, C.r], [5, 15, -1, 2, 2, C.r], [5, 18, -1, 2, 2, C.r], [5, 21, -1, 2, 2, C.r], [5, 24, -1, 2, 2, C.s]);
export default story({
  line: "Build yourself.", tall: 1.15, shade: [0.6, 0], bpm: 126, poster: 5.4, ink: "#fff",
  music: (m, s) => { tune(m, { mood: "play", key: 53 }); for (let i = 0; i < 26; i++) m.click(s(0.4 + i * 0.12), 0.5 + (i % 3) * 0.2); m.pop(s(3.6), 1, 76); m.bell(s(3.8), 88, 0.9); },
  scene: (env) => {
    const s = world(env, { floor: "#ffb52e", back: 1.55, fov: 30, light: { from: [-5, 9, 8], strength: 2.3, reach: 8, color: "#fff4e0" }, fill: "#c8a070" }); put(ground(16, 12, "#35b56a"), 0, PLATE, 0, s.scene); const man = put(new THREE.Group(), 0, PLATE, 0, s.scene), b = build(list); man.add(b); const v = new THREE.Vector3(), pivot = new THREE.Vector3(3.4 * P, 16.5 * PLATE, 0), axis = new THREE.Vector3(0, 0, 1);
    return (ctx, t, sub) => {
      const done = t > 3.7, swing = done ? Math.sin((t - 3.7) * 8) * 0.16 - 0.14 : 0;
      b.each((i, [, y], o) => { const at = i >= wave ? 3 + (i - wave) * 0.08 : i >= body ? 2.9 + (i - body) * 0.1 : y > 27 ? 2.95 + rand(i) * 0.3 : 0.1 + (y / 36) * 2.5 + rand(i) * 0.2, k = ease.inOut(span(t, at - 0.3, at + 0.45)), q = 1 - k; if (i >= wave) { v.copy(o.position).sub(pivot).applyAxisAngle(axis, swing).add(pivot); o.position.copy(v); o.rotation.z = swing; } if (q > 0) { const a = rand(i * 3) * 6.283 + t * 0.9, r = 3 + rand(i * 7) * 2.6; o.position.lerp(v.set(Math.cos(a) * r, 1 + rand(i * 5) * 4.4, Math.sin(a) * r * 0.6 - 0.4), q); o.rotation.set(q * (rand(i) * 6 + t), q * (rand(i * 9) * 6 + t * 1.3), q * rand(i * 4) * 6 + o.rotation.z); } });
      man.position.y = PLATE + (t > 4.2 ? Math.abs(Math.sin(t * 6)) * 0.2 : 0); man.rotation.y = mix(-0.5, 0.06, ease.inOut(span(t, 0, 3.8)));
      sky(ctx, env.W, env.H, "#ffc23e", "#ffb52e"); const z = ease.inOut(span(t, 3.3, 4.2)); s.view([mix(0.6, 0.2, z), mix(3.4, 3.4, z), mix(13.6, 17, z)], [0.1, mix(3.1, 3.85, z), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.16, "150,70,0");
    };
  },
});
