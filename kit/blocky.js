// A world of blocks for story clips: square people, houses, trees and clouds. It is our own design, not taken from a game.
// Everything stands on y = 0 and people look toward +z. Nothing remembers anything between two frames.
import { clamp, clay, lamp, many, mix, paintMany, put, rand, slab, THREE } from "./story.js";
import { picture, sheet } from "./stage3d.js";
import { box, font } from "./util.js";

const colors = new Map();
/** One shared matte material for every color. */
export const flat = (color) => colors.get(color) ?? colors.set(color, clay(color, { roughness: 0.6, sheen: 0.08 })).get(color);
/** A block. x and z are its middle, y is its bottom. `color` is a color or a material. */
export const block = (w, h, d, color, x = 0, y = 0, z = 0, parent, round = 0.03) => put(slab(w, h, d, round, typeof color === "string" ? flat(color) : color), x, y + h / 2, z, parent);
/** A group at a place. */
export const group = (x = 0, y = 0, z = 0, parent) => put(new THREE.Group(), x, y, z, parent);

/**
 * A square person, about 1.7 units high. hair: short, long, spiky, bun or null. hat: cap, crown, beanie or null.
 * `bare` is [left, right]: a foot without a shoe. `extra(p)` adds your own parts to p.head, p.body, p.arms and so on.
 * pose: walk (steps), run (0 to 1), arms [left, right] from 0 (down) to 1 (up), reach (arms forward), mood (smile, open, oh, sad, flat), blink, hop, sit, lean, nod, look, tip.
 */
export const player = ({ shirt = "#ff6b57", pants = "#34508a", skin = "#f2c49b", hair = "short", tint = "#4a2b22", hat = null, cap = "#3f7bff", shoes = "#fff", sole = "#fffaf0", sleeves = shirt, bare = [false, false], eyes = "#1d1a2b", extra } = {}) => {
  const g = new THREE.Group(), root = group(0, 0, 0, g), body = group(0, 0.46, 0, root), head = group(0, 0.52, 0, body), dark = flat(eyes);
  block(0.56, 0.52, 0.32, shirt, 0, 0, 0, body, 0.05);
  block(0.62, 0.56, 0.54, skin, 0, 0.01, 0, head, 0.08);
  const top = (w, h, d, x, y, z, c = tint) => block(w, h, d, c, x, y, z, head, 0.05);
  if (hair) { top(0.68, 0.17, 0.6, 0, 0.47, -0.01); top(0.68, hair === "long" ? 0.62 : 0.34, 0.14, 0, hair === "long" ? -0.08 : 0.2, -0.26); top(0.2, 0.1, 0.06, 0.2, 0.41, 0.28); }
  if (hair === "long") for (const q of [-1, 1]) top(0.09, 0.5, 0.3, q * 0.325, 0, -0.1);
  if (hair === "spiky") for (const [x, z, h] of [[-0.22, 0.1, 0.13], [0.02, 0.14, 0.2], [0.23, 0.06, 0.12], [-0.1, -0.15, 0.17], [0.16, -0.16, 0.15]]) top(0.17, h, 0.17, x, 0.6, z);
  if (hair === "bun") top(0.28, 0.24, 0.28, 0, 0.6, -0.1);
  if (hat === "cap") { top(0.7, 0.2, 0.62, 0, 0.47, 0, cap); top(0.6, 0.06, 0.28, 0, 0.47, 0.42, cap); }
  if (hat === "beanie") { top(0.7, 0.26, 0.62, 0, 0.46, 0, cap); top(0.74, 0.1, 0.66, 0, 0.42, 0, "#fff"); top(0.16, 0.16, 0.16, 0, 0.72, 0, "#fff"); }
  if (hat === "crown") { top(0.66, 0.12, 0.58, 0, 0.58, 0, cap); for (const x of [-0.26, 0, 0.26]) for (const z of [-0.22, 0.22]) top(0.13, 0.16, 0.13, x, 0.66, z, cap); }
  // The face: tall eyes with a bright corner, square cheeks, and a mouth made of small blocks.
  const look = [-1, 1].map((q) => { const e = group(q * 0.14, 0.31, 0.272, head); put(slab(0.085, 0.15, 0.02, 0.02, dark), 0, 0, 0, e); put(slab(0.032, 0.045, 0.012, 0.005, lamp("#fff")), 0.016, 0.036, 0.01, e); return e; });
  for (const q of [-1, 1]) put(slab(0.09, 0.05, 0.01, 0.01, flat("#ff8f86")), q * 0.235, 0.185, 0.272, head);
  const mouth = (...parts) => { const m = group(0, 0.15, 0.274, head); for (const [x, y, w, h, c] of parts) put(slab(w, h, 0.016, 0.008, flat(c ?? eyes)), x, y, 0, m); return m; };
  const faces = { smile: mouth([0, -0.02, 0.15, 0.034], [-0.085, 0.012, 0.034, 0.034], [0.085, 0.012, 0.034, 0.034]), open: mouth([0, -0.01, 0.17, 0.1, "#7a2230"], [0, 0.03, 0.15, 0.028, "#fff"]), oh: mouth([0, -0.01, 0.095, 0.11, "#7a2230"]), sad: mouth([0, 0.012, 0.13, 0.034], [-0.076, -0.02, 0.034, 0.034], [0.076, -0.02, 0.034, 0.034]), flat: mouth([0, 0, 0.14, 0.034]) };
  const arms = [-1, 1].map((q) => { const a = group(q * 0.375, 0.46, 0, body); put(slab(0.18, 0.36, 0.22, 0.05, flat(sleeves)), 0, -0.13, 0, a); put(slab(0.17, 0.16, 0.2, 0.05, flat(skin)), 0, -0.37, 0, a); return a; });
  const legs = [-1, 1].map((q, i) => { const l = group(q * 0.142, 0.48, 0, root); put(slab(0.255, 0.36, 0.28, 0.04, flat(pants)), 0, -0.17, 0, l); l.shoe = group(0, 0, 0, l); l.foot = group(0, 0, 0, l); put(slab(0.2, 0.12, 0.22, 0.03, flat(skin)), 0, -0.36, 0, l.foot); put(slab(0.24, 0.1, 0.36, 0.04, flat(skin)), 0, -0.43, 0.05, l.foot); put(slab(0.285, 0.13, 0.4, 0.05, flat(shoes)), 0, -0.375, 0.05, l.shoe); put(slab(0.3, 0.05, 0.43, 0.02, flat(sole)), 0, -0.455, 0.05, l.shoe); l.shoe.visible = !bare[i]; l.foot.visible = bare[i]; return l; });
  const p = { g, root, body, head, arms, legs, faces };
  p.pose = ({ walk = null, run = 0, arms: A = [0, 0], reach = 0, mood = "smile", blink = 0, hop = 0, sit = 0, lean = 0, nod = 0, look: side = 0, tip = 0 } = {}) => {
    const a = (walk ?? 0) * Math.PI * 2, go = walk === null ? 0 : 1, low = sit * 0.34, [far, near] = Array.isArray(reach) ? reach : [reach, reach];
    root.position.y = hop + go * Math.abs(Math.cos(a)) * (0.04 + run * 0.1) - low;
    body.rotation.set(lean + run * go * 0.22, 0, tip);
    head.rotation.set(nod, side, 0);
    legs.forEach((l, i) => l.rotation.set(mix(Math.sin(a + i * Math.PI) * go * (0.55 + run * 0.5), -1.5, sit), 0, 0));
    arms.forEach((m, i) => m.rotation.set(-(i ? near : far) * 1.55 + Math.sin(a + (1 - i) * Math.PI) * go * (0.5 + run * 0.6), 0, (i ? 1 : -1) * (0.06 + clamp(A[i], -0.1, 1.15) * 2.75)));
    look.forEach((e) => (e.scale.y = mix(1, 0.12, clamp(blink))));
    for (const k in faces) faces[k].visible = k === mood;
    return p;
  };
  /** Puts a shoe on foot 0 or 1, or takes it off. */
  p.wear = (i, on) => { legs[i].shoe.visible = on; legs[i].foot.visible = !on; };
  extra?.(p);
  return p.pose();
};
/** Six people who are easy to tell apart. */
export const CROWD = [
  { shirt: "#ffc933", pants: "#5a4a8a", skin: "#c68a5e", tint: "#2a1a1c", hair: "spiky", shoes: "#ff5f5f" }, { shirt: "#8a62ff", pants: "#2f3a5c", skin: "#f5cda6", tint: "#e0a03c", hair: "long", shoes: "#ffb52e" },
  { shirt: "#2fc291", pants: "#6b4632", skin: "#8a5a40", tint: "#1e1518", hair: "bun", shoes: "#ffcf3a" }, { shirt: "#ff8ac4", pants: "#3e5686", skin: "#f5cda6", tint: "#b5482c", hair: "long", shoes: "#8a62ff" },
  { shirt: "#f7f2e6", pants: "#2f6f8a", skin: "#c68a5e", tint: "#3a211a", hair: "short", shoes: "#2fc291" }, { shirt: "#ff8a3c", pants: "#3a3f5c", skin: "#f2c49b", tint: "#6b4632", hat: "beanie", cap: "#2f6bff", shoes: "#4fa8ff" },
];

/** A floor of square tiles in two close colors. */
export const tiles = (a = "#86d468", b = "#7ccb5f", { wide = 46, deep = 34, size = 1, z = -6, y = 0 } = {}) => {
  const n = wide * deep, m = many(new THREE.BoxGeometry(size, 0.2, size), clay("#fff", { roughness: 0.85, sheen: 0 }), n);
  m.castShadow = false;
  paintMany(m, n, (i) => ((i % wide) + Math.floor(i / wide)) % 2 ? a : b);
  m.place((i, o) => o.position.set(((i % wide) - wide / 2 + 0.5) * size, y - 0.1, (Math.floor(i / wide) - deep / 2 + 0.5) * size + z));
  return m;
};
/** A square tree. */
export const cubeTree = (h = 2, leaf = "#45b35a", trunk = "#8a5a3c") => {
  const g = new THREE.Group();
  block(h * 0.14, h * 0.45, h * 0.14, trunk, 0, 0, 0, g);
  block(h * 0.62, h * 0.42, h * 0.62, leaf, 0, h * 0.38, 0, g, 0.06);
  block(h * 0.4, h * 0.26, h * 0.4, leaf, 0, h * 0.78, 0, g, 0.06);
  return g;
};
/** A square house, w wide and h high, with its door toward +z. `lit` gives warm windows. */
export const cubeHouse = (w = 2.4, h = 2.4, color = "#ffb13d", { d = 2, roof = "#fff", door = "#6a4a7a", glass = "#bfe9ff", lit = false, awning } = {}) => {
  const g = new THREE.Group(), pane = lit ? lamp("#ffd58a", 1.15) : clay(glass, { roughness: 0.15 });
  block(w, h, d, color, 0, 0, 0, g, 0.04);
  block(w + 0.3, 0.28, d + 0.3, roof, 0, h, 0, g, 0.05); block(w * 0.5, 0.26, d * 0.5, roof, 0, h + 0.28, 0, g, 0.05);
  block(0.62, 1.05, 0.1, door, 0, 0, d / 2, g); block(0.08, 0.08, 0.08, "#ffd84a", 0.18, 0.5, d / 2 + 0.06, g);
  for (const x of [-1, 1]) for (let y = h * 0.55; y < h - 0.3; y += 1) { block(0.56, 0.56, 0.08, "#fff", x * w * 0.3, y, d / 2, g); put(slab(0.42, 0.42, 0.1, 0.02, pane), x * w * 0.3, y + 0.28, d / 2 + 0.01, g); }
  if (awning) for (let i = 0; i < 6; i++) { const a = block(w / 6, 0.08, 0.62, i % 2 ? "#fff" : awning, (i - 2.5) * (w / 6), h * 0.5, d / 2 + 0.28, g); a.rotation.x = 0.35; }
  return g;
};
export const TOWN = ["#ff8a66", "#ffcf4a", "#7fd6cb", "#b99bff", "#ff9fc0", "#7fb8ff", "#ffad4d"];
/** A row of houses with trees between them. `x` is the middle of the row. */
export const town = ({ n = 7, x = 0, z = -4, gap = 3.1, lit = false, seed = 1, trees = true, high = 1.35 } = {}) => {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) {
    const at = x + (i - (n - 1) / 2) * gap;
    put(cubeHouse(2.3, high + rand(i * 3.1 + seed) * 1.05, TOWN[(i + seed) % TOWN.length], { lit, awning: i % 3 === 1 ? "#ff5f5f" : null }), at, 0, z, g);
    if (trees && i < n - 1) put(cubeTree(1.5 + rand(i + seed) * 0.7), at + gap / 2, 0, z + 1.5, g);
  }
  return g;
};
/** A sky with square clouds that drift slowly. */
export const cubeSky = (ctx, W, H, t, { top = "#4db4ff", low = "#d3f1ff", cloud = "rgba(255,255,255,.75)", n = 5, size = 1, high = 0.08 } = {}) => {
  const g = ctx.createLinearGradient(0, 0, 0, H * 0.75);
  g.addColorStop(0, top); g.addColorStop(1, low);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = cloud;
  for (let i = 0; i < n; i++) { const s = size * (0.8 + rand(i * 7) * 0.6), x = ((i * 470 + t * 22 + rand(i) * 200) % (W + 500)) - 300, y = H * (high + (i % 3) * 0.07); ctx.beginPath(); ctx.roundRect(x, y, 250 * s, 56 * s, 8); ctx.roundRect(x + 52 * s, y - 44 * s, 130 * s, 50 * s, 8); ctx.fill(); }
};
/** A flat board with a few big words, for doors, shops and signs. */
export const board = (text, w, h, { ink = "#fff", back = "#2b2f55", size = 0.62, weight = 800 } = {}) => {
  const px = 220, map = picture(w * px, h * px, (c, W, H) => { c.fillStyle = back; c.fillRect(0, 0, W, H); font(c, H * size, weight); const k = Math.min(1, (W * 0.86) / c.measureText(text).width); font(c, H * size * k, weight); Object.assign(c, { fillStyle: ink, textAlign: "center", textBaseline: "middle" }); c.fillText(text, W / 2, H * 0.53); });
  return put(sheet(w, h, 0.05, new THREE.MeshBasicMaterial({ map, toneMapped: false })));
};
/** Where a point of the 3D world is on the flat picture: [x, y]. Call it after s.view(). */
const spot = new THREE.Vector3();
export const onPicture = (s, env, x, y, z) => { s.camera.updateMatrixWorld(); spot.set(x, y, z).project(s.camera); return [(spot.x * 0.5 + 0.5) * env.W, (0.5 - spot.y * 0.5) * env.H]; };
/** A round label on the flat picture, such as "Level 1". `bar` from 0 to 1 adds a small bar under the words. */
export const chip = (ctx, x, y, text, { size = 44, back = "#1f2140", ink = "#fff", bar = null, fill = "#5fe08a" } = {}) => {
  ctx.save();
  font(ctx, size, 700);
  const w = ctx.measureText(text).width + size * 1.3, h = size * (bar === null ? 1.7 : 2.2);
  box(ctx, x - w / 2, y - h / 2, w, h, size * 0.5, back);
  Object.assign(ctx, { fillStyle: ink, textAlign: "center", textBaseline: "middle" });
  ctx.fillText(text, x, y - (bar === null ? 0 : size * 0.3) + size * 0.04);
  if (bar !== null) { box(ctx, x - w / 2 + size * 0.5, y + size * 0.5, w - size, size * 0.24, size * 0.12, "rgba(255,255,255,.22)"); box(ctx, x - w / 2 + size * 0.5, y + size * 0.5, (w - size) * clamp(bar, 0.06, 1), size * 0.24, size * 0.12, fill); }
  ctx.restore();
};
/** Square confetti that falls in front of the picture. */
export const confetti = (ctx, W, H, t, n = 70, list = ["#ff5f7a", "#ffcf3a", "#4fd08a", "#4fa8ff", "#b07bff"]) => {
  for (let i = 0; i < n; i++) { const y = ((rand(i) * (H + 200) + t * (190 + rand(i * 3) * 180)) % (H + 200)) - 100, x = rand(i * 5.3) * W + Math.sin(t * 2 + i) * 26; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.scale(1, 0.35 + Math.abs(Math.sin(t * 4 + i)) * 0.65); ctx.fillStyle = list[i % list.length]; ctx.fillRect(-10, -10, 20, 20); ctx.restore(); }
};
