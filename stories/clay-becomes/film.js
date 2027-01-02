// One ball of clay keeps changing its mind, twelve pictures every second.
import { clamp, clay, corners, ease, mix, orb, put, sky, span, story, THREE, tube, tune, twelve, world } from "../../kit/story.js";

export default story({
  line: "Be whatever you want.", ink: "#2b2236", bpm: 120, poster: 3.05, grain: 0.02,
  music: (m, s) => { tune(m, { mood: "play", key: 52 }); [0.6, 1.4, 2.2, 3].forEach((a, i) => { m.pop(s(a), 1, 62 + i * 5); m.paper(s(a - 0.15), 0.5); }); },
  scene: (env) => {
    const s = world(env, { floor: "#f4d9b8", back: 1.4, fov: 26, exposure: 0.9, light: { from: [4, 7, 6], strength: 2.3, reach: 5, color: "#fff2dd" }, fill: "#c9a98f" }), g = new THREE.IcosahedronGeometry(1, 40), p = g.attributes.position, N = p.count, V = new THREE.Vector3(), base = Array.from({ length: N }, (_, i) => new THREE.Vector3().fromBufferAttribute(p, i).normalize()), mat = clay("#fff", { roughness: 0.85 }), ball = new THREE.Mesh(g, mat); ball.castShadow = ball.receiveShadow = true; ball.frustumCulled = false; s.add(ball);
    const sm = (a, b, x) => { const q = clamp((x - a) / (b - a)); return q * q * (3 - 2 * q); }, bump = (v, x, y, z, w) => { const d = (v.x - x) ** 2 + (v.y - y) ** 2 + (v.z - z) ** 2; return Math.exp(-d / (w * w)); };
    // Every thing is a rule that says how far each point of the ball is pushed out.
    const forms = [
      { c: "#ff8a5c", f: (v) => [v.x, v.y, v.z] },
      { c: "#e5473d", f: (v) => { const r = 1 - 0.3 * bump(v, 0, 1, 0, 0.35) - 0.12 * bump(v, 0, -1, 0, 0.3), w = 1 + 0.08 * Math.sin(Math.atan2(v.z, v.x) * 5) * (1 - Math.abs(v.y)); return [v.x * r * w * 1.04, v.y * r * 0.95, v.z * r * w * 1.04]; } },
      { c: "#3f8fd0", f: (v) => { const t = sm(-0.2, -0.95, v.x), r = 1 - 0.35 * t; return [v.x * 1.3 - t * 0.3, v.y * 0.72 * r * (1 + t * 1.1) + 0.55 * bump(v, 0, 1, 0, 0.4), v.z * 0.56 * (1 - t * 0.7)]; } },
      { c: "#f2b92e", f: (v) => { const a = Math.atan2(v.y, v.x), q = 0.72 + 0.36 * Math.cos((a - Math.PI / 2) * 5), flat = Math.hypot(v.x, v.y); return [v.x * mix(1, q * 1.15, flat), v.y * mix(1, q * 1.15, flat), v.z * 0.42]; } },
      { c: "#e8588a", f: (v) => { const a = Math.atan2(v.x, v.y), u = Math.abs(a) / Math.PI, r = Math.hypot(v.x, v.y), hx = 16 * Math.sin(a) ** 3 / 16, hy = (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15; return [hx * r * 1.1, hy * r * 1.05 + 0.1, v.z * 0.5 * (1 - 0.3 * u)]; } },
    ], at = [0, 0.6, 1.4, 2.2, 3]; const bits = [[], [put(tube(0.04, 0.05, 0.4, clay("#6b4630"), 12), 0, 0.95, 0), put(orb(0.2, clay("#5fae4f"), 1.3, 0.25, 0.7), 0.25, 1.05, 0)], [put(orb(0.13, clay("#fff")), 0.78, 0.18, 0.4), put(orb(0.065, clay("#1b1a24")), 0.84, 0.18, 0.5)], [], []].map((l) => { const b = new THREE.Group(); if (l.length) b.add(...l); s.add(b); return b; }); const A = new THREE.Color(), B = new THREE.Color();
    return (ctx, t0, sub) => {
      const t = twelve(t0); let i = at.findLastIndex((a) => t >= a); const q = i ? ease.inOut(span(t, at[i], at[i] + 0.34)) : 1, from = forms[Math.max(0, i - 1)].f, to = forms[i].f, mess = Math.sin(q * Math.PI), seed = Math.floor(t0 * 12);
      for (let n = 0; n < N; n++) { const v = base[n], a = from(v), b = to(v), lump = 1 + 0.012 * Math.sin(v.x * 9 + seed * 1.7) * Math.cos(v.y * 8 + seed * 2.3) + 0.008 * Math.sin(v.z * 17 + seed) + mess * 0.1 * Math.sin(v.y * 7 + v.x * 5 + seed); p.setXYZ(n, mix(a[0], b[0], q) * lump, mix(a[1], b[1], q) * lump * (1 - mess * 0.16), mix(a[2], b[2], q) * lump); } p.needsUpdate = true; g.computeVertexNormals();
      A.set(forms[Math.max(0, i - 1)].c); B.set(forms[i].c); mat.color.copy(A).lerp(B, q); const roll = i === 0 ? mix(-2.6, 0, ease.out(span(t, 0, 0.5))) : 0, y = 1.06 + Math.sin(span(t, at[i], at[i] + 0.4) * Math.PI) * (i ? 0.3 : 0), turn = i === 2 ? 0.5 + Math.sin(t * 7) * 0.16 : Math.sin(t * 2.2) * 0.3, beat = i === 4 ? 1 + 0.07 * Math.max(0, Math.sin((t - 3.3) * 8)) : 1; ball.position.set(roll, y, 0); ball.rotation.set(0, turn, -roll); ball.scale.setScalar(beat); bits.forEach((b, n) => { b.visible = n === i && q > 0.8; b.position.copy(ball.position); b.rotation.y = turn; });
      sky(ctx, env.W, env.H, "#f8e4c9", "#f4d9b8"); s.view([0, 1.7, 7.2], [0, env.tall ? 1.1 : 1.28, 0]); s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.18, "120,70,30");
    };
  },
});
