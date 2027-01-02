// The world stretches behind a face while the face stays the same size.
import { blink, clay, corners, ease, lamp, mix, orb, put, sky, slab, span, story, tune, world } from "../../kit/story.js";
import { person } from "../../kit/people.js";

export default story({
  line: "And then it hits you.", bpm: 90, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "tense", key: 40, scale: "minor" }); m.rise(s(1), s(3), 1); m.boom(s(3.1), 1); },
  scene: (env) => {
    const s = world(env, { floor: "#c58a5c", light: { from: [3, 7, 9], strength: 2, reach: 12, color: "#ffedd2" }, fill: "#8d8ca0" }), rows = 18;
    for (let i = 0; i < rows; i++) { const z = -i * 2 + 1, c = i % 2 ? "#4f9a94" : "#e9dcc0"; for (const x of [-1, 1]) { put(slab(0.5, 4.6, 1.9, 0.05, clay(c)), x * 2.5, 2.3, z, s.scene); put(slab(0.08, 1.1, 0.8, 0.03, clay(["#e0603f", "#f2c14e", "#2f5d62"][i % 3])), x * 2.2, 2.1, z, s.scene); } put(slab(5.4, 0.3, 0.5, 0.08, clay("#2f5d62")), 0, 4.6, z, s.scene); put(slab(4.4, 0.02, 0.9, 0.01, clay(i % 2 ? "#a9683f" : "#d9a877")), 0, 0.01, z, s.scene); const l = put(orb(0.13, lamp("#fff0c8", 1.5)), 0, 4.2, z, s.scene); l.castShadow = false; }
    put(slab(1.5, 3, 0.1, 0.04, clay("#e0603f")), 0, 1.5, -34, s.scene);
    const p = person({ top: "#f2c14e", pants: "#2b3352", hair: "#3a211a", skin: "#c98a63", size: 1, style: { long: 0.28, line: 0.3 } }); s.add(p.group); const V3 = (x, y, z) => [x, y, z];
    return (ctx, t, sub) => {
      const k = ease.inOut(span(t, 0.7, 3.5)), fov = mix(14, 78, k), half = Math.tan((fov * Math.PI) / 360), d = (env.tall ? 1.15 : 0.86) / half * 1.08;
      s.camera.fov = fov; s.camera.updateProjectionMatrix();
      const gasp = ease.soft(span(t, 1.9, 2.5));
      p.pose({ mood: t > 2.2 ? 2 : 0, brow: mix(0, 1, gasp), breathe: Math.sin(t * 3), hands: gasp > 0 ? [V3(mix(-0.4, -0.3, gasp), mix(1, 1.72, gasp), mix(0.06, 0.34, gasp)), V3(mix(0.4, 0.3, gasp), mix(1, 1.72, gasp), mix(0.06, 0.34, gasp))] : undefined, blink: t < 2 ? blink(t + 1.6) : 0 });
      sky(ctx, env.W, env.H, "#8d8ca0", "#8d8ca0");
      s.look([0, 2.1, d + 0.2], [0, env.tall ? 2.02 : 2.06, 0], Math.sin(t * 7) * 0.006 * k);
      s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.2 + k * 0.5);
    };
  },
});
