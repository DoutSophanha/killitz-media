// A player finds a giant egg and runs home with it. Everybody runs behind.
import { blink, bunch, clay, corners, ease, lamp, many, mix, move, orb, put, rand, span, story, THREE, tune, world } from "../../kit/story.js";
import { block, CROWD, cubeHouse, cubeSky, cubeTree, flat, group, player, tiles } from "../../kit/blocky.js";

export default story({
  line: "Worth every step.", tall: 1.15, shade: [0.6, 0.6], bpm: 138, poster: 2.8,
  music: (m, s) => { tune(m, { mood: "groove", key: 50 }); m.every(s(1.4), s(3.6), 0.25, (b, i) => m.click(b, i % 2 ? 0.4 : 0.8)); m.boom(s(4), 0.7); m.bell(s(4.1), 90, 1); },
  scene: (env) => {
    const s = world(env, { back: 1.75, fov: 34, light: { from: [-5, 8, 7], strength: 2.5, reach: 12, color: "#fff0d0" }, fill: "#9fc0b8" });
    s.add(tiles("#7fd88a", "#74cd7f", env.tall ? { z: 0, deep: 60 } : { z: -8, deep: 44 })); const road = group(0, 0, 0, s.scene), egg = group(0, 0, 0, s.scene), shell = clay("#fff6e0", { roughness: 0.3, clearcoat: 0.8 });
    for (let i = 0; i < 22; i++) { const q = i % 2 ? 1 : -1; put(cubeTree(2 + rand(i) * 1.2, ["#3fb56a", "#58c95f", "#2fa57a"][i % 3]), q * (4.3 + rand(i * 3) * 2.6), 0, 3 - i * 1.5, road); } for (let i = 0; i < 20; i++) block(2.6, 0.06, 0.9, i % 2 ? "#ffe3a0" : "#ffd98a", 0, 0, 7 - i * 1.5, road);
    const body = put(orb(0.95, shell, 1, 1.25, 1), 0, 1.18, 0, egg); [[0, 0.4, 1, "#ff6f9f", 0.25], [-0.62, -0.1, 0.85, "#4fa8ff", 0.2], [0.6, -0.2, 0.9, "#ffb52e", 0.22], [0.05, -0.62, 0.9, "#8a62ff", 0.18], [0.55, 0.65, 0.6, "#2fc291", 0.17], [-0.5, 0.75, 0.55, "#ffb52e", 0.15]].forEach(([x, y, z, c, r]) => { const v = new THREE.Vector3(x, y, z).normalize(); const d = put(orb(r, flat(c), 1, 1, 0.16), v.x * 0.94, v.y * 1.18, v.z * 0.94, body); d.lookAt(v.x * 9, v.y * 7, v.z * 9); });
    const half = (top) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.95, 40, 20, 0, 6.2832, top ? 0 : 1.75, top ? 1.15 : 1.4), clay("#fff6e0", { side: THREE.DoubleSide, roughness: 0.35 })); m.scale.y = 1.25; m.castShadow = true; return m; }, low = put(half(false), 0, 1.18, 0, egg), cap = put(half(true), 0, 1.18, 0, egg);
    const chick = group(0, 0, 0, egg); block(1.25, 1.1, 1.1, "#ffd23a", 0, 0.5, 0, chick, 0.16); for (const q of [-1, 1]) { block(0.13, 0.24, 0.04, "#1d1a2b", q * 0.3, 1.12, 0.55, chick); block(0.05, 0.07, 0.03, "#fff", q * 0.3 + 0.03, 1.25, 0.575, chick, 0.01); block(0.2, 0.1, 0.03, "#ff9f6a", q * 0.45, 0.94, 0.55, chick, 0.01); const w = block(0.16, 0.5, 0.6, "#ffbe1f", q * 0.7, 0.62, 0, chick, 0.06); w.rotation.z = q * 0.5; } block(0.34, 0.2, 0.3, "#ff8a2e", 0, 0.92, 0.65, chick, 0.05); 
    const nest = group(0, 0, 0, s.scene); for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; const b = block(0.72, 0.3, 0.26, ["#b9783f", "#a5672f", "#c98a4c"][i % 3], Math.cos(a) * 1.05, 0.02 + (i % 2) * 0.16, Math.sin(a) * 1.05, nest); b.rotation.y = -a + 1.57 + (i % 3) * 0.2; }
    const house = put(cubeHouse(4, 2.9, "#ff8a66", { roof: "#fff" }), 2.9, 0, -2.4, s.scene), hero = player({ shirt: "#3f7bff", pants: "#2b3566", hat: "beanie", cap: "#ff4f5e" }), crowd = CROWD.slice(0, 5).map((c) => player(c)); s.add(hero.g, ...crowd.map((c) => c.g));
    return (ctx, t, sub) => {
      const A = t < 1.35, C = t >= 3.7, hatch = C ? ease.back(span(t, 4, 4.4)) : 0, run = (t - 1.35) * 2.6; nest.visible = A; house.visible = C; road.position.z = A || C ? 0 : (run * 3.2) % 3;
      body.visible = hatch < 0.01; low.visible = cap.visible = chick.visible = hatch >= 0.01; cap.position.set(0, mix(1.18, 1.72, hatch), 0); cap.scale.set(mix(1, 0.8, hatch), mix(1.25, 0.85, hatch), mix(1, 0.8, hatch)); cap.rotation.z = -hatch * 0.16; chick.position.y = mix(-0.5, 0.32, hatch);
      if (A) { egg.position.set(0.3, 0.1, 0); egg.scale.setScalar(1.15); egg.rotation.set(0, 0, Math.sin(t * 16) * 0.05); hero.g.position.set(-1.9, 0, 0.9); hero.g.rotation.y = 0.9; hero.pose({ mood: "open", arms: [0.85, 0.85], hop: Math.abs(Math.sin(t * 7)) * 0.15, blink: blink(t) }); }
      else if (!C) { const h = Math.abs(Math.cos(run * 6.283)) * 0.12; hero.g.position.set(0, 0, 2); hero.g.rotation.y = 0; hero.pose({ walk: run, run: 1, mood: "open" }); hero.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 2.75)); egg.position.set(0, 1.62 + h, 2); egg.scale.setScalar(0.8); egg.rotation.set(0, 0, Math.sin(run * 6.283) * 0.1); }
      else { egg.position.set(0.1, 0, 1); egg.scale.setScalar(1.15); egg.rotation.set(0, 0, 0); hero.g.position.set(-1.6, 0, 1.5); hero.g.rotation.y = 0.55; hero.pose({ mood: "open", arms: [0.8, 0.8], hop: Math.abs(Math.sin(t * 6)) * 0.14, blink: blink(t) }); }
      crowd.forEach((c, i) => { c.g.visible = !A; if (C) { c.g.position.set([-3.9, -2.9, 2, 3.2, -5][i], 0, [0.5, -0.5, 0.6, 1, -0.3][i]); c.g.rotation.y = [0.7, 0.4, -0.6, -0.8, 0.8][i]; c.pose({ mood: "open", arms: [0.9, 0.9], hop: Math.abs(Math.sin(t * 6 + i)) * 0.15 }); } else { c.g.position.set([-1.9, 1.95, -0.95, 1.1, -3][i], 0, [-0.5, -0.9, -2.2, -2.7, -2.6][i] + Math.sin(t * 3 + i) * 0.2); c.g.rotation.y = 0; c.pose({ walk: run * 1.1 + i * 0.27, run: 1, mood: i % 2 ? "oh" : "open", reach: [0.9, 0.9] }); } });
      cubeSky(ctx, env.W, env.H, t, C ? { top: "#ff9fb0", low: "#fff0c8" } : {});
      if (A) s.view([0.2, 1.9, 7.6], [-0.3, 1.4, 0]); else if (!C) s.view([0.9, 1.3, 9.2], [0, 1.9, 0], { roll: Math.sin(run * 6.283) * 0.012 }); else s.view([0, 1.9, 9.2], [0, 2, 0]);
      s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.16);
    };
  },
});
