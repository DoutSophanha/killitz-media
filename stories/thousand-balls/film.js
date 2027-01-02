// Thousands of colored balls bounce down one quiet street.
import { car3, clay, corners, many, mix, paintMany, put, rand, sky, slab, span, story, THREE, tree3, tune, world } from "../../kit/story.js";

export default story({
  line: "Color, let loose.", bpm: 100, poster: 2.6,
  music: (m, s) => { tune(m, { mood: "calm", key: 55, scale: "dream" }); for (let i = 0; i < 46; i++) m.wood(s(0.5 + i * 0.075 + rand(i) * 0.05), [67, 71, 74, 79, 83, 86][Math.floor(rand(i * 3) * 6)], 0.3 + rand(i) * 0.4); },
  scene: (env) => {
    const s = world(env, { back: 1.35, fov: 40, light: { from: [-5, 9, 5], strength: 2.7, reach: 13, color: "#ffe9c8" }, fill: "#93a8c4" }), slope = 0.27, y0 = (z) => -z * slope, road = new THREE.Mesh(new THREE.PlaneGeometry(5, 60), clay("#8a8f9b")); road.rotation.x = -Math.PI / 2 + Math.atan(slope); road.receiveShadow = true; put(road, 0, y0(-10), -10, s.scene); for (const q of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(4, 60), clay("#d8cfc0")); w.rotation.copy(road.rotation); w.receiveShadow = true; put(w, q * 4.45, y0(-10) + 0.14, -10, s.scene); }
    for (let i = 0; i < 11; i++) for (const q of [-1, 1]) { const z = 3 - i * 2.9, h = 3.2 + rand(i * 3 + q) * 1.9, c = ["#f0e6d2", "#cfd9e2", "#e6c8b4", "#d5dcc8", "#f4efe4"][Math.floor(rand(i * 5 + q * 2) * 5)], b = put(slab(2.6, h, 2.75, 0.05, clay(c)), q * 4.9, y0(z) + h / 2 - 0.4, z, s.scene); put(slab(2.75, 0.16, 2.9, 0.04, clay("#8c6f66")), 0, h / 2, 0, b); for (let r = 0; r < 2; r++) for (const d of [-0.65, 0.65]) put(slab(0.06, 0.85, 0.6, 0.02, clay("#4a5a74", { roughness: 0.2 })), -q * 1.31, -h * 0.12 + r * 1.3, d, b); put(slab(0.06, 1.2, 0.55, 0.02, clay(["#b5523b", "#3f6f8f", "#4f8a6a"][i % 3])), -q * 1.31, -h / 2 + 1.05, 0, b); if (i % 3 === 1) put(tree3(1.9, "#6fae62"), q * 3.1, y0(z) + 0.1, z + 1.4, s.scene); } put(car3("#f4f1ea", 1.35), 2.3, y0(0.4) + 0.02, 0.4, s.scene).rotation.set(0, Math.PI / 2, 0);
    const N = 1500, balls = many(new THREE.SphereGeometry(1, 20, 14), clay("#fff", { roughness: 0.35, clearcoat: 0.5 }), N); paintMany(balls, N, (i) => ["#ff3b4e", "#ff9a1f", "#ffd91f", "#2fbf5f", "#1f8fff", "#9a4dff", "#ff5fb5", "#fff"][Math.floor(rand(i * 7) * 8)]); s.add(balls);
    return (ctx, t, sub) => {
      balls.place((i, o) => { const v = 5.6 + rand(i) * 2.6, start = -9 - rand(i * 3) * 33, r = 0.085 + rand(i * 5) * 0.06, z = start + t * v, per = 0.62 + rand(i * 9) * 0.5, ph = (t / per + rand(i * 11)) % 1, hi = (0.3 + rand(i * 13) ** 2 * 2.3) * 4 * ph * (1 - ph); let x = (rand(i * 17) - 0.5) * 4.9 + Math.sin(t * 1.1 + i) * 0.14; if (z > -1 && z < 1.9 && x > 1.5) x = 1.45 - rand(i) * 0.3; o.position.set(x, y0(z) + r + hi, z); const q = ph < 0.06 || ph > 0.94 ? 0.82 : 1; o.scale.set(r * (2 - q), r * q, r * (2 - q)); });
      sky(ctx, env.W, env.H, "#7fb8e6", "#cfe6f4", "#fdf3dc"); s.view([mix(-0.9, 0.3, t / 6), mix(0.75, 1.15, t / 6), 6.4], [0, mix(1.5, 2, span(t, 2, 4.5)), -4]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.25);
    };
  },
});
