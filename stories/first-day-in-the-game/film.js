// A new player with plain clothes arrives. Nobody has to be new alone.
import { blink, clay, corners, ease, glow, lamp, many, mix, move, put, rand, span, story, THREE, tube, tune, world } from "../../kit/story.js";
import { block, chip, CROWD, cubeSky, group, onPicture, player, tiles, town } from "../../kit/blocky.js";

export default story({
  line: "Nobody stays new.", tall: 1.25, shade: [0.48, 0.45], bpm: 96, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "calm", key: 52 }); m.roll(s(0.2), [64, 71, 76, 83], "bell", 0.7, 0.07); m.pop(s(2.6), 0.9, 72); m.bell(s(3.8), 88, 0.8); },
  scene: (env) => {
    const s = world(env, { back: 1.5, fov: 30, light: { from: [5, 9, 7], strength: 2.4, reach: 11, color: "#fff0dc" }, fill: "#a8b4d8" });
    s.add(tiles("#bfe3ff", "#b0d9fa", env.tall ? { deep: 24, z: 7 } : { deep: 12, z: 1 }), tiles("#8ad96c", "#7ecf60", { z: -22, y: -0.01 }), town({ n: 8, z: -5.6, seed: 5 }));
    const pad = group(0, 0, 1, s.scene), ring = lamp("#fff", 1.2), beam = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 5, 4, 1, true), new THREE.MeshBasicMaterial({ color: "#fff", transparent: true, opacity: 0.35, side: THREE.BackSide, depthWrite: false })); beam.rotation.y = Math.PI / 4; put(beam, 0, 2.5, 0, pad); block(2, 0.12, 2, "#7a8cff", 0, 0, 0, pad, 0.05); block(1.6, 0.14, 1.6, ring, 0, 0, 0, pad, 0.05); block(1.36, 0.16, 1.36, "#a9b6ff", 0, 0, 0, pad, 0.04);
    const G = "#c9ccd6", hero = player({ shirt: G, pants: "#a3a8b8", sleeves: G, skin: "#f2c49b", tint: "#8a7468", shoes: "#b9bdca" }), cap = group(0, 0, 0, hero.head), scarf = group(0, 0, 0, hero.body); block(0.72, 0.22, 0.64, "#ff4f6a", 0, 0.47, 0, cap, 0.05); block(0.62, 0.07, 0.3, "#ff4f6a", 0, 0.47, 0.44, cap); block(0.2, 0.2, 0.03, "#ffe27a", 0, 0.49, 0.325, cap); block(0.6, 0.14, 0.4, "#ffcf3a", 0, 0.42, 0, scarf); block(0.14, 0.34, 0.06, "#ffcf3a", 0.14, 0.14, 0.18, scarf);
    const friend = player({ shirt: "#8a62ff", pants: "#2f3a5c", skin: "#8a5a40", tint: "#1e1518", hair: "bun", shoes: "#ffcf3a" }), gift = group(0, 0, 0, s.scene); block(0.72, 0.22, 0.64, "#ff4f6a", 0, 0, 0, gift, 0.05); block(0.62, 0.07, 0.3, "#ff4f6a", 0, 0, 0.44, gift); block(0.2, 0.2, 0.03, "#ffe27a", 0, 0.02, 0.325, gift);
    const crowd = CROWD.filter((_, i) => i !== 2).map((c) => player(c)); s.add(hero.g, friend.g, ...crowd.map((c) => c.g));
    return (ctx, t, sub) => {
      const come = ease.inOut(span(t, 1.2, 2.2)), wear = move(t, 2.95, 3.25, ease.inOut), cheer = ease.inOut(span(t, 3.4, 4.1)), land = ease.out(span(t, 0, 0.5)), jump = t > 4 ? Math.abs(Math.sin(t * 6)) * 0.15 : 0;
      hero.g.position.set(mix(0, -0.5, come), 0.16 + (1 - land) * 2.4, 1.2); hero.g.rotation.y = mix(0, mix(0.75, 0.12, cheer), come); hero.pose({ mood: t < 1.6 ? "sad" : t < 2.6 ? "oh" : "open", look: t < 1.3 ? Math.sin(t * 2.4) * 0.35 : 0, arms: [cheer * 0.9, cheer * 0.1], blink: blink(t), hop: jump }); cap.visible = wear > 0.9; scarf.visible = wear > 0.9;
      friend.g.position.set(mix(6, 1.05, come), come > 0.95 ? 0.16 * 0 : 0, 1.35); friend.g.rotation.y = mix(-1.3, mix(-0.75, -0.12, cheer), come); friend.pose({ walk: come > 0 && come < 1 ? t * 2 : null, mood: "open", reach: (1 - cheer) * 0.85, arms: [cheer * 0.1, cheer * 0.9], blink: blink(t, 1), hop: jump * 0.8 });
      gift.visible = come > 0 && wear <= 0.9; gift.position.set(mix(friend.g.position.x - 0.52, hero.g.position.x, wear), mix(0.95, 1.65, wear) + Math.sin(wear * Math.PI) * 0.4, 1.35 + 0.35 * (1 - wear)); gift.rotation.y = mix(-0.6, 0.6, wear);
      crowd.forEach((c, i) => { const x = [-4.3, -2.9, 3, 4.4, -3.6][i], z = [-1.9, -2.6, -2.4, -1.6, -0.6][i], w = (1 - cheer) * 1; c.g.position.set(mix(x + Math.sin(t * 0.7 + i * 2) * 0.6, x * 0.85, cheer), 0, mix(z, z + 1.2, cheer)); c.g.rotation.y = mix(Math.cos(t * 0.7 + i * 2) > 0 ? 1.4 : -1.4, -x * 0.06, cheer); c.pose({ walk: w > 0.1 ? t * 1.2 + i * 0.3 : null, mood: cheer > 0.5 ? "open" : "smile", arms: cheer > 0.5 ? [0.9, 0.9] : [0, 0], hop: cheer > 0.9 ? Math.abs(Math.sin(t * 6 + i)) * 0.15 : 0 }); });
      beam.material.opacity = 0.5 * (1 - span(t, 0.5, 2)); cubeSky(ctx, env.W, env.H, t, { top: "#7a9cff", low: "#ffe4ee" });
      const a = come * (1 - cheer); s.view([0.2, mix(1.9, 1.6, a), mix(8.4, 5.9, a)], [mix(0, 0.2, come), mix(1.55, 1.12, a), 0.6]); s.paint(ctx, sub);
      if (t < 4) { const [x, y] = onPicture(s, env, hero.g.position.x, hero.g.position.y + 2.15, 1.2); ctx.globalAlpha = 1 - span(t, 2, 2.3); chip(ctx, x, y, "New here", { size: env.tall ? 40 : 38, back: "#3a3f6a" }); ctx.globalAlpha = 1; } corners(ctx, env.W, env.H, 0.14, "40,30,90");
    };
  },
});
