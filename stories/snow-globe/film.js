// A whole world in a glass ball. Shake it once and go inside.
import { bunch, clay, corners, ease, glow, house3, lamp, many, mix, orb, put, rand, sky, span, story, THREE, tree3, tune, world } from "../../kit/story.js";

export default story({
  line: "Keep your favorite day.", bpm: 92, poster: 2.2,
  music: (m, s) => { tune(m, { mood: "calm", key: 60, scale: "dream" }); m.every(s(0.3), m.beats, 0.5, (b, i) => m.bell(b, [84, 88, 91, 95, 91, 88][i % 6], 0.35)); m.whoosh(s(0.5), 0.6, 0.5); },
  scene: (env) => {
    const s = world(env, { floor: "#6a3b35", back: 1.45, fov: 26, exposure: 0.84, light: { from: [3, 7, 5], strength: 2.4, reach: 5, color: "#fff0d8" }, fill: "#4a3340", panels: [[0, 7, 2, 6, 3, "#fff", 4], [-5, 3, 4, 2, 5, "#bcd8ff", 4], [6, 2, 1, 2, 5, "#ffcf9a", 3]] });
    const g = new THREE.Group(), R = 1.3, wood = clay("#4b2420", { roughness: 0.35, clearcoat: 0.6 }); s.add(g);
    g.add(new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [1.05, 0], [1.1, 0.1], [0.95, 0.18], [0.98, 0.42], [0.84, 0.5], [0, 0.5]].map(([x, y]) => new THREE.Vector2(x, y)), 72), wood)); g.children[0].castShadow = g.children[0].receiveShadow = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.97, 0.025, 12, 72), clay("#e0b04f", { metalness: 0.6, roughness: 0.3 })); ring.rotation.x = Math.PI / 2; put(ring, 0, 0.3, 0, g);
    const inn = put(new THREE.Group(), 0, 1.5, 0, g), hill = orb(1.16, clay("#f2f6ff"), 1, 0.42, 1); put(hill, 0, -0.72, 0, inn);
    const h = put(house3(0.52, 0.34, 0.42, "#e8664d", "#fbfdff", { lit: true }), -0.16, -0.26, 0, inn); h.rotation.y = 0.35; put(new THREE.PointLight("#ffb65c", 2.4, 2, 2), 0.05, 0, 0.5, inn);
    for (const [x, z, q] of [[0.52, 0.1, 0.72], [0.34, -0.42, 0.9], [-0.66, -0.12, 0.66], [-0.5, 0.42, 0.34]]) { put(tree3(q, "#3f8f72", "#5a3a30", "pine"), x, -0.32 - (x * x + z * z) * 0.12, z, inn); }
    const man = put(bunch(put(orb(0.1, clay("#fff")), 0, 0.08, 0), put(orb(0.07, clay("#fff")), 0, 0.22, 0), put(orb(0.014, clay("#ff8a2c"), 1, 1, 2.4), 0, 0.22, 0.08)), 0.28, -0.26, 0.42, inn); man.scale.setScalar(1.1);
    const flakes = many(new THREE.SphereGeometry(1, 10, 8), lamp("#fff"), 240); flakes.castShadow = false; inn.add(flakes);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(R, 72, 54), new THREE.MeshPhysicalMaterial({ color: "#e8f4ff", roughness: 0.02, transparent: true, opacity: 0.13, envMapIntensity: 3, clearcoat: 1, depthWrite: false })); put(glass, 0, 1.5, 0, g);
    for (let i = 0; i < 22; i++) { const l = put(orb(0.05, lamp(["#ffcf7a", "#ff8a6a", "#9fd0ff"][i % 3], 1.3)), (i - 11) * 0.62 + rand(i), 1.4 + rand(i * 3) * 3.4, -6 - rand(i * 5) * 3, s.scene); l.castShadow = false; }
    return (ctx, t, sub) => {
      const sh = span(t, 0.25, 1.1), q = Math.sin(sh * Math.PI), go = ease.inOut(span(t, 2, 4.2));
      g.rotation.z = Math.sin(t * 24) * 0.14 * q; g.position.set(Math.sin(t * 24 + 1) * 0.1 * q, 0.32 * q, 0);
      const wild = 1 - ease.soft(span(t, 0.9, 5)) * 0.85;
      flakes.place((i, o) => { const r = 0.25 + rand(i) * 0.95, a = rand(i * 3) * 6.28 + t * (0.5 + rand(i * 7)) * (0.4 + wild * 2.4), y = ((rand(i * 5) * 2 + 20 - t * (0.16 + rand(i) * 0.16) + Math.sin(t * 5 + i) * 0.12 * wild) % 2) - 0.95, lim = Math.sqrt(Math.max(0.01, 1.44 - y * y)) * 0.98; o.position.set(Math.cos(a) * Math.min(r, lim), y + 0.08, Math.sin(a) * Math.min(r, lim)); o.scale.setScalar(sh > 0.1 ? 0.011 + rand(i) * 0.011 : 0.001); });
      sky(ctx, env.W, env.H, "#2c1a2a", "#4a2a33"); glow(ctx, env.cx, env.H * 0.5, env.W * 0.7, "255,170,110", 0.25);
      s.view([mix(0.9, -0.35, go), mix(2.4, 1.72, go), mix(7.6, env.tall ? 4.1 : 4, go)], [0, mix(1.45, env.tall ? 1.62 : 1.75, go), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.5);
    };
  },
});
