// In this town nobody may sit down. Then somebody brings a chair.
import { blink, bunch, corners, ease, glow, lamp, mix, move, put, span, story, THREE, tune, world } from "../../kit/story.js";
import { block, board, CROWD, cubeSky, group, player, tiles, town } from "../../kit/blocky.js";

const chair = (color, k = 1) => { const g = group(); block(1.1, 0.34, 0.95, color, 0, 0.16, 0, g, 0.08); block(1.1, 1, 0.28, color, 0, 0.3, -0.42, g, 0.09); for (const x of [-0.62, 0.62]) block(0.24, 0.66, 1, color, x, 0.1, 0, g, 0.08); for (const x of [-0.5, 0.5]) for (const z of [-0.36, 0.36]) block(0.12, 0.16, 0.12, "#7a4a2c", x, 0, z, g); g.scale.setScalar(k); return g; };
export default story({
  line: "Somebody has to start.", tall: 1.15, shade: [0.6, 0.6], bpm: 104, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "play", key: 50 }); m.boom(s(2.1), 0.9); m.click(s(2.15), 1); m.bell(s(3.8), 86, 0.9); },
  scene: (env) => {
    const s = world(env, { back: 1.5, fov: 30, light: { from: [5, 8, 7], strength: 2.5, reach: 11, color: "#ffe9c4" }, fill: "#b8a8c0" });
    s.add(tiles("#d9d3f2", "#cec6ec", env.tall ? { deep: 24, z: 7 } : { deep: 12, z: 1 }), tiles("#8ad96c", "#7ecf60", { z: -22, y: -0.01 }), town({ n: 8, z: -5.4, seed: 3 }));
    const sign = group(-3.3, 0, -1.2, s.scene); block(0.16, 2.2, 0.16, "#8a5a3c", 0, 0, 0, sign); block(1.5, 1.5, 0.12, "#fff", 0, 1.5, 0.05, sign, 0.1); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.075, 12, 48), lamp("#f0383e")); put(ring, 0, 2.25, 0.16, sign); const bar = block(1.1, 0.13, 0.05, lamp("#f0383e"), 0, 0, 0, null); put(bar, 0, 2.25, 0.18, sign).rotation.z = -0.78; block(0.44, 0.1, 0.05, "#2b2f55", 0, 2.13, 0.13, sign); block(0.1, 0.62, 0.05, "#2b2f55", -0.18, 1.95, 0.13, sign); block(0.1, 0.3, 0.05, "#2b2f55", 0.18, 1.88, 0.13, sign);
    const table = group(2.5, 0, 0.2, s.scene); block(0.2, 1.15, 0.2, "#8a5a3c", 0, 0, 0, table); block(1.5, 0.12, 0.9, "#fff", 0, 1.12, 0, table, 0.05); for (const x of [-0.4, 0.4]) { block(0.34, 0.07, 0.34, "#7fd6cb", x, 1.24, 0.1, table); block(0.2, 0.16, 0.2, "#ff8a3c", x, 1.3, 0.1, table); }
    const big = put(chair("#ff4f5e", 1.15), 0, 0, 1.1, s.scene), more = ["#ffcf3a", "#4fa8ff", "#2fc291", "#b07bff"].map((c, i) => put(chair(c, 0.95), [-3.4, -1.85, 1.95, 3.5][i], 0, [0.9, 0.1, 0.1, 0.9][i], s.scene));
    const hero = player({ shirt: "#ffcf3a", pants: "#3e5686", hair: "long", tint: "#b5482c", skin: "#f5cda6", shoes: "#4fa8ff", sole: "#3f8fe0" }), crowd = [CROWD[1], CROWD[2], CROWD[5], CROWD[3]].map((c) => player({ ...c, sole: c.shoes })); s.add(hero.g, ...crowd.map((c) => c.g));
    return (ctx, t, sub) => {
      const drop = move(t, 1.9, 2.25, ease.in), sit = move(t, 3.1, 3.45, ease.inOut), all = move(t, 3.6, 4.05, ease.inOut), calm = ease.inOut(span(t, 3.3, 4.6));
      big.position.y = drop < 1 ? mix(5.2, 0, drop) : Math.sin(span(t, 2.25, 2.5) * Math.PI) * 0.12; big.visible = t > 1.85;
      hero.g.position.set(mix(mix(-1.3, -1.45, drop), 0, sit), sit * 0.28, mix(1.9, 1.35, sit)); hero.g.rotation.y = mix(0.5, 0, sit); hero.pose({ mood: t < 2 ? "flat" : sit > 0.5 ? "open" : "smile", sit, blink: t < 1.8 ? 0.7 : blink(t), arms: sit > 0.9 ? [0.25, 0.25] : t > 2.2 ? [0, 0.1] : [0, 0], reach: t > 2.2 && sit < 0.5 ? [0, 0.9] : 0 });
      sign.rotation.z = move(t, 3.5, 4) * -1.45; sign.visible = t < 3.9; table.visible = t < 3.55;
      crowd.forEach((c, i) => { const a = [-2.85, 1.45, 3.45, -0.1][i], b = [-3.4, 1.95, 3.5, -1.85][i], z0 = [0.4, 0.5, 0.5, -1][i], z1 = [1.05, 0.25, 1.05, 0.25][i]; c.g.position.set(mix(a, b, all), all * 0.2, mix(z0, z1, all)); c.g.rotation.y = mix(t < 1.95 ? [0.3, 1, -1, 0][i] : Math.atan2(0 - a, 1.1 - z0) * 0.6, [0.25, -0.1, -0.25, 0.1][i], all); c.pose({ sit: all, mood: t < 1.95 ? "flat" : all > 0.5 ? ["open", "smile", "open", "smile"][i] : "oh", nod: t < 1.95 ? 0.14 : 0, blink: t < 1.95 ? 0.65 : blink(t, i), hop: i === 3 && t > 2 ? 0.62 * (1 - all) : 0, arms: t > 2.1 && all < 0.3 ? [0.5, 0.5] : all > 0.5 && i % 2 ? [0.9, 0.9] : [0, 0], reach: all * 0.3 }); });
      more.forEach((m, i) => m.scale.setScalar(0.0001 + 0.95 * ease.back(span(t, 3.45 + i * 0.05, 3.8 + i * 0.05))));
      cubeSky(ctx, env.W, env.H, t, { top: calm > 0.5 ? "#ff9f7a" : "#6cc0ff", low: calm > 0.5 ? "#ffe6b8" : "#dff4ff" }); if (calm > 0.5) glow(ctx, env.W * 0.5, env.H * 0.35, env.W * 0.5, "255,230,160", 0.6);
      const z = drop * (1 - calm); s.view([mix(0.3, 0, drop), mix(1.9, 1.7, z), mix(8.6, 8, z)], [mix(-0.3, 0, drop), mix(1.5, 1.15, z), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.15, "60,30,60");
    };
  },
});
