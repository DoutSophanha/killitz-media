// A long wall with doors. Behind every door is one moment of the year.
import { blink, clay, corners, ease, lamp, many, mix, move, paintMany, put, rand, sky, span, story, THREE, tune, world } from "../../kit/story.js";
import { block, board, confetti, CROWD, cubeTree, flat, group, player, tiles } from "../../kit/blocky.js";

const side0 = (t) => t > 2.3 && t < 3.3, STEP = 5.4, ROOMS = [["JAN", "#4f8fe8", "#dff0ff", "#f4faff"], ["APR", "#ff9fc4", "#ffe3ee", "#8fdc78"], ["JUL", "#ffb52e", "#8fe0ff", "#ffe2a0"], ["DEC", "#f0485c", "#ffcf6a", "#ffe9b8"]];
export default story({
  line: "What a year.", tall: 1.2, shade: [0, 0.6], bpm: 106, poster: 2.8,
  music: (m, s) => { tune(m, { mood: "groove", key: 51 }); for (const [i, t] of [0.5, 1.7, 2.7, 3.8].entries()) m.bell(s(t), 76 + i * 4, 0.8); },
  scene: (env) => {
    const s = world(env, { back: 1.55, fov: 30, light: { from: [-3, 9, 9], strength: 2.3, reach: 12, color: "#fff2e0" }, fill: "#a89fc8" }), wallC = "#6a5acd";
    s.add(tiles("#efe9ff", "#e2daff", env.tall ? { wide: 60, deep: 24, z: 9.5 } : { wide: 60, deep: 12, z: 3.5 }));
    block(14, 6.1, 0.4, wallC, 3 * STEP + 2.7 + 7, 0, 0, s.scene, 0.01); block(14, 6.1, 0.4, wallC, -2.7 - 7, 0, 0, s.scene, 0.01);
    ROOMS.forEach(([name, door, back, floor], i) => {
      const r = group(i * STEP, 0, 0, s.scene); for (const q of [-1, 1]) block(STEP / 2 - 1.35, 3.5, 0.4, wallC, q * (STEP / 4 + 0.675), 0, 0, r, 0.01); block(STEP, 2.6, 0.4, wallC, 0, 3.5, 0, r, 0.01); for (const q of [-1, 1]) block(0.2, 3.6, 0.56, "#fff", q * 1.4, 0, 0, r, 0.04); block(3, 0.2, 0.56, "#fff", 0, 3.5, 0, r, 0.04);
      const leaf = group(-1.3, 0, 0.25, r); block(2.5, 3.4, 0.14, door, 1.25, 0, 0, leaf, 0.04); block(0.16, 0.16, 0.16, "#ffe27a", 2.2, 1.6, 0.12, leaf); block(1.7, 0.9, 0.06, "#fff", 1.25, 2.1, 0.06, leaf, 0.04).material = clay("#fff", { transparent: true, opacity: 0.35 }); leaf.rotation.y = -1.95; r.leaf = leaf; ROOMS[i].leaf = leaf;
      block(1.3, 0.62, 0.12, "#fff", 2.4, 2.35, 0.24, r, 0.08); put(board(name, 1.14, 0.48, { ink: door, back: "#ffffff", size: 0.9 }), 2.4, 2.66, 0.31, r);
      block(4.4, 0.1, 3.4, floor, 0, -0.02, -1.9, r, 0.01); const bk = block(5, 5, 0.1, new THREE.MeshBasicMaterial({ color: back }), 0, -0.3, -3.6, r); bk.castShadow = false;
      if (i === 0) { block(1, 0.85, 0.9, "#fff", 0.15, 0.05, -1.6, r, 0.12); block(0.78, 0.68, 0.72, "#fff", 0.15, 0.88, -1.6, r, 0.1); block(0.58, 0.54, 0.56, "#fff", 0.15, 1.54, -1.6, r, 0.1); for (const q of [-1, 1]) { block(0.09, 0.12, 0.04, "#1d1a2b", 0.15 + q * 0.13, 1.84, -1.31, r, 0.02); } block(0.1, 0.1, 0.3, "#ff8a2e", 0.15, 1.72, -1.2, r, 0.03); block(0.84, 0.15, 0.78, "#f0485c", 0.15, 1.42, -1.6, r); block(0.5, 0.34, 0.5, "#2b2f55", 0.15, 2.06, -1.6, r); put(cubeTree(2.7, "#e8f6ff"), -1.05, 0, -2.7, r); put(cubeTree(2.3, "#d4ecff"), 1.45, 0, -2.9, r); }
      if (i === 1) { put(cubeTree(3, "#ffb3d2"), -0.65, 0, -2.4, r); put(cubeTree(2.3, "#ff9ac2"), 1.1, 0, -2.9, r); for (let n = 0; n < 9; n++) { block(0.06, 0.3, 0.06, "#4fae50", -1 + n * 0.28, 0, -1 - (n % 3) * 0.4, r); block(0.2, 0.2, 0.2, ["#ffcf3a", "#fff", "#ff5f8a"][n % 3], -1 + n * 0.28, 0.28, -1 - (n % 3) * 0.4, r); } }
      if (i === 2) { block(5, 0.9, 0.3, "#2fa8e8", 0, 0, -3.2, r); block(0.14, 2.2, 0.14, "#fff", 0.25, 0, -1.8, r); for (let n = 0; n < 5; n++) block(0.5, 0.14, 2.1, n % 2 ? "#fff" : "#ff5f6a", 0.25 + (n - 2) * 0.5, 2.05 - Math.abs(n - 2) * 0.13, -1.8, r); const sun = block(0.95, 0.95, 0.1, lamp("#fff3a0", 1.2), -0.85, 2.3, -3.4, r); sun.castShadow = false; block(0.9, 0.2, 1.2, "#4fd0c0", -0.55, 0.1, -1.2, r); const ball = block(0.5, 0.5, 0.5, "#ff8a3c", 1, 0.08, -0.9, r, 0.12); ball.rotation.y = 0.5; }
      if (i === 3) { block(1.5, 0.75, 1, "#8a5a3c", 0, 0, -1.9, r); block(1.1, 0.42, 0.75, "#ff9fc0", 0, 0.75, -1.9, r, 0.06); block(0.75, 0.34, 0.55, "#fff", 0, 1.17, -1.9, r, 0.06); for (const x of [-0.22, 0, 0.22]) { block(0.07, 0.26, 0.07, "#4fa8ff", x, 1.5, -1.85, r); block(0.08, 0.12, 0.08, lamp("#ffe27a", 1.3), x, 1.77, -1.85, r); } for (let n = 0; n < 9; n++) { const f = block(0.26, 0.28, 0.05, ["#4fa8ff", "#2fc291", "#f0485c"][n % 3], -1.2 + n * 0.3, 2.85 - Math.sin((n / 8) * Math.PI) * 0.35, -1.6, r, 0.01); f.rotation.z = 0.785; } }
    });
    const friends = [0, 1, 2, 3].map((i) => { const p = player(CROWD[i]); put(p.g, 3 * STEP + [-1.15, -0.95, 1.15, 0.95][i], 0, [-1.3, -2.5, -1.3, -2.5][i], s.scene); return p; }), hero = player({ shirt: "#ffcf3a", pants: "#2b2f55", hat: "cap", cap: "#2fc291", shoes: "#ff5f5f" }); s.add(hero.g);
    return (ctx, t, sub) => {
      const x = t < 3.9 ? mix(-2.6, 3 * STEP - 2.15, ease.inOut(span(t, -1.2, 4.3)) * 0.35 + span(t, 0, 3.9) * 0.65) : mix(3 * STEP - 2.15, 3 * STEP - 2.1, span(t, 3.9, 4.2)), stop = t >= 3.9; hero.g.position.set(x, 0, 1.9); const near = Math.round(x / STEP) * STEP - x; hero.g.rotation.y = stop ? 0.35 : mix(1.35, 2.5, Math.max(0, 1 - Math.abs(near) / 1.7) * 0.5) * 1; hero.g.rotation.y = stop ? 0.3 : 0.75; hero.pose({ walk: stop ? null : t * 1.5, mood: "open", blink: blink(t), arms: stop ? [0.9, 0.2] : side0(t) ? [0.9, 0.9] : [0, 0.4], hop: stop ? Math.abs(Math.sin(t * 6)) * 0.12 : 0 });
      ROOMS.forEach((r, i) => (r.leaf.rotation.y = mix(0, -2.75, ease.back(span(x, i * STEP - 3.1, i * STEP - 1.9))))); friends.forEach((p, i) => p.pose({ mood: "open", arms: i % 2 ? [0.95, 0.95] : [i ? 0.1 : 0.9, i ? 0.9 : 0.1], hop: Math.abs(Math.sin(t * 6 + i)) * 0.12, blink: blink(t, i) }));
      const c = stop ? mix(3 * STEP - 1.1, 3 * STEP - 0.35, ease.inOut(span(t, 3.9, 4.5))) : x + 1.05; sky(ctx, env.W, env.H, "#6a5acd", "#8a7ae0"); const side = Math.sin(span(t, 1.4, 3.8) * Math.PI); s.view([c - side * 2.4, 2.1, 10.2 - side * 0.9], [c - side * 0.5, mix(1.95, 2.35, span(t, 3.7, 4.3)), 0]); s.sun.target.position.x = c; s.sun.target.updateMatrixWorld(); s.paint(ctx, sub); if (t > 3.9) confetti(ctx, env.W, env.H, t, 34); corners(ctx, env.W, env.H, 0.24, "30,10,80");
    };
  },
});
