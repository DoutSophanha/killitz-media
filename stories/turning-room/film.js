// The room turns. A person walks calmly up the wall, and the picture never explains it.
import { blink, clay, corners, ease, lamp, orb, put, sky, slab, span, story, THREE, tube, tune, world } from "../../kit/story.js";
import { person } from "../../kit/people.js";

export default story({
  line: "See it another way.", bpm: 96, poster: 2.6,
  music: (m, s) => { tune(m, { mood: "epic", key: 43, scale: "minor" }); m.whoosh(s(1.5), 1, 0.7); m.whoosh(s(3), 1, 0.7); },
  scene: (env) => {
    const s = world(env, { back: 1.3, exposure: 1.05, light: { from: [0.5, 2, 5], strength: 1.1, reach: 6, color: "#ffe6c4" }, fill: "#3a3038" }), room = new THREE.Group(), R = 2.1, D = 9;
    s.add(room);
    const wall = (c, a) => { const g = new THREE.Group(), p = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, D), clay(c)); p.rotation.x = -Math.PI / 2; p.position.y = -R; p.receiveShadow = true; g.add(p); g.rotation.z = a; room.add(g); return g; };
    const floor = wall("#8a4b3a", 0), right = wall("#2f5d62", Math.PI / 2), top = wall("#e6d3b3", Math.PI), left = wall("#2f5d62", -Math.PI / 2);
    for (let i = -4; i <= 4; i++) { put(slab(R * 1.3, 0.012, 0.5, 0.005, clay(i % 2 ? "#d9a441" : "#b8433a")), 0, -R + 0.01, i * 0.5, floor); for (const w of [left, right]) if (i % 2 === 0) { put(slab(0.06, 0.06, 0.06, 0.02, clay("#d9a441")), 1.1, -R + 0.02, i, w); put(slab(0.9, 0.05, 0.7, 0.02, clay("#efe2c8")), 0.2, -R + 0.03, i, w); put(slab(0.74, 0.06, 0.54, 0.02, clay(["#e0793f", "#6aa6a1", "#c94f4f", "#e9b949", "#7a6aa8"][(i + 4) / 2])), 0.2, -R + 0.04, i, w); } }
    for (let i = -1; i < 2; i++) { const l = put(orb(0.2, lamp("#ffd9a0", 1.6)), 0, -R + 0.34, i * 2.6, top); l.castShadow = false; put(tube(0.03, 0.03, 0.3, clay("#3a2c28"), 12), 0, -R + 0.14, i * 2.6, top); const p = new THREE.PointLight("#ffcf94", 9, 9, 1.6); put(p, 0, -R + 0.5, i * 2.6, top); }
    put(slab(1.6, 2.9, 0.1, 0.04, clay("#5a3328")), 0, -0.6, -D / 2 + 0.1, room); put(orb(0.07, clay("#e9b949")), 0.55, -0.7, -D / 2 + 0.2, room);
    const end = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2), clay("#3f747a")); put(end, 0, 0, -D / 2, room);
    const p = person({ top: "#f2ead9", pants: "#22304a", hair: "#2b1a17", shoes: "#7a3b26", tie: "#b8433a", size: 0.98 }); s.add(p.group);
    return (ctx, t, sub) => {
      const a = (Math.PI / 2) * (ease.inOut(span(t, 0.9, 2)) + ease.inOut(span(t, 2.4, 3.5)));
      room.rotation.z = a * 0.001 + a;
      p.group.position.set(0, -R, 1.1); p.group.rotation.y = -Math.PI / 2 + 0.25 + Math.sin(t) * 0.1;
      const walk = t < 3.9 ? p.stride(t * 0.95, 0) : { mood: 2, hands: [[-0.42, 1, 0.1], [0.42, 1, 0.1]] };
      p.pose({ ...walk, mood: 1, blink: blink(t) });
      sky(ctx, env.W, env.H, "#1d1a20", "#1d1a20");
      s.view([Math.sin(t * 0.4) * 0.25, -0.5, 7.6 - t * 0.14], [0, -0.45, 0], { roll: a * 0.28 * Math.sin(Math.PI * span(t, 0.9, 3.5)) });
      s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.55);
    };
  },
});
