// A plain roll of soft sand. Every cut shows the same small sun inside.
import { clay, corners, ease, many, mix, put, rand, sky, slab, span, story, THREE, tune, world } from "../../kit/story.js";
import { picture } from "../../kit/stage3d.js";

export default story({
  line: "Just one more slice.", tall: 1.2, ink: "#4a2340", bpm: 84, poster: 5.4,
  music: (m, s) => { tune(m, { mood: "calm", key: 50 }); [1.1, 1.9, 2.7, 3.4, 4.1].forEach((a, i) => { m.brush(s(a), 1); m.drop(s(a + 0.3), 0.5, 72 + i * 3); }); },
  scene: (env) => {
    const s = world(env, { floor: "#f7c9b4", back: 1.9, fov: 25, exposure: 0.92, light: { from: [3, 8, 6], strength: 2.4, reach: 6, color: "#fff0dc" }, fill: "#c79a92" }), R = 0.86, L = 0.42, N = 5;
    const grit = picture(512, 512, (x, w, h) => { x.fillStyle = "#808080"; x.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = Math.floor(rand(i) * 255); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(rand(i * 1.3) * w, rand(i * 2.7) * h, 2, 2); } }, false); grit.wrapS = grit.wrapT = THREE.RepeatWrapping; grit.repeat.set(3, 1);
    const speck = (x, w, h) => { for (let i = 0; i < 30000; i++) { x.fillStyle = rand(i) > 0.5 ? "rgba(255,255,255,.16)" : "rgba(60,20,50,.13)"; x.fillRect(rand(i * 1.3) * w, rand(i * 2.7) * h, 2.5, 2.5); } };
    const skin = clay("#fff", { map: picture(1024, 256, (x, w, h) => { x.fillStyle = "#2fa7a0"; x.fillRect(0, 0, w, h); speck(x, w, h); }), bumpMap: grit, bumpScale: 1.2, roughness: 1 });
    const face = clay("#fff", { roughness: 1, bumpMap: grit, bumpScale: 0.8, map: picture(1024, 1024, (x, w) => { const c = w / 2, ring = (r, color, wave = 0) => { x.beginPath(); for (let a = 0; a <= 360; a++) { const q = (a / 360) * Math.PI * 2, l = (r + Math.cos(q * 12) * wave) * c; x.lineTo(c + Math.cos(q) * l, c + Math.sin(q) * l); } x.fillStyle = color; x.fill(); }; ring(1, "#2fa7a0"); ring(0.9, "#fff4e0"); ring(0.8, "#ef5b6b"); ring(0.62, "#ffb13d", 0.075); ring(0.4, "#fff4e0"); ring(0.31, "#5a3a8a"); ring(0.14, "#ffb13d"); speck(x, w, w); }) });
    const roll = (l) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(R, R, l, 96, 1), [skin, face, face]); c.rotation.z = -Math.PI / 2; c.castShadow = c.receiveShadow = true; const g = new THREE.Group(); g.add(c); return Object.assign(g, { c }); };
    const slices = Array.from({ length: N }, () => s.add(roll(L - 0.012))), rest = s.add(roll(1)); put(slab(6.4, 0.12, 2.9, 0.06, clay("#fffaf2", { roughness: 0.3, clearcoat: 0.5 })), 0.2, 0.06, 0.1, s.scene);
    const crumbs = many(new THREE.SphereGeometry(0.022, 8, 6), clay("#ef5b6b", { roughness: 1 }), 50); s.add(crumbs);
    const b = new THREE.Shape(); b.moveTo(-1.35, 0).lineTo(1.35, 0).lineTo(1.35, 0.95).lineTo(-1.35, 0.95).closePath(); const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(b, { depth: 0.02, bevelEnabled: false }), clay("#b9cad8", { roughness: 0.4, envMapIntensity: 0.5 })); blade.castShadow = true; const knife = new THREE.Group(), q0 = new THREE.Group(); q0.add(blade, put(slab(2.9, 0.26, 0.24, 0.1, clay("#f2a03d", { roughness: 0.4 })), 0, 1.02, 0.01)); q0.rotation.y = -Math.PI / 2; knife.add(q0); s.add(knife);
    return (ctx, t, sub) => {
      const at = (i) => 0.95 + i * 0.58, x0 = 1.25, cut = (i) => x0 - (i + 1) * L; let n = 0; while (n < N && t > at(n) + 0.3) n++;
      // The uncut part goes from the far left to the next cut.
      const left = -1.95, end = x0 - n * L; rest.visible = end - left > 0.05; rest.position.set((left + end) / 2, R + 0.12, 0); rest.c.scale.set(1, Math.max(0.01, end - left), 1);
      slices.forEach((g, i) => { const k = ease.inOut(span(t, at(i) + 0.28, at(i) + 0.85)); g.visible = n > i; const lean = k * 1.02, x = mix(cut(i) + L / 2, 2.0 - i * 0.66, k); g.rotation.set(-0.3 * k, -lean * 1.15, 0, "XYZ"); g.position.set(x, 0.12 + R, 0.55 * k + (4 - i) * 0.02); });
      const i = Math.min(N - 1, Math.floor(span(t, 0.95, 0.95 + N * 0.58) * N)), u = span(t, at(i), at(i) + 0.3), up = span(t, at(i) + 0.3, at(i) + 0.44), gone = ease.inOut(span(t, 3.75, 4.3)); knife.position.set(cut(i) - 0.01 - gone * 0.6, mix(1.98, 0.14, t < 0.95 ? 0 : ease.in(u) * (1 - up)) + gone * 4, 0);
      crumbs.place((j, o) => { const w = at(j % N), q = span(t, w + 0.1, w + 0.5); o.position.set(cut(j % N) + (rand(j) - 0.5) * 0.9 * q, 0.14 + Math.sin(q * 3.1) * 0.25, 0.75 + rand(j * 3) * 0.4 * q); o.scale.setScalar(q > 0 ? 0.6 + rand(j * 5) : 0.0001); });
      sky(ctx, env.W, env.H, "#ffe3d2", "#f7c9b4"); const q = ease.inOut(span(t, 0.3, 4.4)); s.view([mix(3.6, 1.6, q), mix(2.5, 2.7, q), mix(7.4, 8, q)], [mix(-0.1, 0.25, q), env.tall ? 0.8 : mix(1.3, 0.95, q), 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.14, "120,40,60");
    };
  },
});
