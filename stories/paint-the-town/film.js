// A gray block of flats, and then every color at the same time.
import { clay, corners, ease, many, mix, paintMany, put, rand, sky, slab, span, story, THREE, tune, world } from "../../kit/story.js";

export default story({
  line: "Gray had its turn.", bpm: 128, poster: 2.95,
  music: (m, s) => { tune(m, { mood: "groove", key: 48 }); for (let i = 0; i < 12; i++) m.boom(s(0.7 + i * 0.22), 0.55 + (i % 3) * 0.1); m.rise(s(0), s(0.7), 0.8); },
  scene: (env) => {
    const s = world(env, { floor: "#9a9da3", back: 1.4, fov: 34, light: { from: [-5, 9, 8], strength: 2.5, reach: 13, color: "#fff" }, fill: "#8d939c" }), COL = ["#ff3b6b", "#ff9a1f", "#ffd91f", "#2fc46a", "#1f9dff", "#9a4dff"], B = [[-3.9, -1.5, 2.9, 4.6], [0, -2.6, 3.6, 6.2], [3.9, -1.5, 2.9, 4], [-7.6, -4, 3, 5.6], [7.7, -4, 3, 5.4]], base = new THREE.Color("#a9adb4"); const blocks = B.map(([x, z, w, h], n) => { const m = clay("#a9adb4"), b = put(slab(w, h, 2.2, 0.05, m), x, h / 2, z, s.scene); for (let r = 0; r < Math.floor(h / 0.95); r++) for (let c = 0; c < 3; c++) put(slab(w * 0.17, 0.5, 0.05, 0.02, clay("#5d6470", { roughness: 0.2 })), (c - 1) * w * 0.3, -h / 2 + 0.75 + r * 0.95, 1.1, b); put(slab(w + 0.2, 0.18, 2.4, 0.04, clay("#8b9098")), 0, h / 2, 0, b); return { m, n }; });
    const shots = Array.from({ length: 14 }, (_, i) => ({ at: 0.7 + i * 0.22, x: [-3.9, 3.9, 0, -2, 2, -5.6, 5.6][i % 7] + (rand(i) - 0.5), y: [4.8, 4.2, 6.4, 0.2, 0.2, 0.2, 0.2][i % 7], z: [-1.2, -1.2, -2.2, 1, 1, -0.4, -0.4][i % 7], c: COL[(i * 5) % 6], c2: COL[(i * 5 + 2) % 6] })), K = 130, drops = many(new THREE.SphereGeometry(1, 14, 10), clay("#fff", { roughness: 0.25, clearcoat: 0.8 }), shots.length * K); paintMany(drops, shots.length * K, (i) => { const q = shots[Math.floor(i / K)]; return rand(i * 3) > 0.35 ? q.c : q.c2; }); const spots = many(new THREE.CylinderGeometry(1, 1, 0.02, 24), clay("#fff", { roughness: 0.3, clearcoat: 0.6 }), 130); paintMany(spots, 130, (i) => COL[i % 6]); s.add(drops, spots); const V = new THREE.Color();
    return (ctx, t, sub) => {
      drops.place((i, o) => { const q = shots[Math.floor(i / K)], d = t - q.at, a = rand(i) * 6.283, v = rand(i * 5), out = (0.25 + v) * 1.5, up = 5.2 + rand(i * 7) * 5.4, late = rand(i * 11) * 0.22, e = d - late; if (e < 0) { o.scale.setScalar(0.0001); return; } const y = q.y + up * e - 5.4 * e * e; o.position.set(q.x + Math.cos(a) * out * e, y, q.z + Math.sin(a) * out * e * 0.8 + e * 0.35); const r = y < 0 ? 0.0001 : (0.05 + rand(i * 13) ** 2 * 0.17) * Math.min(1, e * 9) * (1 - span(e, 1.2, 2)); o.scale.set(r, r * 1.25, r); });
      spots.place((i, o) => { const a = 1.3 + rand(i * 3) * 2.6, r = ease.out(span(t, a, a + 0.25)) * (0.1 + rand(i * 7) * 0.5); o.position.set((rand(i) - 0.5) * 13, 0.012 + i * 0.0002, rand(i * 5) * 5 - 0.4); o.scale.set(Math.max(0.0001, r), 1, Math.max(0.0001, r * 0.8)); });
      blocks.forEach(({ m, n }) => m.color.copy(base).lerp(V.set(COL[(n * 2 + 1) % 6]), ease.inOut(span(t, 1 + n * 0.35, 2.3 + n * 0.35)) * 0.82)); const g = span(t, 0.8, 3); sky(ctx, env.W, env.H, "#8b919b", "#b9bdc4", "#d3d5d9"); ctx.globalAlpha = g; sky(ctx, env.W, env.H, "#5fb6f2", "#bfe6fb", "#fff3cf"); ctx.globalAlpha = 1;
      const a = mix(-0.22, 0.2, ease.inOut(span(t, 0, 5))); s.view([Math.sin(a) * 15, 3.2, Math.cos(a) * 15], [0, env.tall ? 2.7 : 3.9, -1]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.22);
    };
  },
});
