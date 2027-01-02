// Ships that turn so slowly and so softly that it looks like a dance.
import { bunch, clay, corners, ease, glow, lamp, mix, orb, pill, put, rand, sky, span, stars, story, THREE, tube, tune, world } from "../../kit/story.js";

export default story({
  line: "Everything can dance.", shade: [0, 0.45], bpm: 96, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "calm", key: 48, scale: "major" }); m.every(0, m.beats, 1.5, (b) => { m.pluck(b, 60, 0.5); m.pluck(b + 0.5, 67, 0.35); m.pluck(b + 1, 67, 0.35); }); m.roll(s(3.8), [72, 76, 79, 84], "bell", 0.7, 0.1); },
  scene: (env) => {
    const s = world(env, { back: 1.95, fov: 32, exposure: 1, light: { from: [7, 5, 5], strength: 3.4, reach: 9, color: "#fff0d6" }, fill: "#2a2f5a", panels: [[6, 4, 4, 4, 6, "#ffe2c0", 4], [-6, 1, 2, 3, 6, "#6f8fff", 2.5]] });
    const planet = put(orb(9, clay("#ff8f70", { roughness: 1, sheen: 1 })), 0, -11.2, -6, s.scene); planet.castShadow = false; for (const [a, c, w] of [[0.3, "#ffb58a", 0.5], [0.62, "#e8607a", 0.34], [0.95, "#ffd0a0", 0.3]]) { const r = new THREE.Mesh(new THREE.TorusGeometry(Math.cos(a) * 9, w, 20, 120), clay(c, { roughness: 1 })); r.rotation.x = Math.PI / 2; r.scale.z = 0.5; r.position.y = Math.sin(a) * 9 * 0.992; planet.add(r); }
    // A ship is a dancer: a slim body, a round head of glass and a skirt of sails.
    const ship = (c, d) => { const g = new THREE.Group(), skirt = new THREE.Group(), white = clay("#fff6ea", { roughness: 0.28, clearcoat: 0.8 }), col = clay(c, { roughness: 0.35, clearcoat: 0.5, side: THREE.DoubleSide }), gold = clay("#ffcf6a", { roughness: 0.25, metalness: 0.5 }); put(pill(0.25, 1.15, white), 0, 0.2, 0, g); put(orb(0.3, clay("#8fd4ff", { roughness: 0.08, clearcoat: 1 })), 0, 1.16, 0, g); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.05, 14, 48), gold); ring.rotation.x = Math.PI / 2; put(ring, 0, 0.98, 0, g); put(tube(0.3, 0.44, 0.24, gold), 0, -0.6, 0, g); put(orb(0.16, lamp("#ffe2a0", 1.5), 1, 1.5, 1), 0, -0.84, 0, g);
      put(skirt, 0, -0.06, 0, g); put(tube(0.33, 0.33, 0.16, gold), 0, 0, 0, skirt); for (let i = 0; i < 9; i++) { const m = new THREE.Group(), p = put(orb(0.56, i % 3 ? col : clay(d, { roughness: 0.35 }), 1, 0.06, 0.48), 0.82, 0, 0, m), e = put(tube(0.02, 0.02, 0.6, gold, 8), 0.5, 0, 0, m); e.rotation.z = Math.PI / 2; m.rotation.set(0, i * 0.698, -0.24, "YXZ"); skirt.add(m); } for (let i = 0; i < 4; i++) { const w = put(orb(0.045, lamp("#ffe2a0", 1.4)), Math.sin(i * 0.5 - 0.7) * 0.235, 0.5, Math.cos(i * 0.5 - 0.7) * 0.235, g); w.castShadow = false; } g.skirt = skirt; s.add(g); return g; };
    const A = ship("#ff5f7a", "#fff6ea"), B = ship("#35c4b5", "#fff6ea"), more = Array.from({ length: 8 }, (_, i) => { const g = ship(["#ffb83f", "#8a7bff", "#ff5f7a", "#35c4b5"][i % 4], "#fff6ea"); g.scale.setScalar(0.62); return g; });
    return (ctx, t, sub) => {
      const meet = ease.inOut(span(t, 0.9, 2.6)), all = ease.inOut(span(t, 2.9, 4.3)), a = (t - 2.8) * 0.75 + 0.35; const r = mix(4.2, 1.5, meet);
      A.position.set(mix(-0.3, -Math.cos(a) * r, meet), mix(0.5, 0.45, meet) + Math.sin(t) * 0.08, mix(1.5, Math.sin(a) * r, meet)); B.position.set(mix(6, Math.cos(a) * r, meet), 0.45 + Math.sin(t + 2) * 0.08, mix(-3, -Math.sin(a) * r, meet)); const lean = 0.2 * meet; A.rotation.set(0.1, 0, mix(-0.35, lean * Math.cos(a), meet)); B.rotation.set(0.1, 0, mix(0.3, -lean * Math.cos(a), meet)); A.skirt.rotation.y = t * 1.1; B.skirt.rotation.y = -t * 1.1;
      more.forEach((g, i) => { const q = i * 0.785 + t * 0.32, d = mix(13, 4.5, all); g.visible = all > 0; g.position.set(Math.cos(q) * d, mix(-1, 0.3, all) + Math.sin(t * 1.2 + i * 1.57) * 0.12, Math.sin(q) * d * 0.85 - 0.4); g.rotation.set(0.1, 0, -Math.cos(q) * 0.22); g.skirt.rotation.y = (i % 2 ? -1 : 1) * t * 1.2; });
      sky(ctx, env.W, env.H, "#0b0f33", "#1d1b55", "#5a2a6a"); stars(ctx, env.W, env.H, t * 0.3, 240); glow(ctx, env.W / 2, env.H * (env.tall ? 0.66 : 0.95), env.W * 0.75, "255,130,120", 0.55); glow(ctx, env.W * 0.86, env.H * 0.2, 360, "255,225,170", 0.55);
      s.view([mix(mix(1.1, 0, meet), 0, all), mix(mix(0.7, 1.9, meet), 5.4, all), mix(mix(8.2, 8.6, meet), 14, all)], [0, mix(mix(0.62, 0.35, meet), env.tall ? 0 : 0.6, all), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.42, "4,4,26");
    };
  },
});
