// A heavy press comes down on soft balls of color, and leaves a flower.
import { clay, corners, ease, mix, orb, put, rand, sky, slab, span, story, THREE, tube, tune, world } from "../../kit/story.js";
import { picture } from "../../kit/stage3d.js";

export default story({
  line: "Press. Breathe. Again.", bpm: 72, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "night", key: 43 }); m.boom(s(1.5), 0.6); m.every(s(1.5), s(3.1), 0.5, (b) => m.brush(b, 0.9)); m.drop(s(3.3), 0.9, 60); m.roll(s(3.8), [72, 76, 79, 84], "bell", 0.6, 0.1); },
  scene: (env) => {
    const s = world(env, { floor: "#34306b", back: 1.75, fov: 26, exposure: 0.95, light: { from: [-4, 8, 6], strength: 2.5, reach: 6, color: "#fff2e2" }, fill: "#5a5590" }), steel = clay("#c6cdda", { metalness: 0.75, roughness: 0.26 }), dark = clay("#5d6380", { metalness: 0.6, roughness: 0.35 });
    put(tube(2.3, 2.45, 0.3, dark, 96), 0, 0.15, 0, s.scene); const plate = put(tube(2.05, 2.05, 0.06, clay("#f2f3f8", { roughness: 0.25, clearcoat: 0.6 }), 96), 0, 0.33, 0, s.scene); plate.receiveShadow = true; for (const x of [-2.9, 2.9]) put(tube(0.16, 0.16, 9, steel), x, 4.5, -0.9, s.scene);
    const head = new THREE.Group(), tape = picture(1024, 64, (x, w, h) => { x.fillStyle = "#ffc93c"; x.fillRect(0, 0, w, h); x.fillStyle = "#2a2440"; for (let i = 0; i < 24; i++) { const a = (i * w) / 24; x.beginPath(); x.moveTo(a, h); x.lineTo(a + 21, h); x.lineTo(a + 42, 0); x.lineTo(a + 21, 0); x.fill(); } }); put(tube(1.35, 1.35, 0.5, steel, 96), 0, 0.25, 0, head); put(tube(1.37, 1.37, 0.18, clay("#fff", { map: tape, roughness: 0.5 }), 96), 0, 0.3, 0, head); put(tube(0.85, 1.2, 0.3, dark, 96), 0, 0.64, 0, head); put(tube(0.62, 0.62, 7, steel, 64), 0, 4, 0, head); s.add(head);
    const C = ["#ff5d73", "#ffb52e", "#38c6a8", "#3fa0ff", "#a86bff", "#ff8ac2"], soft = (c) => clay(c, { roughness: 0.42, clearcoat: 0.35 });
    const low = C.map((c, i) => s.add(orb(1, soft(c)))), up = C.map((c, i) => s.add(orb(1, soft(C[(i + 3) % 6])))), heart = s.add(orb(1, soft("#fff3d6"))), rays = C.map((c, i) => s.add(orb(1, soft("#fff3d6"))));
    return (ctx, t, sub) => {
      const k = (1 - Math.cos(span(t, 1.15, 3.95) * Math.PI)) / 2, rise = ease.inOut(span(t, 3.95, 4.9)), h = mix(1.52, 0.17, k), base = 0.36;
      head.position.y = base + mix(mix(2.35, 1.56, ease.inOut(span(t, 0.2, 1.2))), h, t < 1.15 ? 0 : 1) + rise * 4.6; if (t < 1.15) head.position.y = base + mix(2.2, 1.52, ease.inOut(span(t, 0.1, 1.15)));
      const place = (o, a, r, y, wide, high, long = wide) => { o.position.set(Math.cos(a) * r, base + y, Math.sin(a) * r); o.rotation.y = -a; o.scale.set(long, high, wide); };
      low.forEach((o, i) => place(o, i * 1.0472 + 0.26, mix(0.76, 1.08, k), mix(0.38, h * 0.5, k), mix(0.38, 0.55, k), Math.min(0.38, h * 0.5), mix(0.38, 0.7, k)));
      up.forEach((o, i) => place(o, i * 1.0472 + 0.78, mix(0.58, 0.78, k), mix(1.02, h * 0.62, k), mix(0.33, 0.24, k), mix(0.33, h * 0.42, k), mix(0.33, 0.46, k)));
      rays.forEach((o, i) => { place(o, i * 1.0472 + 0.26, mix(0.3, 0.9, k), mix(0.4, h * 0.66, k), mix(0.12, 0.09, k), mix(0.12, h * 0.38, k), mix(0.12, 0.34, k)); });
      heart.position.set(0, base + mix(1.1, h * 0.72, k), 0); heart.scale.set(mix(0.4, 0.4, k), mix(0.4, h * 0.36, k), mix(0.4, 0.4, k));
      sky(ctx, env.W, env.H, "#1f1b4d", "#4a3f94"); const q = ease.inOut(span(t, 3.1, 4.9)); s.view([mix(0.8, 0, q), mix(2.5, 5.4, q), mix(8.3, env.tall ? 6 : 6.9, q)], [0, mix(1.35, env.tall ? 0.25 : 0.22, q), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.35, "14,8,50");
    };
  },
});
