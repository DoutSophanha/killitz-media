// 2.5D: flat, drawn people who live in a 3D place. Our own paper-doll people: strong outline, big eyes, soft colors.
import { THREE } from "./stage3d.js";
import { clamp } from "./util.js";

const INK = "#2b1b24", PX = 400;
/** A flat drawing that stands in the 3D world. `draw(x, p)` paints from the feet (0, 0) up, 400 points for one unit. Call `redraw(p)` in every frame. */
export const cut = (w, h, draw, { ground = 40 } = {}) => {
  const c = Object.assign(document.createElement("canvas"), { width: Math.ceil(w * PX), height: Math.ceil(h * PX) }), x = c.getContext("2d"), map = new THREE.CanvasTexture(c);
  Object.assign(map, { colorSpace: THREE.SRGBColorSpace, generateMipmaps: false, minFilter: THREE.LinearFilter });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: false }));
  m.geometry.translate(0, h / 2 - ground / PX, 0);
  m.castShadow = true;
  m.redraw = (p) => {
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, c.width, c.height);
    x.translate(c.width / 2, c.height - ground);
    Object.assign(x, { lineCap: "round", lineJoin: "round" });
    draw(x, p);
    map.needsUpdate = true;
  };
  /** Turns the flat drawing toward the camera, but never tips it. */
  m.meet = (camera) => { m.rotation.y = Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z); };
  return m;
};
/** A shape with the strong outline. */
export const inked = (x, color, path, width = 11) => {
  x.beginPath();
  path(x);
  x.strokeStyle = INK;
  x.lineWidth = width * 2;
  x.stroke();
  x.fillStyle = color;
  x.fill();
};
/** An arm or a leg with one joint, from a to b. */
export const limb = (x, a, b, long, bend, width, color) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, off = Math.sqrt(Math.max(0, (long / 2) ** 2 - (d / 2) ** 2)) * bend, m = [(a[0] + b[0]) / 2 - (dy / d) * off, (a[1] + b[1]) / 2 + (dx / d) * off];
  for (const [w, c] of [[width + 20, INK], [width, color]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(...a); x.quadraticCurveTo(m[0] * 1.5 - (a[0] + b[0]) * 0.25, m[1] * 1.5 - (a[1] + b[1]) * 0.25, ...b); x.stroke(); }
};
/** Two big eyes that can look around. */
export const eyes = (x, px, py, { gap = 38, size = 27, look = [0, 0], open = 1, brow = 0 } = {}) => {
  for (const s of [-1, 1]) {
    inked(x, "#fff", (q) => q.ellipse(px + s * gap, py, size * 0.86, Math.max(3, size * open), 0, 0, 7), 6);
    if (open > 0.3) { x.fillStyle = INK; x.beginPath(); x.arc(px + s * gap + clamp(look[0], -1, 1) * size * 0.42, py + clamp(look[1], -1, 1) * size * 0.45, size * 0.42, 0, 7); x.fill(); }
    x.strokeStyle = INK; x.lineWidth = 11; x.beginPath(); x.moveTo(px + s * (gap - 20), py - size - 16 + brow * 13); x.lineTo(px + s * (gap + 20), py - size - 16 - brow * 11); x.stroke();
  }
};
/** mouth: smile, open, flat, sad or wow */
export const mouth = (x, px, py, kind, size = 30) => {
  Object.assign(x, { strokeStyle: INK, lineWidth: 10 });
  if (kind === "open" || kind === "wow") { inked(x, "#a5323f", (q) => (kind === "wow" ? q.ellipse(px, py + 4, size * 0.5, size * 0.72, 0, 0, 7) : (q.moveTo(px - size, py - 8), q.quadraticCurveTo(px, py + size * 1.9, px + size, py - 8), q.closePath())), 5); return; }
  x.beginPath();
  x.moveTo(px - size, py);
  x.quadraticCurveTo(px, py + { smile: 26, flat: 0, sad: -22 }[kind], px + size, py);
  x.stroke();
};
/**
 * A person, 1.75 units high. `look` sets skin, hair, top, pants, shoes, apron, beard, and `hat(x)` or `hair(x)` drawn around the head at 0, 0.
 * redraw({ walk, hands: [[x, y], [x, y]], eyes, mouth, brow, tip, hop, dir, open }): hands are points from the feet.
 */
export const person = ({ skin = "#e9b48c", hair = "#4a2c22", top = "#4f74c9", pants = "#3b3550", shoes = "#2b1b24", skirt = false, style, hat, beard, chest, hold, wide = 1 } = {}) => cut(2.9, 2.5, (x, { walk = null, hands = [[-120, -250], [120, -250]], eyes: see = [0, 0], mouth: say = "smile", brow = 0, tip = 0, hop = 0, dir = 1, open = 1, nod = 0 } = {}) => {
  x.translate(0, -hop);
  x.scale(dir, 1);
  const a = (walk ?? 0) * 6.283, go = walk === null ? 0 : 1, up = go * Math.abs(Math.sin(a)) * 14;
  for (const s of [-1, 1]) { const q = a + (s > 0 ? Math.PI : 0), fx = go ? Math.sin(q) * 92 : s * 38, fy = -14 - go * Math.max(0, Math.cos(q)) * 62; limb(x, [s * 30, -228 - up], [fx, fy], 232, -0.9 * go, 34, pants); inked(x, shoes, (p) => p.ellipse(fx + 15, fy + 2, 36, 17, 0, 0, 7), 8); }
  x.translate(0, -up);
  x.rotate(tip);
  const arm = (s) => { const h = hands[s > 0 ? 1 : 0]; limb(x, [s * 66 * wide, -424], h, 236, s * (h[1] < -430 ? 0.8 : -0.8), 32, top); inked(x, skin, (p) => p.arc(h[0], h[1], 23, 0, 7), 8); };
  arm(-1);
  inked(x, top, (p) => { const w = 84 * wide, l = skirt ? 150 : 88 * wide, b = skirt ? -92 : -196; p.moveTo(-w * 0.72, -468); p.quadraticCurveTo(0, -494, w * 0.72, -468); p.quadraticCurveTo(w * 1.1, -440, w, -360); p.lineTo(l, b); p.quadraticCurveTo(0, b + 22, -l, b); p.lineTo(-w, -360); p.quadraticCurveTo(-w * 1.1, -440, -w * 0.72, -468); p.closePath(); });
  chest?.(x);
  x.save();
  x.translate(10, -572 + nod);
  style?.(x, false);
  inked(x, skin, (p) => p.ellipse(0, 0, 94, 102, 0, 0, 7));
  x.fillStyle = "rgba(235,90,80,.32)";
  for (const s of [-1, 1]) { x.beginPath(); x.ellipse(s * 62 + 8, 34, 19, 13, 0, 0, 7); x.fill(); }
  beard?.(x);
  mouth(x, 10, 56, say);
  eyes(x, 12, -10, { look: see, open, brow });
  x.strokeStyle = INK; x.lineWidth = 9; x.beginPath(); x.moveTo(14, 12); x.quadraticCurveTo(40, 26, 14, 32); x.stroke();
  if (style) style(x, true); else inked(x, hair, (p) => { p.moveTo(-98, -12); p.bezierCurveTo(-112, -130, 104, -142, 98, -18); p.quadraticCurveTo(60, -70, 0, -66); p.quadraticCurveTo(-60, -66, -98, -12); }, 9);
  hat?.(x);
  x.restore();
  arm(1);
  hold?.(x, hands);
});
