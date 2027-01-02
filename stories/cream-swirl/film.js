// A swirl of cream turns into soft hills. The jar stands on the highest one.
import { bunch, clay, corners, ease, glow, mix, orb, put, sky, span, story, THREE, tube, tune, world } from "../../kit/story.js";

export default story({
  line: "Soft from the start.", ink: "#5e2338", bpm: 88, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "calm", key: 50, scale: "dream" }); m.rise(s(0.2), s(2.6), 0.25); m.pop(s(3.7), 0.8, 70); m.bell(s(3.9), 86, 0.8); },
  scene: (env) => {
    const s = world(env, { fov: 28, back: 1.6, exposure: 1.08, fill: "#d9aaa6", light: { from: [-7, 3.9, 2.2], strength: 3.6, reach: 7, color: "#fff4ea", size: 0.5 }, panels: [[0, 7, 2, 5, 3, "#fff", 2], [-7, 2, 3, 2, 7, "#fff", 3], [6, 2, 3, 2, 7, "#ffd9d9", 3]] }), far = env.tall ? 1.6 : 1;
    s.scene.fog = new THREE.Fog("#fbc3b6", 9 * far, 17 * far);
    const A = 420, B = 300, geo = new THREE.PlaneGeometry(1, 1, A, B), cream = new THREE.Mesh(geo, clay("#fffaf5", { roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, side: THREE.DoubleSide, sheenColor: new THREE.Color("#ffd5cc") })); cream.castShadow = cream.receiveShadow = true; cream.frustumCulled = false; s.add(cream);
    const high = (r, a, k, turn) => { const q = ((a - turn) / 6.28318 + r * 0.95) % 1, d = Math.abs(((q + 1) % 1) - 0.5) * 2, ridge = (1 - (1 - d) ** 1.7) ** 1.5, near = Math.min(1, Math.max(0, (r - 0.35) / 1.3)); return k * (1.25 * Math.exp(-r * r * 0.55) + ridge * near * near * (0.56 * Math.exp(-r * 0.07)) + 0.12 * Math.sin(r * 1.3 + a * 2) * Math.min(1, r * 0.3)); };
    const white = clay("#fffaf6", { roughness: 0.25, clearcoat: 0.8 }), rose = clay("#f19a9f", { roughness: 0.16, clearcoat: 1 }), gold = new THREE.MeshPhysicalMaterial({ color: "#e9b77b", metalness: 1, roughness: 0.25 }), lathe = (p, m) => { const l = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(50), 90), m); l.castShadow = l.receiveShadow = true; return l; };
    const jar = bunch(lathe([[0.01, 0], [0.44, 0.0], [0.56, 0.07], [0.58, 0.28], [0.56, 0.46], [0.5, 0.5]], rose), put(tube(0.53, 0.53, 0.05, gold, 90), 0, 0.515, 0), lathe([[0.55, 0.54], [0.575, 0.58], [0.575, 0.74], [0.54, 0.8], [0.3, 0.815], [0.01, 0.82]], white)), leaf = clay("#fff6ee", { roughness: 0.4 }); for (let i = 0; i < 3; i++) { const l = put(orb(0.085, leaf, 0.5, 1, 0.14), (i - 1) * 0.062, 0.28 - Math.abs(i - 1) * 0.02, 0.585, jar); l.rotation.z = -(i - 1) * 0.65; } s.add(jar);
    return (ctx, t, sub) => {
      const k = ease.soft(span(t, -0.6, 2.2)), turn = -2.4 * (1 - ease.soft(span(t, 0, 3.4))) + 0.6, p = geo.attributes.position; for (let j = 0, n = 0; j <= B; j++) for (let i = 0; i <= A; i++, n++) { const r = 11 * (j / B) ** 1.5, a = (i / A) * 6.28318; p.setXYZ(n, Math.cos(a) * r, high(r, a, k, turn), -Math.sin(a) * r); } p.needsUpdate = true; geo.computeVertexNormals();
      const drop = ease.soft(span(t, 3, 3.75)); jar.position.set(0, high(0.3, 0, k, turn) + mix(3.2, -0.05, drop), 0); jar.visible = t > 2.95; jar.rotation.y = mix(-1.4, 0.12, ease.soft(span(t, 3, 4.4)));
      const a = ease.inOut(span(t, 0.9, 2.5)), b = ease.inOut(span(t, 2.9, 3.9)); sky(ctx, env.W, env.H, "#f59d96", "#fbc3b6", "#fbc3b6", "#fbc3b6"); if (a > 0.5) glow(ctx, env.W * mix(0.3, 0.5, b), env.H * mix(0.2, 0.42, b), env.H * 0.5, "255,246,220", (a - 0.5) * 1.6);
      const from = [mix(mix(0.2, 3.4, a), 0, b), mix(mix(8.6, 2.5, a), 2.6, b), mix(mix(2.6, 6.2, a), 6.2, b)], to = [mix(mix(0, -0.5, a), 0, b), mix(mix(0.2, 0.75, a), env.tall ? 1.35 : 1.42, b), 0]; s.view(from, to); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.12, "170,60,70");
    };
  },
});
