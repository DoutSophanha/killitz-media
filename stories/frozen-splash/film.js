// Time stops, the camera does not. A cup of coffee hangs in the air.
import { clamp, clay, corners, ease, many, mix, put, rand, sky, span, story, THREE, tune, world } from "../../kit/story.js";

export default story({
  line: "Hold this moment.", accent: "#ffb877", bpm: 104, poster: 2.4,
  music: (m, s) => { tune(m, { mood: "night", key: 45, scale: "minor" }); m.boom(s(0.55), 1); m.rise(s(0.6), s(3.2), 0.6); m.drop(s(3.5), 1); m.drop(s(3.6), 0.7, 79); m.click(s(3.66), 1); },
  scene: (env) => {
    const s = world(env, { floor: "#241a1c", back: 1.5, fov: 26, light: { from: [3, 7, 4], strength: 2.6, reach: 5, color: "#ffd9b0" }, fill: "#1a1216", panels: [[0, 6, 1, 7, 4, "#ffe2c0", 5], [-6, 2, 2, 2, 7, "#ff9a5a", 4], [6, 2, 0, 1.4, 6, "#7fb2ff", 4]] });
    const coffee = new THREE.MeshPhysicalMaterial({ color: "#4a2312", roughness: 0.08, clearcoat: 1, envMapIntensity: 1.5 }), white = clay("#f6efe4", { roughness: 0.25, clearcoat: 0.6 }), cup = new THREE.Group();
    cup.add(new THREE.Mesh(new THREE.LatheGeometry([[0.02, 0], [0.34, 0], [0.4, 0.05], [0.55, 0.42], [0.62, 0.78], [0.58, 0.78], [0.5, 0.42], [0.34, 0.1], [0.02, 0.08]].map(([x, y]) => new THREE.Vector2(x, y)), 64), Object.assign(white, { side: THREE.DoubleSide }))); cup.children[0].castShadow = true;
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 16, 40), white); put(h, 0.66, 0.42, 0, cup); s.add(cup);
    const N = 150, drops = many(new THREE.SphereGeometry(1, 24, 18), coffee, N), U = 120, V = 26, sheet = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, U, V), Object.assign(coffee.clone(), { side: THREE.DoubleSide })), rim = many(new THREE.SphereGeometry(1, 20, 14), coffee, 26), beans = many(new THREE.SphereGeometry(1, 20, 14), clay("#5b2e18", { roughness: 0.35 }), 14), sugar = many(new THREE.BoxGeometry(1, 1, 1), clay("#fff"), 5); sheet.castShadow = true; sheet.frustumCulled = false; s.add(drops, sheet, rim, beans, sugar);
    return (ctx, t, sub) => {
      const burst = ease.soft(span(t, 0, 0.62)), slow = (t - 0.62) * 0.012, back = ease.in(span(t, 3.3, 3.85)), k = clamp(burst + (t > 0.62 ? slow : 0)) * (1 - back);
      cup.position.y = 0.55 * k; cup.rotation.set(0.1 * k, 0.4, 0.5 * k);
      const up = (v, p) => Math.sin(Math.min(1.55, p * 1.5)) * v;
      drops.place((i, o) => { const a = rand(i) * 6.28, r = (0.25 + rand(i * 2.7) * 1.5) * k, v = 0.7 + rand(i * 5.3) * 2.1, q = (0.016 + rand(i * 9) ** 3 * 0.075) * Math.min(1, k * 3); o.position.set(Math.cos(a) * r - 0.35 * k, 0.7 + up(v, k) - 0.3 * (1 - k), Math.sin(a) * r); o.scale.set(q, q * (1 + rand(i) * 0.6), q); });
      // The liquid is one soft skin: a full circle that stands up and opens like a crown.
      const skin = (a, v) => { const w = Math.sin(a * 5 + 1) * 0.5 + Math.sin(a * 9 + 2) * 0.3 + Math.sin(a * 3) * 0.4, r = v < 0.3 ? (v / 0.3) * 0.5 : 0.5 + (v - 0.3) * (0.75 + w * 0.16) * k, y = 0.66 + (v < 0.3 ? 0.25 * k * (v / 0.3) ** 2 : 0) + Math.max(0, v - 0.3) * (1.5 + w * 0.75) * k + (v >= 0.3 ? 0.25 * k : 0); return [Math.cos(a) * r - 0.3 * k * (0.4 + v) + 0.0, y + 0.3 * k - Math.cos(a) * 0.14 * k, Math.sin(a) * r]; };
      const pos = sheet.geometry.attributes.position; for (let j = 0, n = 0; j <= V; j++) for (let i = 0; i <= U; i++, n++) pos.setXYZ(n, ...skin((i / U) * Math.PI * 2, j / V)); pos.needsUpdate = true; sheet.geometry.computeVertexNormals();
      rim.place((i, o) => { const a = (i / 26) * 6.283, q = (0.035 + rand(i) * 0.05) * k + 0.001; o.position.set(...skin(a, 1)); o.scale.set(q, q * 1.3, q); });
      beans.place((i, o) => { const a = rand(i * 3) * 6.28, r = (0.7 + rand(i) * 1) * k + 0.9 * (1 - k); o.position.set(Math.cos(a) * r, 0.07 + up(0.6 + rand(i * 7) * 1.9, k), Math.sin(a) * r); o.rotation.set(rand(i) * 6, rand(i * 2) * 6, k * 3); o.scale.set(0.085, 0.055, 0.06); });
      sugar.place((i, o) => { const a = i * 1.26 + 0.4; o.position.set(Math.cos(a) * mix(0.95, 1.15, k), 0.06 + up(0.9 + rand(i * 4) * 0.9, k), Math.sin(a) * mix(0.95, 1.15, k)); o.rotation.set(k * i, k * 2, k * i * 0.7); o.scale.setScalar(0.12); });
      const a = mix(-0.5, 2.5, ease.inOut(span(t, 0.2, 3.9))) + Math.max(0, t - 3.9) * 0.05;
      sky(ctx, env.W, env.H, "#2a1a1a", "#120c10");
      s.view([Math.sin(a) * 6.2, 1.9, Math.cos(a) * 6.2], [0, mix(0.9, 1.3, k), 0]);
      s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.5);
    };
  },
});
