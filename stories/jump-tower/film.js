// Floating blocks over lava, and one last jump.
import { bunch, clay, corners, dot, ease, glow, lamp, many, mix, move, put, rand, sky, span, story, THREE, tune, world } from "../../kit/story.js";
import { block, confetti, group, player } from "../../kit/blocky.js";

const PATH = [[-7.5, 0.2, 0], [-5.2, 0.5, -0.4], [-3.1, 1, 0.3], [-1.2, 1.5, 0], [0.9, 2, 0], [4.1, 2.5, 0]], COLORS = ["#ff5f7a", "#ffb52e", "#5fe08a", "#3fc6ff", "#b07bff"];
export default story({
  line: "Jump anyway.", tall: 1.1, bpm: 132, poster: 2.8,
  music: (m, s) => { tune(m, { mood: "epic", key: 46, scale: "minor" }); for (let i = 0; i < 4; i++) m.pop(s(0.3 + i * 0.5), 0.8, 60 + i * 4); m.boom(s(3.5), 1); m.roll(s(3.6), [70, 74, 77, 82], "bell", 0.8, 0.08); },
  scene: (env) => {
    const s = world(env, { back: 1.5, fov: 34, light: { from: [-4, 10, 7], strength: 2.3, reach: 12, color: "#ffe2d0" }, fill: "#7a4a7a" }), pads = PATH.slice(0, 5).map(([x, y, z], i) => { const g = group(x, y, z, s.scene); block(1.35, 0.42, 1.35, COLORS[i], 0, -0.42, 0, g, 0.07); block(1.05, 0.06, 1.05, "#fff", 0, -0.02, 0, g, 0.02).material = clay("#fff", { transparent: true, opacity: 0.35 }); return g; });
    const end = group(5.1, 2.5, 0, s.scene); block(3.2, 0.55, 2.4, "#ffcf3a", 0, -0.55, 0, end, 0.08); block(2.6, 0.5, 1.8, "#ff9f2e", 0, -1.05, 0, end, 0.08); block(0.12, 2.5, 0.12, "#fff", 0.95, 0, -0.4, end); const flag = block(1, 0.66, 0.08, "#ff4f6a", 1.5, 1.8, -0.4, end); block(0.3, 0.3, 0.1, "#fff", 1.5, 1.98, -0.38, end);
    const lava = many(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: "#fff", toneMapped: false }), 1200), c = new THREE.Color(), posts = many(new THREE.BoxGeometry(1, 1, 1), clay("#4a2a5e"), 30); lava.castShadow = lava.receiveShadow = false; s.add(lava, posts); lava.setColorAt(0, c);
    posts.place((i, o) => { const h = 4 + rand(i) * 8; o.position.set((i - 15) * 1.7 + rand(i * 3), h / 2 - 4, -9 - rand(i * 5) * 6); o.scale.set(1.2 + rand(i * 7), h, 1.4); });
    const hero = player({ shirt: "#2fd0c0", pants: "#2b2f55", hair: "spiky", tint: "#ff7a2e", shoes: "#ffcf3a" }); s.add(hero.g);
    return (ctx, t, sub) => {
      const hops = [0.15, 0.65, 1.15, 1.6, 2.35, 3.5], i = Math.max(0, hops.findLastIndex((h) => t >= h)), last = t >= 3.5, k = last ? 1 : span(t, hops[i], hops[i + 1]), from = PATH[i], to = PATH[Math.min(5, i + 1)], air = i === 4 ? span(k, 0.12, 1) : ease.inOut(span(k, 0.25, 1)), h = last ? 0 : Math.sin(air * Math.PI) * (i === 4 ? 1.15 : 0.7);
      hero.g.position.set(mix(from[0], to[0], last ? 1 : air), mix(from[1], to[1], last ? 1 : air) + h, mix(from[2], to[2], last ? 1 : air)); hero.g.rotation.y = last ? 0.1 : i === 4 ? 0.95 : 0.95; if (last) hero.g.position.x = mix(4.1, 4.9, move(t, 3.5, 4));
      const fly = !last && air > 0.02 && air < 0.98; hero.pose({ walk: fly ? 0.25 : null, run: 1, arms: last ? [1, 1] : fly ? [0.85, 0.85] : [0, 0], mood: last ? "open" : i === 4 ? "oh" : "smile", hop: last ? Math.abs(Math.sin(t * 6)) * 0.2 : 0, lean: fly ? 0.15 : 0 });
      pads.forEach((p, n) => (p.position.y = PATH[n][1] + (i > n || last ? -span(t, hops[n + 1] ?? 9, (hops[n + 1] ?? 9) + 1) * 0.5 : 0) + Math.sin(t * 2 + n) * 0.03)); flag.rotation.y = Math.sin(t * 5) * 0.18;
      lava.place((n, o) => { const x = (n % 50) - 25, z = Math.floor(n / 50) - 17, y = Math.sin(x * 0.7 + t * 1.6) * 0.14 + Math.sin(z * 0.9 - t * 1.3 + x * 0.3) * 0.16; o.position.set(x, -2.6 + y, z); const q = rand(n * 1.7) * 0.5 + (y + 0.3) * 0.9; c.set(q > 0.72 ? "#ffd23a" : q > 0.45 ? "#ff8a1f" : "#f2481f"); lava.setColorAt(n, c); }); lava.instanceColor.needsUpdate = true;
      sky(ctx, env.W, env.H, "#2a1750", "#7a2f7f", "#ff8a5c"); glow(ctx, env.W / 2, env.H * 0.9, env.W * 0.7, "255,140,60", 0.7);
      const a = ease.inOut(span(t, 1.5, 2.5)), b = ease.inOut(span(t, 3.2, 4)); s.view([mix(mix(-4.6, 2.7, a), 4.9, b), mix(mix(3.4, 2.5, a), 3.7, b), mix(mix(11.5, 7.6, a), 8.4, b)], [mix(mix(-3.2, 2.5, a), 4.9, b), mix(mix(0.9, 2.8, a), 3.5, b), 0], { far: env.tall ? 1.5 : 1 }); s.paint(ctx, sub);
      for (let n = 0; n < 40; n++) { const q = (t * 0.35 + rand(n)) % 1; ctx.globalAlpha = (1 - q) * 0.8; dot(ctx, rand(n * 3) * env.W + Math.sin(t * 2 + n) * 20, env.H * (1 - q * 0.8), 3 + rand(n * 5) * 4, "#ffc24a"); } ctx.globalAlpha = 1; if (last) confetti(ctx, env.W, env.H, t, 46); corners(ctx, env.W, env.H, 0.35, "30,0,40");
    };
  },
});
