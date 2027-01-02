// In this town everybody wears one shoe. One person has two, and somebody small has none.
import { blink, corners, ease, mix, move, span, story, tune, world } from "../../kit/story.js";
import { CROWD, cubeSky, player, tiles, town } from "../../kit/blocky.js";

export default story({
  line: "One is for you.", tall: 1.3, shade: [0.48, 0.6], bpm: 112, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "play", key: 55 }); m.click(s(2), 1); m.boom(s(2.1), 0.6); m.bell(s(3.9), 88, 0.9); },
  scene: (env) => {
    const s = world(env, { back: 1.75, fov: 30, light: { from: [-5, 9, 8], strength: 2.5, reach: 11, color: "#fff2d8" }, fill: "#9fb8cc" });
    s.add(tiles("#f2e3c6", "#ead7b4", env.tall ? { deep: 22, z: 8 } : { deep: 10, z: 2 }), tiles("#8ad96c", "#7ecf60", { z: -20, y: -0.01 }), town({ n: 8, z: -5.2 }));
    const hero = player({ shirt: "#3f7bff", pants: "#2b3566", shoes: "#ff3b3b", hat: "cap", cap: "#ffcf3a" }), kid = player({ shirt: "#ff8ac4", pants: "#7a5bd0", shoes: "#ff3b3b", hair: "bun", tint: "#5a3322", bare: [true, true] });
    const crowd = CROWD.slice(0, 5).map((c, i) => player({ ...c, shoes: ["#ff5fa8", "#2fc291", "#ff8a3c", "#4fa8ff", "#8a62ff"][i], bare: i % 2 ? [true, false] : [false, true] }));
    for (const p of [hero, kid, ...crowd]) for (const l of p.legs) { l.shoe.scale.set(1.25, 1.55, 1.45); l.shoe.position.set(0, 0.25, -0.02); l.foot.scale.set(1.05, 1.2, 1.25); l.foot.position.y = 0.09; }
    s.add(hero.g, kid.g, ...crowd.map((c) => c.g)); kid.g.scale.setScalar(0.72);
    return (ctx, t, sub) => {
      const stare = move(t, 1.9, 2.3, ease.inOut), give = move(t, 3.3, 4, ease.inOut), walk = t < 2, hx = mix(-5.5, 0, span(t, 0.9, 2));
      hero.g.position.set(mix(hx, -0.72, give), 0, 1.5); hero.g.rotation.y = mix(1.3, mix(0, 0.15, give), stare); hero.wear(0, true); hero.wear(1, give < 0.5);
      hero.pose({ walk: walk ? t * 1.5 : null, mood: walk ? "smile" : give > 0.4 ? "open" : "oh", nod: (stare - give) * 0.45, blink: blink(t), arms: [give * 0.85, give * 0.1], hop: give === 1 ? Math.abs(Math.sin(t * 6)) * 0.16 : 0 });
      kid.g.position.set(mix(5, 0.62, move(t, 2.7, 3.6)), 0, 1.7); kid.g.rotation.y = -0.15; kid.wear(1, give > 0.5); kid.pose({ mood: give > 0.4 ? "open" : "sad", arms: [give * 0.2, give * 0.95], hop: give === 1 ? Math.abs(Math.sin(t * 6 + 1)) * 0.3 : 0 });
      crowd.forEach((c, i) => { const from = [-2.5, -0.5, 0.9, 5.6, -5.5][i] + Math.min(t, 2) * 0.5 * (i % 2 ? -1 : 1), to = [-3.3, -1.9, 1.7, 3.1, 4.4][i], z = mix([1, 0.4, 1.3, -1.6, -1][i], [0.5, -0.5, -0.5, 0.5, -0.4][i], stare); c.g.position.set(mix(from, to, stare), 0, z); c.g.rotation.y = mix(i % 2 ? -0.4 : 0.4, Math.atan2(-to, 1.5 - z) * 0.55, stare); c.pose({ walk: walk ? (t - 0.8) * 1.3 + i * 0.5 + 0.05 : null, mood: walk ? "smile" : give > 0.5 ? "open" : "oh", nod: (stare - give) * 0.3, reach: [0, i < 2 ? 0 : 0], arms: give > 0.5 ? [0.9, 0.9] : [0, 0], blink: blink(t, i), hop: give === 1 ? Math.abs(Math.sin(t * 6 + i)) * 0.14 : 0 }); });
      cubeSky(ctx, env.W, env.H, t); const near = stare * (1 - give);
      s.view([mix(0.2, 0, stare), mix(mix(0.5, 0.75, near), 1.5, give), mix(mix(6.3, 6.2, near), 8, give)], [0, mix(mix(0.86, 1, near), 1.55, give), 0.5]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.14);
    };
  },
});
