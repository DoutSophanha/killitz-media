// A world of toy bricks for story clips: glossy plastic with real studs, and our own round-headed toy person.
// Sizes: one stud is P wide, a brick is 3 plates high. x and z count studs (the corner of a brick), y counts plates.
import { clamp, clay, many, mix, orb, paintMany, pill, put, slab, THREE, tube } from "./story.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const P = 0.4, PLATE = 0.16;
/** Glossy toy plastic. */
export const plastic = (color = "#fff", more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.28, clearcoat: 0.7, clearcoatRoughness: 0.18, envMapIntensity: 0.85, ...more });
const shapes = new Map();
/** The form of one brick, nx by nz studs and h plates high. Its middle is at 0. `studs` false makes a smooth one. */
export const brickShape = (nx = 2, nz = 2, h = 3, studs = true) => {
  const key = [nx, nz, h, studs].join();
  if (shapes.has(key)) return shapes.get(key);
  const H = h * PLATE, parts = [new RoundedBoxGeometry(nx * P - 0.012, H - 0.008, nz * P - 0.012, 3, 0.022)];
  if (studs) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const s = new THREE.CylinderGeometry(P * 0.3, P * 0.3, 0.085, 22).toNonIndexed();
    parts.push(s.translate((i - (nx - 1) / 2) * P, H / 2 + 0.04, (j - (nz - 1) / 2) * P));
  }
  return shapes.set(key, mergeGeometries(parts.map((g) => (g.index ? g.toNonIndexed() : g)))).get(key);
};
/** One brick on its own, standing on y = 0 of its group. */
export const brick = (nx, nz, color, h = 3, studs = true) => {
  const m = new THREE.Mesh(brickShape(nx, nz, h, studs), typeof color === "string" ? plastic(color) : color);
  m.castShadow = m.receiveShadow = true;
  m.position.y = (h * PLATE) / 2;
  const g = new THREE.Group();
  g.add(m);
  return g;
};
/**
 * Many bricks as one thing. Every item is [x, y, z, nx, nz, color, h = 3, studs = true].
 * `.each((i, item, o) => ...)` moves them: o starts at the place where the brick belongs, and you can change o.position, o.rotation and o.scale.
 */
export const build = (list, more = {}) => {
  const g = new THREE.Group(), kinds = new Map(), home = list.map(([x, y, z, nx, nz, , h = 3]) => [(x + nx / 2) * P, (y + h / 2) * PLATE, (z + nz / 2) * P]);
  list.forEach(([, , , nx, nz, , h = 3, studs = true], i) => { const key = [nx, nz, h, studs].join(); kinds.has(key) ? kinds.get(key).ids.push(i) : kinds.set(key, { ids: [i], shape: brickShape(nx, nz, h, studs) }); });
  for (const k of kinds.values()) { k.mesh = many(k.shape, plastic("#fff", more), k.ids.length); paintMany(k.mesh, k.ids.length, (i) => list[k.ids[i]][5]); g.add(k.mesh); }
  g.each = (f) => { for (const k of kinds.values()) k.mesh.place((i, o) => { const n = k.ids[i]; o.position.set(...home[n]); f?.(n, list[n], o); }); return g; };
  return Object.assign(g.each(), { list, home });
};
/** A flat plate with studs, nx by nz, with its middle at 0 and its top at y = 0. */
export const ground = (nx, nz, color, more = {}) => {
  const g = new THREE.Group(), m = plastic(color, more), s = many(new THREE.CylinderGeometry(P * 0.3, P * 0.3, 0.085, 20), m, nx * nz);
  put(slab(nx * P, PLATE, nz * P, 0.03, m), 0, -PLATE / 2, 0, g);
  s.castShadow = false;
  s.place((i, o) => o.position.set(((i % nx) - (nx - 1) / 2) * P, 0.04, (Math.floor(i / nx) - (nz - 1) / 2) * P));
  g.add(s);
  return g;
};
/** Bricks for a wall of w studs, `rows` high, in the brick pattern. `skip(x, row)` leaves holes. Put the result in build(). */
export const wall = (x, y, z, w, rows, color, { skip, deep = 2, side = false } = {}) => {
  const out = [];
  for (let r = 0; r < rows; r++) for (let a = r % 2 ? -1 : 0; a < w; a += 2) {
    const from = Math.max(0, a), to = Math.min(w, a + 2), c = typeof color === "function" ? color(from, r) : color;
    if (to <= from || skip?.(from, r)) continue;
    out.push(side ? [x, y + r * 3, z + from, deep, to - from, c] : [x + from, y + r * 3, z, to - from, deep, c]);
  }
  return out;
};
/** A house of bricks with a stepped roof, w by d studs (even numbers), as a list for build(). */
export const brickHouse = (x, z, w, d, rows, color, roof, { y = 0, glass = "#9fdcff", door = "#6a4030" } = {}) => {
  const mid = Math.floor(w / 2) - 1, hole = (a, r) => r < 2 && a >= mid && a < mid + 2, out = [];
  for (let r = 0; r < rows; r++) for (let a = 0; a < w; a += 2) { const win = r % 3 === 1 && (a === 0 || a === w - 2) && rows > 2; out.push([x + a, y + r * 3, z + d - 2, 2, 2, hole(a, r) ? door : win ? glass : color]); for (let b = 0; b < d - 2; b += 2) if (a === 0 || a === w - 2) out.push([x + a, y + r * 3, z + b, 2, 2, r % 3 === 1 && b % 4 === 0 ? glass : color]); }
  for (let k = 0; k * 2 < w; k++) for (let b = -1; b < d + 1; b += 2) { const from = k - 1, to = w + 1 - k; if (to - from < 2) break; for (let a = from; a < to; a += 2) out.push([x + a, y + (rows + k) * 3, z + b, Math.min(2, to - a), 2, roof]); }
  return out;
};
/**
 * A toy person, about 1.9 units high: round head with a stud, wide soft body, mitten hands. It looks toward +z.
 * hair: cap, bun, curls or null. pose: walk, arms [left, right] from 0 (down) to 1 (up), reach (forward), mood (smile, open, oh, sad), blink, hop, turn, tip, look.
 */
export const toy = ({ shirt = "#ff5a4f", pants = "#2f5fd0", skin = "#ffc08a", hair = "cap", tint = "#5a3322", mark = "#ffe27a", extra } = {}) => {
  const g = new THREE.Group(), root = put(new THREE.Group(), 0, 0, 0, g), body = put(new THREE.Group(), 0, 0.5, 0, root), head = put(new THREE.Group(), 0, 0.74, 0, body), S = plastic(skin), T = plastic(shirt), L = plastic(pants), dark = plastic("#231a22"), H = plastic(tint);
  put(slab(0.9, 0.72, 0.52, 0.2, T), 0, 0.37, 0, body); put(slab(0.86, 0.14, 0.5, 0.05, L), 0, 0.02, 0, body); put(tube(0.15, 0.15, 0.03, plastic(mark), 24), 0, 0.42, 0.262, body).rotation.x = Math.PI / 2;
  put(tube(0.17, 0.17, 0.1, S), 0, 0.02, 0, head); put(orb(0.38, S, 1, 0.9, 0.95), 0, 0.36, 0, head); put(tube(0.13, 0.13, 0.12, hair ? H : S, 24), 0, 0.74, 0, head);
  if (hair) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.41, 36, 18, 0, 6.2832, 0, 1.45), H); c.castShadow = true; c.scale.set(1, 0.92, 0.98); c.rotation.x = -0.32; put(c, 0, 0.37, -0.02, head); }
  if (hair === "bun") for (const q of [-1, 1]) put(orb(0.16, H), q * 0.34, 0.66, -0.06, head);
  if (hair === "curls") for (let i = 0; i < 9; i++) put(orb(0.13, H), Math.cos(i * 0.7 - 0.2) * 0.36, 0.5 + Math.sin(i * 1.9) * 0.1, -Math.abs(Math.sin(i * 0.7)) * 0.3, head);
  const eyes = [-1, 1].map((q) => { const e = put(new THREE.Group(), q * 0.14, 0.38, 0.33, head); put(orb(0.05, dark, 0.9, 1.3, 0.5), 0, 0, 0, e); put(orb(0.017, new THREE.MeshBasicMaterial({ color: "#fff" })), 0.016, 0.026, 0.022, e); return e; });
  for (const q of [-1, 1]) { const c = put(orb(0.055, plastic("#ff8a7a", { transparent: true, opacity: 0.6 }), 1, 0.6, 0.3), q * 0.235, 0.26, 0.275, head); c.castShadow = false; }
  const arc = (bend, y) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.1, 0, 0), new THREE.Vector3(0, -bend, 0.03), new THREE.Vector3(0.1, 0, 0)), 14, 0.016, 8), dark); return put(m, 0, y, 0.345, head); };
  const faces = { smile: arc(0.11, 0.26), sad: arc(-0.09, 0.2), oh: put(orb(0.05, plastic("#7a2230"), 1, 1.25, 0.4), 0, 0.22, 0.345, head), open: put(orb(0.085, plastic("#7a2230"), 1.1, 0.8, 0.35), 0, 0.235, 0.335, head) };
  const arms = [-1, 1].map((q) => { const a = put(new THREE.Group(), q * 0.5, 0.6, 0, body); put(pill(0.115, 0.26, T), 0, -0.16, 0, a); put(tube(0.075, 0.075, 0.1, S, 20), 0, -0.38, 0, a); put(orb(0.125, S, 1, 1.15, 0.8), 0, -0.5, 0, a); put(orb(0.055, S, 1, 1.5, 1), -q * 0.11, -0.45, 0.03, a); return a; });
  const legs = [-1, 1].map((q) => { const l = put(new THREE.Group(), q * 0.215, 0.5, 0, root); put(slab(0.39, 0.42, 0.42, 0.08, L), 0, -0.2, 0, l); put(slab(0.4, 0.17, 0.58, 0.07, L), 0, -0.415, 0.07, l); return l; });
  const p = { g, root, body, head, arms, legs };
  p.pose = ({ walk = null, arms: A = [0, 0], reach = 0, mood = "smile", blink = 0, hop = 0, turn = 0, tip = 0, lean = 0, look = 0, nod = 0, legs: K = [0, 0] } = {}) => {
    const a = (walk ?? 0) * Math.PI * 2, go = walk === null ? 0 : 1, R = Array.isArray(reach) ? reach : [reach, reach];
    root.position.y = hop + go * Math.abs(Math.cos(a)) * 0.05; root.rotation.set(lean, turn, tip); head.rotation.set(nod, look, 0);
    legs.forEach((l, i) => (l.rotation.x = -K[i] + Math.sin(a + i * Math.PI) * go * 0.6));
    arms.forEach((m, i) => m.rotation.set(-R[i] * 1.5 + Math.sin(a + (1 - i) * Math.PI) * go * 0.6, 0, (i ? 1 : -1) * (0.2 + clamp(A[i], -0.1, 1.1) * 2.5)));
    eyes.forEach((e) => (e.scale.y = mix(1, 0.1, clamp(blink)))); for (const k in faces) faces[k].visible = k === mood;
    return p;
  };
  extra?.(p);
  return p.pose();
};
