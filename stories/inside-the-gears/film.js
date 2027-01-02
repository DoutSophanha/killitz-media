// A small worker rides through the inside of a giant machine.
import { blink, buddy, clay, corners, ease, mix, orb, put, sky, slab, span, story, THREE, tube, tune, world } from "../../kit/story.js";

export default story({
  line: "Small parts. Big things.", bpm: 116, poster: 2.3,
  music: (m, s) => { tune(m, { mood: "play", key: 50, scale: "minor" }); m.every(0, m.beats, 0.5, (b, i) => m.click(b, i % 4 ? 0.3 : 0.8)); m.bell(s(3.6), 84, 1); },
  scene: (env) => {
    const s = world(env, { back: 1.5, light: { from: [4, 7, 8], strength: 2.6, reach: 8, color: "#fff0d8" }, fill: "#5d5148" });
    const gear = (n, r, d, color) => { const sh = new THREE.Shape(), w = Math.PI / n; for (let i = 0; i < n; i++) { const a = i * w * 2; for (const [q, e] of [[-0.55, r * 0.9], [-0.3, r * 1.08], [0.3, r * 1.08], [0.55, r * 0.9]]) sh[i || q > -0.5 ? "lineTo" : "moveTo"](Math.cos(a + q * w) * e, Math.sin(a + q * w) * e); } sh.closePath(); for (let i = 0; i < 5; i++) { const a = i * 1.2566, h = new THREE.Path(); h.absarc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, r * 0.17, 0, 7, true); sh.holes.push(h); } const g = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 20 }), clay(color, { roughness: 0.4, metalness: 0.15 })); g.castShadow = g.receiveShadow = true; const hub = tube(r * 0.17, r * 0.17, d + 0.24, clay("#3a2f38"), 32); hub.rotation.x = Math.PI / 2; hub.position.z = d / 2; g.add(hub); return g; };
    const G = [[16, 1.6, 0, 0, "#e2a13c", 1], [10, 1, -2.52, 0.5, "#d85a3f", -1.6], [12, 1.2, 2.55, 1, "#4f9a94", -1.333], [8, 0.8, 0.6, -2.4, "#f0e3c8", -2], [20, 2, -3.0, -2.75, "#4f9a94", 0.8], [14, 1.4, 3.1, -1.75, "#d85a3f", 1.15], [12, 1.2, -2.7, 3.3, "#f0e3c8", 1.3333], [18, 1.8, 1.9, 4.1, "#e2a13c", 0.89], [22, 2.2, -5.4, 2.2, "#6b5a73", 0.7], [22, 2.2, 5.9, 3, "#6b5a73", 0.7], [16, 1.6, 6, -2, "#e2a13c", -1], [16, 1.6, -6.4, -1.9, "#e2a13c", -1]].map(([n, r, x, y, c, v], i) => { const g = put(gear(n, r, 0.5, c), x, y, i > 5 ? -0.85 : 0, s.scene); return Object.assign(g, { v, r }); });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), clay("#33263a")); wall.receiveShadow = true; put(wall, 0, 0, -1.4, s.scene);
    const b = buddy({ color: "#3f8fd0", face: "#f3c9a5", limbs: "#3f8fd0", shape: ({ body, top }) => { put(orb(0.24, clay("#f2c14e"), 1, 0.66, 1), 0, top - 0.1, 0, body); put(tube(0.3, 0.3, 0.03, clay("#f2c14e")), 0, top - 0.1, 0.05, body); } }); b.group.scale.setScalar(0.92); s.add(b.group);
    const sp = put(slab(0.07, 0.5, 0.05, 0.02, clay("#c9ccd6", { metalness: 0.6, roughness: 0.3 })), 0, -0.34, 0.1, b.arms[1]);
    return (ctx, t, sub) => {
      G.forEach((g) => (g.rotation.z = -t * 0.9 * g.v));
      const u = t * 0.9, a = Math.PI * 0.72 - span(t, 0, 2.6) * 1.55, one = t < 2.6, hop = Math.sin(span(t, 2.45, 2.95) * Math.PI), A = [Math.cos(a) * 1.78, Math.sin(a) * 1.78], B0 = [1.15 + 0.35, 1.72], q = ease.inOut(span(t, 2.5, 2.95)), ang = Math.PI * 0.72 + (t - 2.95) * 0.35 - 0.1, B = [2.55 + Math.cos(Math.PI * 0.62 - Math.max(0, t - 2.9) * 0.28) * 1.38, 1 + Math.sin(Math.PI * 0.62 - Math.max(0, t - 2.9) * 0.28) * 1.38];
      b.group.position.set(mix(A[0], B[0], q), mix(A[1], B[1], q) + hop * 0.6 - 0.02, 0.3); b.group.rotation.y = 0.5;
      b.pose({ walk: hop > 0.05 || t > 4.6 ? null : t * 1.5, arms: [hop, t > 3.6 ? 0.95 : hop], mood: 1, blink: blink(t), turn: -0.1, tip: one ? (Math.PI / 2 - a) * -0.16 : 0 });
      sky(ctx, env.W, env.H, "#33263a", "#33263a");
      const f = env.tall ? 0.9 : 1, x = mix(-0.1, 1.5, ease.inOut(span(t, 1.8, 3.6)));
      s.view([x + 1.2, 1.5, 9.5], [x * f, mix(1.5, 2, q), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.55);
    };
  },
});
