// Old things for 2.5D stories: a timber house, a first car, an iron tower, a picture frame.
import { THREE, slab } from "./stage3d.js";
import { clay, house3, orb, put, tube } from "./story.js";

const bar = (a, b, r, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), t = tube(r, r, A.distanceTo(B), m, 8); t.position.copy(A).add(B).multiplyScalar(0.5); t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return t; };
export { bar };
export const timber = (w, h, d, wall, roof, beam = "#5b3a2a") => {
  const g = house3(w, h, d, wall, roof, { windows: "#ffe2a0" }), m = clay(beam), z = d / 2 + 0.02;
  for (const y of [0.06, h * 0.42, h - 0.05]) put(slab(w * 1.02, 0.09, 0.05, 0.01, m), 0, y, z, g);
  for (const x of [-0.5, -0.12, 0.12, 0.5]) put(slab(0.09, h, 0.05, 0.01, m), x * w, h / 2, z, g);
  for (const s of [-1, 1]) g.add(bar([s * w * 0.47, h * 0.03, z], [s * w * 0.15, h * 0.4, z], 0.035, m));
  return g;
};
export const firstCar = (color = "#c8402f") => {
  const g = new THREE.Group(), body = clay(color, { roughness: 0.3, clearcoat: 0.8 }), dark = clay("#2b2430"), gold = clay("#e0b04a", { metalness: 0.5, roughness: 0.3 }), seat = clay("#7a4630");
  put(slab(2.9, 0.26, 0.96, 0.08, body), 0, 0.66, 0, g); put(slab(0.86, 0.5, 0.86, 0.12, body), 1.02, 0.96, 0, g); put(slab(0.06, 0.46, 0.7, 0.02, gold), 1.47, 0.95, 0, g);
  for (const x of [-0.95, 0.02]) { put(slab(0.7, 0.2, 0.9, 0.08, seat), x, 0.9, 0, g); const b = put(slab(0.18, 0.6, 0.9, 0.08, seat), x - 0.36, 1.14, 0, g); b.rotation.z = 0.16; }
  for (const s of [-1, 1]) put(orb(0.13, gold, 0.8, 1, 1), 1.38, 1.24, s * 0.36, g);
  g.add(bar([0.62, 0.9, 0.1], [0.42, 1.38, 0.1], 0.025, dark)); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.026, 10, 30), dark); ring.rotation.set(0, Math.PI / 2, 0.4, "YXZ"); put(ring, 0.42, 1.4, 0.1, g);
  g.wheels = [[-0.95, 0.56], [1.02, 0.56], [-0.95, -0.56], [1.02, -0.56]].map(([x, z]) => { const w = put(new THREE.Group(), x, 0.46, z, g), t = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.062, 12, 40), dark); t.castShadow = true; w.add(t); for (let i = 0; i < 5; i++) { const a = (i * Math.PI) / 5; w.add(bar([Math.cos(a) * 0.38, Math.sin(a) * 0.38, 0], [-Math.cos(a) * 0.38, -Math.sin(a) * 0.38, 0], 0.02, gold)); } put(orb(0.08, gold), 0, 0, 0, w); return w; });
  return g;
};
export const ironTower = (high = 11, color = "#8a6a52") => {
  const g = new THREE.Group(), m = clay(color, { roughness: 0.5 }), half = (y) => 2 * Math.exp(-y * 0.3) + 0.07, n = 15, Y = (i) => high * (i / n) ** 1.12, S = [[1, 1], [1, -1], [-1, -1], [-1, 1]];
  for (let i = 0; i < n; i++) { const a = Y(i), b = Y(i + 1), A = half(a), B = half(b), r = 0.07 * (1 - i / n) + 0.022; S.forEach(([x, z], k) => { const [u, v] = S[(k + 1) % 4]; g.add(bar([x * A, a, z * A], [x * B, b, z * B], r, m)); if (i) g.add(bar([x * A, a, z * A], [u * B, b, v * B], r * 0.45, m), bar([u * A, a, v * A], [x * B, b, z * B], r * 0.45, m)); }); }
  for (const [y, w] of [[Y(3), 1.22], [Y(7), 1.3], [Y(13), 1.9]]) put(slab(half(y) * 2 * w, 0.16, half(y) * 2 * w, 0.03, m), 0, y, 0, g);
  for (const [x, z, r] of [[0, 1, 0], [0, -1, 0], [1, 0, Math.PI / 2], [-1, 0, Math.PI / 2]]) { const a = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.06, 10, 40, Math.PI), m); a.castShadow = true; a.rotation.y = r; put(a, x * 1.78, 0.25, z * 1.78, g); }
  put(tube(0.02, 0.03, 0.9, m, 8), 0, high + 0.4, 0, g); return g;
};
/** A gold picture frame with a drawing inside. */
export const frame = (w, h, map, gold = "#d9a441") => {
  const g = new THREE.Group(), m = clay(gold, { roughness: 0.35, metalness: 0.35 });
  for (const s of [-1, 1]) { put(slab(w + 0.2, 0.13, 0.12, 0.04, m), 0, s * (h / 2 + 0.03), 0, g); put(slab(0.13, h + 0.2, 0.12, 0.04, m), s * (w / 2 + 0.03), 0, 0, g); }
  const p = put(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, toneMapped: false })), 0, 0, 0, g);
  return Object.assign(g, { art: p });
};
