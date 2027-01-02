// Small 3D people made only from round shapes: no downloaded models. Feet stand on y = 0, and they look toward +z.
import { THREE, slab } from "./stage3d.js";
import { clamp, mix } from "./util.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0);
const soft = (color, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.62, sheen: 0.55, sheenRoughness: 0.55, sheenColor: new THREE.Color("#fff"), envMapIntensity: 0.75, ...more });
const ball = (r, m, x = 1, y = 1, z = 1) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), m); b.scale.set(x, y, z); b.castShadow = b.receiveShadow = true; return b; };
/** A limb with two parts. `aim` bends it so that its end reaches a point. */
const limb = (parent, r1, r2, l1, l2, m1, m2 = m1) => {
  const part = (a, b, l, m) => { const g = new THREE.Mesh(new THREE.CylinderGeometry(b, a, l, 24, 1, true), m); g.castShadow = g.receiveShadow = true; parent.add(g); return g; };
  const mid = (r1 + r2) / 2, A = part(r1, mid, l1, m1), B = part(mid, r2, l2, m2), J = [ball(r1, m1), ball(mid, m1), ball(r2, m2)];
  J.forEach((j) => parent.add(j));
  const place = (g, a, b, l) => { g.position.copy(a).add(b).multiplyScalar(0.5); g.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize()); g.scale.y = a.distanceTo(b) / l; };
  return {
    parts: [A, B, ...J],
    /** From `a` to `b`. The middle bends toward `bend`. */
    aim(a, b, bend) {
      const d = b.clone().sub(a), full = l1 + l2, l = Math.min(d.length(), full * 0.999), dir = d.normalize(), end = a.clone().addScaledVector(dir, l);
      const u = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - u * u)), side = bend.clone().addScaledVector(dir, -bend.dot(dir)).normalize();
      const knee = a.clone().addScaledVector(dir, u).addScaledVector(side, h);
      place(A, a, knee, l1);
      place(B, knee, end, l2);
      J[0].position.copy(a); J[1].position.copy(knee); J[2].position.copy(end);
      return end;
    },
  };
};
/** Hair is one round shape that is pushed in where the face is. `line` is how low the fringe comes, `long` how far it falls behind. */
const hairShape = (r, { line = 0.34, long = 0, puff = 1.1, part = 0.25 }) => {
  const g = new THREE.SphereGeometry(r, 72, 54), p = g.attributes.position, v = V();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    const edge = line + part * v.x * 0.5 + Math.abs(v.x) * 0.1, front = clamp((v.z + 0.16 - Math.abs(v.x) * 0.2) / 0.26), low = clamp((edge - v.y + 0.05) / 0.13);
    const face = front * front * (3 - 2 * front) * low * low * (3 - 2 * low), under = clamp((-v.y - 0.42) / 0.3) * (long ? 0 : 1);
    let k = mix(puff * (1 + 0.012 * Math.sin(v.x * 26 + v.y * 4)), 0.86, Math.max(face, under));
    const down = long && v.y < 0.1 ? clamp((0.1 - v.y) / 0.9) * (1 - face) : 0;
    p.setXYZ(i, v.x * r * k * (1 + down * 0.1), v.y * r * k - down * long, v.z * r * k * (1 - down * 0.12) - down * 0.05);
  }
  g.computeVertexNormals();
  return g;
};

/**
 * One person. `size` is the height compared with a grown-up.
 * Returns the group and `pose`, which sets everything from scratch each time.
 */
export const person = ({ skin = "#c98a63", hair = "#2b1a17", top = "#3b5bff", pants = "#2a2f45", shoes = "#f4f1ea", sole = "#fff", size = 1, head = 1, style = {}, bun = false, tail = false, skirt = null, scarf = null, glasses = null, collar = null, beard = null } = {}) => {
  const g = new THREE.Group(), body = new THREE.Group(), M = { skin: soft(skin, { sheenColor: new THREE.Color("#ffb59a") }), hair: soft(hair, { roughness: 0.5 }), top: soft(top, { roughness: 0.8 }), pants: soft(pants, { roughness: 0.8 }), shoes: soft(shoes, { roughness: 0.45 }), dark: soft("#1d1517", { roughness: 0.25 }), pink: soft("#e0705e", { transparent: true, opacity: 0.55 }), white: soft("#fff", { roughness: 0.3 }) };
  g.add(body);
  const HIP = 1.1, L1 = 0.47, L2 = 0.45;
  // The chest and hips are one turned shape, like a vase.
  const wave = [[0.02, -0.16], [0.2, -0.15], [0.275, -0.06], [0.29, 0.06], [0.275, 0.2], [0.275, 0.36], [0.29, 0.5], [0.275, 0.6], [0.2, 0.68], [0.11, 0.72], [0.02, 0.73]].map(([x, y]) => new THREE.Vector2(x, y));
  const torso = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(wave).getPoints(40), 48), M.top);
  torso.scale.z = 0.78;
  torso.castShadow = torso.receiveShadow = true;
  body.add(torso);
  const seat = ball(0.285, M.pants, 1, 0.62, 0.8);
  seat.position.y = -0.1;
  body.add(seat);
  if (skirt) { const s = new THREE.Mesh(new THREE.LatheGeometry([[0.27, 0.1], [0.33, -0.1], [0.43, -0.36], [0.47, -0.5], [0.42, -0.5]].map(([x, y]) => new THREE.Vector2(x, y)), 48), soft(skirt, { side: THREE.DoubleSide, roughness: 0.8 })); s.scale.z = 0.85; s.castShadow = s.receiveShadow = true; body.add(s); }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.2, 24), M.skin);
  neck.position.y = 0.76;
  neck.castShadow = true;
  body.add(neck);
  if (collar) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.045, 16, 40), soft(collar)); c.rotation.x = Math.PI / 2; c.position.y = 0.7; c.castShadow = true; body.add(c); }
  if (scarf) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.085, 20, 40), soft(scarf, { roughness: 0.9 })); c.rotation.x = Math.PI / 2 - 0.1; c.position.y = 0.74; c.castShadow = c.receiveShadow = true; body.add(c); const d = slab(0.14, 0.42, 0.07, 0.03, c.material); d.position.set(0.1, 0.52, 0.24); d.rotation.set(-0.12, 0, 0.08); body.add(d); }

  const top3 = new THREE.Group(), R = 0.37 * head;
  top3.position.y = 0.84;
  body.add(top3);
  const skull = new THREE.Group();
  skull.position.y = R * 0.86;
  top3.add(skull);
  skull.add(ball(R, M.skin, 0.97, 1, 0.95));
  const jaw = ball(R * 0.74, M.skin, 1.06, 0.8, 0.98);
  jaw.position.set(0, -R * 0.36, R * 0.1);
  skull.add(jaw);
  for (const s of [-1, 1]) { const e = ball(R * 0.19, M.skin, 0.6, 1, 0.9); e.position.set(s * R * 0.97, -R * 0.1, -R * 0.02); skull.add(e); const c = ball(R * 0.17, M.pink, 1, 0.72, 0.25); c.position.set(s * R * 0.52, -R * 0.33, R * 0.79); c.rotation.y = s * 0.55; c.castShadow = false; skull.add(c); }
  const nose = ball(R * 0.13, M.skin, 1, 0.9, 1);
  nose.position.set(0, -R * 0.13, R * 0.99);
  skull.add(nose);
  const eyes = [-1, 1].map((s) => { const e = new THREE.Group(), b = ball(R * 0.105, M.dark, 0.84, 1.18, 0.5), l = ball(R * 0.034, M.white, 1, 1, 0.5); l.position.set(R * 0.035, R * 0.05, R * 0.05); e.add(b, l); e.position.set(s * R * 0.35, R * 0.04, R * 0.88); e.rotation.y = s * 0.34; b.castShadow = l.castShadow = false; skull.add(e); return e; });
  const brows = [-1, 1].map((s) => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.036, R * 0.19, 6, 12), M.hair); b.position.set(s * R * 0.36, R * 0.29, R * 0.9); b.rotation.set(-0.25, s * 0.35, Math.PI / 2); skull.add(b); return b; });
  // Mouths: a smile, an open smile, a flat line. Only one is visible.
  const arc = (w, h, m) => { const c = new THREE.QuadraticBezierCurve3(V(-w, 0, 0), V(0, -h, R * 0.07), V(w, 0, 0)), t = new THREE.Mesh(new THREE.TubeGeometry(c, 20, R * 0.028, 10), m); return t; };
  const smile = arc(R * 0.2, R * 0.2, M.dark), flat = arc(R * 0.13, -R * 0.05, M.dark), open = new THREE.Group(), hole = new THREE.Shape();
  hole.moveTo(-R * 0.23, 0).quadraticCurveTo(0, R * 0.05, R * 0.23, 0).quadraticCurveTo(R * 0.19, -R * 0.27, 0, -R * 0.27).quadraticCurveTo(-R * 0.19, -R * 0.27, -R * 0.23, 0);
  const inside = new THREE.Mesh(new THREE.ExtrudeGeometry(hole, { depth: R * 0.03, bevelEnabled: false, curveSegments: 20 }), soft("#5e1a20")), teeth = slab(R * 0.34, R * 0.07, R * 0.03, R * 0.015, M.white);
  teeth.position.set(0, -R * 0.03, R * 0.03);
  open.add(inside, teeth);
  for (const m of [smile, flat, open]) { m.position.set(0, -R * 0.41, R * 0.945); m.rotation.x = 0.16; skull.add(m); }
  open.position.z = R * 0.985;
  open.scale.setScalar(1.15);
  if (beard) { const b = ball(R * 0.7, soft(beard, { roughness: 0.9 }), 1.16, 0.72, 0.9); b.position.set(0, -R * 0.58, R * 0.2); skull.add(b); for (const s of [-1, 1]) { const k = ball(R * 0.15, soft(beard), 1.5, 0.7, 0.7); k.position.set(s * R * 0.17, -R * 0.3, R * 0.97); k.rotation.z = -s * 0.3; skull.add(k); } }
  const cap = new THREE.Mesh(hairShape(R, style), M.hair);
  cap.castShadow = cap.receiveShadow = true;
  skull.add(cap);
  if (bun) { const b = ball(R * 0.4, M.hair); b.position.set(0, R * 1.22, -R * 0.32); skull.add(b); }
  const tails = tail ? [-1, 1].map((s) => { const b = ball(R * 0.3, M.hair, 0.8, 1.5, 0.8); b.position.set(s * R * 1.16, -R * 0.1, -R * 0.2); b.rotation.z = s * 0.4; skull.add(b); return b; }) : [];
  if (glasses) { const m = soft(glasses, { roughness: 0.3 }); for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.TorusGeometry(R * 0.24, R * 0.032, 12, 40), m); t.position.set(s * R * 0.35, R * 0.03, R * 0.98); t.rotation.y = s * 0.28; skull.add(t); } const b = new THREE.Mesh(new THREE.CapsuleGeometry(R * 0.028, R * 0.16, 6, 10), m); b.rotation.z = Math.PI / 2; b.position.set(0, R * 0.06, R * 1.04); skull.add(b); }

  const arms = [-1, 1].map(() => limb(g, 0.1, 0.08, 0.34, 0.32, M.top)), legs = [-1, 1].map(() => limb(g, 0.135, 0.1, L1, L2, M.pants));
  const hands = [-1, 1].map((s) => { const h = new THREE.Group(), palm = ball(0.098, M.skin, 0.85, 1.1, 0.72), thumb = ball(0.042, M.skin, 1, 1.6, 1); thumb.position.set(-s * 0.06, 0.02, 0.05); thumb.rotation.z = s * 0.6; h.add(palm, thumb); g.add(h); return h; });
  const feet = [-1, 1].map(() => { const f = new THREE.Group(), b = ball(0.135, M.shoes, 0.84, 0.7, 1.45), s = slab(0.2, 0.05, 0.36, 0.024, soft(sole)); b.position.set(0, 0.075, 0.07); s.position.set(0, 0.025, 0.07); f.add(b, s); g.add(f); return f; });
  g.scale.setScalar(size);

  /**
   * hip: how high the hips are, lean: bow forward, sway: to the side, twist: turn the chest,
   * hands and feet: [left, right] points in the person's own space, nod / turn / tilt: the head,
   * mood: 0 tired, 1 smile, 2 big smile, blink: 0 to 1, brow: -1 worried to 1 happy.
   */
  const pose = ({ hip = HIP, forward = 0, lean = 0, sway = 0, twist = 0, hands: H, feet: F, toes = [0, 0], nod = 0, turn = 0, tilt = 0, mood = 1, blink = 0, brow = 0, breathe = 0, elbow = [V(-0.7, -0.5, -0.6), V(0.7, -0.5, -0.6)], knee = V(0, 0.1, 1) } = {}) => {
    body.position.set(sway * 0.3, hip, forward);
    body.rotation.set(lean, twist, -sway * 0.25);
    body.updateMatrix();
    torso.scale.set(1 + breathe * 0.012, 1, 0.78 + breathe * 0.02);
    top3.rotation.set(nod, turn, tilt);
    const at = (x, y, z) => V(x, y, z).applyMatrix4(body.matrix);
    for (const i of [0, 1]) {
      const s = i ? 1 : -1, hand = H?.[i] ?? [s * 0.4, hip - 0.1, 0.06], foot = F?.[i] ?? [s * 0.14, 0, 0];
      const end = arms[i].aim(at(s * 0.265, 0.55, 0), V(...hand), elbow[i].clone().setX(elbow[i].x));
      const dir = end.clone().sub(arms[i].parts[3].position).normalize();
      hands[i].position.copy(end).addScaledVector(dir, 0.085);
      hands[i].quaternion.setFromUnitVectors(V(0, -1, 0), dir);
      const ankle = V(foot[0], foot[1] + 0.13, foot[2]);
      legs[i].aim(at(s * 0.13, -0.08, 0), ankle, knee);
      feet[i].position.set(foot[0], foot[1], foot[2]);
      feet[i].rotation.set(toes[i], s * 0.12, 0);
    }
    eyes.forEach((e) => (e.scale.y = mix(1, 0.1, clamp(blink + (mood === 0 ? 0.35 : 0)))));
    brows.forEach((b, i) => { b.rotation.z = Math.PI / 2 + (i ? -1 : 1) * (brow * -0.1 + (brow < 0 ? -0.34 * -brow : 0)); b.position.y = R * (0.29 + Math.max(0, brow) * 0.08); });
    smile.visible = mood === 1;
    flat.visible = mood === 0;
    open.visible = mood === 2;
    tails.forEach((b, i) => (b.rotation.z = (i ? 1 : -1) * (0.4 + Math.abs(nod) * 0.5)));
  };
  /** A walk. `k` is how far along, in steps of two; `run` from 0 to 1 makes it bigger. */
  const stride = (k, run = 0, more = {}) => {
    const a = k * Math.PI * 2, long = mix(0.3, 0.46, run), lift = mix(0.15, 0.34, run);
    const f = [0, Math.PI].map((o, i) => { const q = a + o; return [(i ? 1 : -1) * 0.11, Math.max(0, Math.sin(q)) * lift, -Math.cos(q) * long]; });
    const w = [Math.PI, 0].map((o, i) => { const q = a + o, s = i ? 1 : -1; return [s * mix(0.42, 0.36, run), mix(0.9, 1.2, run) + Math.abs(Math.cos(q)) * 0.04 + Math.max(0, -Math.cos(q)) * run * 0.2, -Math.cos(q) * mix(0.26, 0.4, run) + run * 0.16]; });
    return { hip: HIP - mix(0.045, 0.09, run) + Math.abs(Math.sin(a)) * mix(0.03, 0.09, run), lean: mix(0.04, 0.2, run), twist: Math.cos(a) * 0.1, feet: f, toes: f.map(([, y, z]) => (z < 0 ? y * 2.4 : -y * 1.2)), hands: w, nod: -mix(0.02, 0.14, run), ...more };
  };
  return { group: g, pose, stride, skull, hands, materials: M };
};
export { soft, ball, V };
