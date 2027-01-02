// Pop-Up Book: a real book opens, and its pages stand up. Sample: Mossbank, a made-up bank for small shops.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, slab, stage } from "../../kit/stage3d.js";
import { grain, lay, overlay, piece, rect, torn } from "../../kit/paper.js";

const INK = "#1c3a33", CREAM = "#fdf3de", TABLE = "#2f6b5c", C = { red: "#e2513c", mustard: "#f0b43a", teal: "#2f8f83", pink: "#f3a3a0", navy: "#2d3f6b", brown: "#9a6240", leaf: "#6aa56b", dark: "#3d7a54", sky: "#bfe0dc", cream: "#fffaf0", plum: "#7a4567" };
const PW = 3.1, PH = 4.3; // one page

const poly = (p) => torn(p, 1, 0.5, 30), round = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, 7); return p; }, rr = (x, y, w, h, r = 6) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const put = (x, path, color, high = 0.25) => lay(x, path, color, { high, edge: "rgba(255,255,255,.28)", shade: "40,24,20" });
/** One cut-out. 100 units are 1 meter on the page. The bottom of the picture is the fold. */
const cutout = (w, h, draw) => {
  const art = piece(w, h, (x) => { x.translate(0, h / 2); draw(x); }, 2);
  // A white border around it, like every card in a pop-up book.
  const c = piece(w, h, (x) => {
    for (let i = 0; i < 20; i++) x.drawImage(art, -w / 2 + Math.cos(i * 0.314) * 4, -h / 2 + Math.sin(i * 0.314) * 4, w, h);
    x.globalCompositeOperation = "source-in";
    x.fillStyle = "#fffdf6";
    x.fillRect(-w, -h, w * 2, h * 2);
    x.globalCompositeOperation = "source-over";
    x.drawImage(art, -w / 2, -h / 2, w, h);
  }, 2);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 16;
  const g = new THREE.Group(), geo = new THREE.PlaneGeometry(w / 100, h / 100);
  geo.translate(0, h / 200, 0);
  const front = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.95 })), edge = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 1, color: "#b9a88c" }));
  edge.position.z = -0.022;
  front.castShadow = front.receiveShadow = edge.castShadow = true;
  g.add(front, edge);
  return g;
};
const man = (x, px, { coat = C.red, skin = "#c98a63", hair = "#33211c", s = 1, hat = null, up = false, skirt = false, apron = false } = {}) => {
  x.save();
  x.translate(px, 0);
  x.scale(s, s);
  for (const d of [-1, 1]) put(x, rr(d * 9 - 6, -34, 12, 34, 3), "#3a2c38", 0.1);
  put(x, poly(skirt ? [[-15, -92], [15, -92], [30, -24], [-30, -24]] : [[-19, -94], [19, -94], [22, -28], [-22, -28]]), coat, 0.25);
  if (apron) put(x, poly([[-11, -84], [11, -84], [16, -32], [-16, -32]]), C.cream, 0.1);
  x.save(); x.translate(-18, -88); x.rotate(0.22); put(x, rr(-6, 0, 12, 46, 6), coat, 0.2); x.restore();
  x.save(); x.translate(18, -88); x.rotate(up ? -2.5 : -0.24); put(x, rr(-6, 0, 12, 46, 6), coat, 0.2); put(x, round(0, 48, 6), skin, 0.05); x.restore();
  put(x, round(0, -112, 19), skin, 0.2);
  const h = new Path2D(); h.arc(0, -115, 20, Math.PI * 0.98, Math.PI * 2.02); h.quadraticCurveTo(4, -124, -20, -114); put(x, h, hair, 0.05);
  if (hat) { put(x, rr(-25, -130, 50, 7, 3), hat, 0.1); put(x, rr(-15, -146, 30, 18, 5), hat, 0.1); }
  x.fillStyle = "#33211c"; x.beginPath(); x.arc(-6, -110, 2, 0, 7); x.arc(7, -110, 2, 0, 7); x.fill();
  x.strokeStyle = "#33211c"; x.lineWidth = 1.8; x.beginPath(); x.arc(0.5, -106, 5.5, 0.4, 2.7); x.stroke();
  x.restore();
};
const awning = (x, px, y, w, a, b, drop = 26) => { const n = Math.round(w / 24); for (let i = 0; i < n; i++) { const l = px - w / 2 + (i / n) * w, k = w / n, p = new Path2D(); p.moveTo(l + k * 0.08, y); p.lineTo(l + k, y); p.lineTo(l + k, y + drop); p.arc(l + k / 2, y + drop, k / 2, 0, Math.PI); p.closePath(); put(x, p, i % 2 ? a : b, 0.12); } };
const tree = (w, h, a, b) => cutout(w, h, (x) => { put(x, rr(-7, -h * 0.5, 14, h * 0.5, 3), C.brown, 0.1); for (const [u, v, r] of [[0, -h * 0.66, w * 0.33], [-w * 0.2, -h * 0.5, w * 0.23], [w * 0.21, -h * 0.53, w * 0.24]]) put(x, round(u, v, r), u ? b : a, 0.3); });
const house = (w, h, wall, roof, o = {}) => cutout(w + 50, h + 120, (x) => {
  put(x, rr(-w / 2, -h, w, h, 2), wall, 0.3);
  put(x, o.flat ? rr(-w / 2 - 10, -h - 16, w + 20, 24, 3) : poly([[-w / 2 - 16, -h + 4], [0, -h - 78], [w / 2 + 16, -h + 4]]), roof, 0.35);
  const rows = Math.floor((h - 110) / 62);
  for (let r = 0; r < rows; r++) for (let c = 0; c < (w > 130 ? 3 : 2); c++) { const n = w > 130 ? 3 : 2, px = ((c + 0.5) / n - 0.5) * w * 0.9; put(x, rr(px - 14, -h + 26 + r * 62, 28, 38, 3), o.lit ? "#ffe08a" : C.sky, 0.08); x.fillStyle = C.cream; x.fillRect(px - 1.5, -h + 26 + r * 62, 3, 38); x.fillRect(px - 14, -h + 43 + r * 62, 28, 3); }
  put(x, rr(-w * 0.36, -72, w * 0.4, 54, 3), o.lit ? "#ffe08a" : C.sky, 0.1);
  put(x, rr(w * 0.14, -78, w * 0.24, 78, 3), o.door ?? C.plum, 0.15);
  if (o.stripe) awning(x, 0, -104, w * 0.96, o.stripe, C.cream, 18);
  if (o.sign) { put(x, rr(-w * 0.34, -142, w * 0.68, 32, 5), INK, 0.2); x.fillStyle = CREAM; x.font = "600 23px Fraunces"; x.textAlign = "center"; x.fillText(o.sign, 0, -118); }
});

/** What is painted on the two pages of each spread. */
const ground = [
  (x, w, h) => { x.fillStyle = "#cfe3b4"; x.fillRect(0, 0, w, h); x.fillStyle = "#b9d69a"; for (let i = 0; i < 90; i++) { x.beginPath(); x.ellipse(rand(i) * w, rand(i + 0.5) * h, 26, 7, 0, 0, 7); x.fill(); } x.strokeStyle = "#f4e3bd"; x.lineWidth = 120; x.beginPath(); x.moveTo(-50, h * 0.86); x.bezierCurveTo(w * 0.3, h * 0.66, w * 0.6, h * 0.9, w + 50, h * 0.7); x.stroke(); },
  (x, w, h) => { x.fillStyle = "#f6dcb2"; x.fillRect(0, 0, w, h); x.fillStyle = "#e9c48f"; for (let r = 0; r < 12; r++) for (let c = 0; c < 20; c++) x.fillRect(c * 68 + (r % 2) * 34 - 20, h * 0.52 + r * 40, 60, 32); x.fillStyle = "#cfe3b4"; x.fillRect(0, 0, w, h * 0.5); },
  (x, w, h) => { x.fillStyle = "#6d6796"; x.fillRect(0, 0, w, h); x.fillStyle = "#57527f"; x.fillRect(0, h * 0.63, w, h * 0.27); x.fillStyle = "#ffe08a"; for (let i = 0; i < 13; i++) x.fillRect(i * 104 + 20, h * 0.755, 56, 9); x.fillStyle = "rgba(255,224,138,.25)"; for (let i = 0; i < 7; i++) { x.beginPath(); x.ellipse(90 + i * 190, h * 0.5, 90, 34, 0, 0, 7); x.fill(); } },
];

export default {
  seconds: 15,
  bpm: 104,
  poster: 9.7,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env, paper = grain(W, H, 40, 1600);
    const s = stage(env, { fov: 23, fill: "#b9ae9c", panels: [[0, 9, 3, 9, 8, "#fff6e6", 2.2], [-8, 3, 4, 5, 8, "#ffeeda", 1.5], [8, 2, 2, 3, 7, "#e2ecff", 1.2]], light: { from: [-5, 9, 5.5], strength: 2.7, color: "#fff1da", reach: 6.5, size: 1.4 }, exposure: 0.96 });
    const mat = (color, more) => new THREE.MeshStandardMaterial({ color, roughness: 0.92, ...more });
    const table = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), mat(TABLE));
    table.rotation.x = -Math.PI / 2;
    table.position.y = -0.47;
    table.receiveShadow = true;
    s.scene.add(table);
    for (const d of [-1, 1]) {
      const cover = slab(PW + 0.2, 0.08, PH + 0.26, 0.03, mat("#b8402f"));
      cover.position.set(d * (PW / 2 + 0.06), -0.42, 0);
      s.scene.add(cover);
      for (let i = 0; i < 7; i++) { const b = slab(PW - i * 0.008, 0.05, PH - 0.02, 0.01, mat(i % 2 ? "#efe3c8" : "#fdf6e6")); b.position.set(d * PW / 2, -0.35 + i * 0.05, 0); s.scene.add(b); }
    }
    // Every spread is one picture. The left and the right page each show half of it.
    const skins = ground.map((draw) => { const c = Object.assign(document.createElement("canvas"), { width: 1240, height: 860 }), x = c.getContext("2d"); draw(x, 1240, 860); const g = x.createLinearGradient(540, 0, 700, 0); g.addColorStop(0, "rgba(60,30,20,0)"); g.addColorStop(0.5, "rgba(60,30,20,.3)"); g.addColorStop(1, "rgba(60,30,20,0)"); x.fillStyle = g; x.fillRect(540, 0, 160, 860); return [0, 1].map((side) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(0.5, 1); t.offset.set(side * 0.5, 0); t.anisotropy = 16; return t; }); });
    const flat = (side) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), mat("#fff")); m.rotation.x = -Math.PI / 2; m.position.set((side ? 1 : -1) * PW / 2, 0.004, 0); m.receiveShadow = true; s.scene.add(m); return m; };
    const left = flat(0), right = flat(1);
    // The page that turns: a strip of 24 pieces that bends like paper.
    const SEG = 24, leafGeo = new THREE.PlaneGeometry(1, PH, SEG, 1), leaves = [THREE.FrontSide, THREE.BackSide].map((side) => { const m = new THREE.Mesh(leafGeo, mat("#fff", { side })); m.castShadow = m.receiveShadow = true; s.scene.add(m); return m; });
    const bend = (k) => {
      const a = k * Math.PI, p = leafGeo.attributes.position, curl = Math.sin(a) * 1.1;
      let x = 0, y = 0.012;
      for (let i = 0; i <= SEG; i++) {
        for (const r of [0, 1]) p.setXYZ(i + r * (SEG + 1), x, y, r ? PH / 2 : -PH / 2);
        const q = a + curl * (i / SEG - 0.62) * (k < 0.5 ? -1 : -1);
        x += (Math.cos(q) * PW) / SEG;
        y = Math.max(0.012, y + (Math.sin(q) * PW) / SEG);
      }
      p.needsUpdate = true;
      leafGeo.computeVertexNormals();
    };

    // ---- The pictures that stand up: [card, x, z, when, tilt] ----
    const sun = cutout(190, 190, (x) => { for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; put(x, poly([[Math.cos(a - 0.13) * 54, -95 + Math.sin(a - 0.13) * 54], [Math.cos(a) * 88, -95 + Math.sin(a) * 88], [Math.cos(a + 0.13) * 54, -95 + Math.sin(a + 0.13) * 54]]), C.mustard, 0.1); } put(x, round(0, -95, 52), "#f7c650", 0.3); });
    const hills = (a, b, h) => cutout(600, h, (x) => { for (const [c, n, k] of [[a, 1, 1], [b, 2, 0.68]]) { const p = new Path2D(); p.moveTo(-294, 0); for (let u = -294; u <= 294; u += 12) p.lineTo(u, -h * k * (0.72 + 0.2 * Math.sin(u * 0.013 + n * 2.4))); p.lineTo(294, 0); put(x, p, c, 0.4); } });
    const cart = cutout(330, 300, (x) => {
      for (const u of [-96, 96]) put(x, rr(u - 5, -226, 10, 140, 2), C.brown, 0.1);
      awning(x, 0, -236, 246, C.red, C.cream, 30);
      put(x, poly([[-104, -236], [-86, -262], [86, -262], [104, -236]]), C.red, 0.2);
      man(x, 6, { coat: C.teal, apron: true, hair: "#4a2c20", s: 1.18 });
      put(x, rr(-118, -98, 236, 62, 6), C.mustard, 0.4);
      x.fillStyle = INK; x.font = "600 40px Fraunces"; x.textAlign = "center"; x.fillText("soup", 0, -53);
      put(x, rr(-84, -128, 62, 32, 8), "#56606e", 0.2); put(x, rr(-92, -134, 78, 9, 4), "#747f8e", 0.1);
      for (const u of [36, 66]) put(x, poly([[u - 13, -114], [u + 13, -114], [u + 8, -98], [u - 8, -98]]), C.cream, 0.1);
      for (const u of [-66, 66]) { put(x, round(u, -28, 27), C.plum, 0.25); put(x, round(u, -28, 17), C.cream, 0.05); put(x, round(u, -28, 6), C.plum, 0); }
    });
    const folk = (w, list) => cutout(w, 172, (x) => list.forEach((l) => man(x, l[0], l[1])));
    const shop = cutout(390, 400, (x) => {
      put(x, rr(-150, -290, 300, 290, 3), C.pink, 0.4);
      put(x, poly([[-172, -286], [-120, -368], [120, -368], [172, -286]]), C.plum, 0.4);
      for (const u of [-84, 0, 84]) { put(x, rr(u - 26, -268, 52, 60, 4), C.sky, 0.1); x.fillStyle = C.cream; x.fillRect(u - 2, -268, 4, 60); }
      put(x, rr(-120, -196, 240, 42, 6), INK, 0.3);
      x.fillStyle = CREAM; x.font = "600 32px Fraunces"; x.textAlign = "center"; x.fillText("Soup Shop", 0, -164);
      awning(x, 0, -146, 290, C.red, C.cream, 24);
      put(x, rr(-130, -102, 150, 84, 4), "#ffe6a6", 0.15);
      for (const u of [-98, -56, -14]) { put(x, rr(u - 15, -50, 30, 26, 6), u === -56 ? C.teal : C.red, 0.1); }
      put(x, rr(42, -108, 78, 108, 4), C.teal, 0.25); put(x, rr(54, -96, 54, 48, 4), C.sky, 0.05); put(x, round(54, -34, 4), C.mustard, 0);
    });
    const lampPost = () => cutout(70, 210, (x) => { put(x, rr(-4, -170, 8, 170, 2), INK, 0.1); put(x, round(0, -182, 20), "#ffe08a", 0.2); put(x, rr(-16, -208, 32, 8, 3), INK, 0.05); });
    const bunting = cutout(590, 130, (x) => { x.strokeStyle = CREAM; x.lineWidth = 4; x.beginPath(); x.moveTo(-290, -118); x.quadraticCurveTo(0, -40, 290, -118); x.stroke(); for (let i = 0; i < 15; i++) { const k = (i + 0.5) / 15, u = -290 + k * 580, v = -118 + 4 * k * (1 - k) * 39; put(x, poly([[u - 15, v], [u + 15, v], [u, v + 34]]), [C.red, C.mustard, C.teal, C.pink, C.cream][i % 5], 0.1); } });
    const sets = [
      [[hills("#9cc79a", "#7cb083", 210), 0, -1.75, 0], [sun, 1.55, -1.95, 0.1, 0.5], [tree(150, 210, C.leaf, C.dark), -2.25, -0.95, 0.16], [tree(120, 165, C.dark, C.leaf), 2.35, -0.6, 0.22], [cart, -0.1, 0.12, 0.3], [folk(100, [[0, { coat: C.red, hat: C.navy, s: 0.98, up: true }]]), 1.72, 0.78, 0.55]],
      [[hills("#a8cf9f", "#86b98b", 190), 0, -1.85, 0], [house(120, 170, C.mustard, C.brown, { door: C.teal }), -2.3, -1.1, 0.12], [shop, 0.05, -0.5, 0.24], [tree(150, 220, C.leaf, C.dark), 2.3, -0.9, 0.2], [folk(260, [[-82, { coat: C.navy, hair: "#8b5a2b" }], [-20, { coat: C.mustard, skirt: true, skin: "#8d5a3f" }], [42, { coat: C.red, s: 0.72, up: true }], [96, { coat: C.teal, hat: C.plum }]]), -1.35, 0.95, 0.5], [folk(100, [[0, { coat: C.teal, apron: true, hair: "#4a2c20", up: true }]]), 1.45, 0.55, 0.62]],
      [[house(150, 300, "#8f86c2", C.navy, { lit: true }), -2.3, -1.75, 0], [house(170, 360, C.teal, "#1f5b57", { lit: true, flat: true }), -0.75, -1.85, 0.05], [house(150, 320, "#c86a7d", C.plum, { lit: true }), 0.85, -1.8, 0.1], [house(160, 280, C.mustard, C.brown, { lit: true, flat: true }), 2.35, -1.75, 0.15], [house(150, 180, C.pink, C.plum, { lit: true, stripe: C.red, sign: "Soup" }), -1.5, -0.75, 0.22], [house(150, 165, C.sky, C.navy, { lit: true, stripe: C.teal, sign: "Books" }), 0.15, -0.72, 0.28], [house(150, 190, "#f3c58a", C.red, { lit: true, stripe: C.mustard, sign: "Bread" }), 1.8, -0.75, 0.34], [bunting, 0, -0.35, 0.5, 0, 1.55], [lampPost(), -2.6, 0.2, 0.4], [lampPost(), 2.6, 0.2, 0.44], [folk(300, [[-120, { coat: C.red }], [-62, { coat: C.cream, skirt: true, skin: "#8d5a3f" }], [-8, { coat: C.teal, s: 0.7, up: true }], [52, { coat: C.mustard, hat: C.navy }], [112, { coat: C.pink, skirt: true, hair: "#8b5a2b" }]]), -1.1, 1.0, 0.52], [folk(230, [[-70, { coat: C.navy, skin: "#8d5a3f", up: true }], [0, { coat: C.teal, apron: true, hair: "#4a2c20", up: true, s: 1.1 }], [70, { coat: C.red, skirt: true }]]), 1.55, 1.15, 0.58]],
    ];
    sets.forEach((set) => set.forEach(([m, x, z, , , y = 0]) => { m.position.set(x, 0.01 + y * 0, z); s.scene.add(m); }));
    const START = [-0.35, 4.05, 7.5], TURN = [3.62, 7.07], LONG = 0.72;

    return (ctx, t, sub) => {
      const now = START.findLastIndex((a) => t >= a), turn = TURN.findIndex((a) => t >= a - 0.02 && t < a + LONG), shown = TURN.filter((a) => t >= a - 0.02).length;
      left.material.map = skins[turn >= 0 ? turn : shown][0];
      right.material.map = skins[shown][1];
      for (const l of leaves) l.visible = turn >= 0;
      if (turn >= 0) { leaves[0].material.map = skins[turn][1]; const b = skins[turn + 1][0]; leaves[1].material.map = b; bend(ease.inOut(span(t, TURN[turn], TURN[turn] + LONG)) * 0.5 + span(t, TURN[turn], TURN[turn] + LONG) * 0.5); if (!leaves[1].userData.ok) { leaves[1].userData.ok = true; } }
      sets.forEach((set, i) => {
        const fall = i < 2 ? ease.in(span(t, TURN[i] - 0.34, TURN[i] + 0.06)) : 0;
        set.forEach(([m, , z, at, tip = 0, y = 0], j) => {
          const up = spring(t, START[i] + at * 1.15, 8.5, 0.42), a = (1 - up) * 1.5 + fall * 1.5;
          m.visible = up > 0.005 && fall < 1 && t >= START[i];
          m.rotation.x = -Math.min(1.56, a) + Math.sin(t * 2.1 + j * 1.7) * 0.008;
          m.position.y = 0.012 + y * clamp(up) * (1 - fall) + j * 0.0006;
        });
      });
      // The evening comes with the last page.
      const dusk = ease.inOut(span(t, 7.1, 8.3)), c = new THREE.Color("#fff1da").lerp(new THREE.Color("#ffc9a0"), dusk);
      s.sun.color.copy(c);
      s.sun.intensity = mix(2.7, 2.2, dusk);
      table.material.color.set(TABLE).lerp(new THREE.Color("#2b4a63"), dusk);
      const far = (tall ? 27 : 17.6) * mix(0.9, 1, ease.soft(span(t, 0, 2))) * mix(1, 0.94, ease.inOut(span(t, 7.4, 10.4))) * mix(1, tall ? 1.27 : 1.2, ease.inOut(span(t, 10.5, 11.8)));
      const a = mix(-0.24, 0.2, ease.inOut(span(t, 0, 12))), high = mix(0.5, 0.4, ease.inOut(span(t, 7.4, 10))), end = ease.inOut(span(t, 10.5, 11.8));
      const ty = mix(tall ? 0.3 : 0.62, tall ? 1.5 : 1.05, end), tx = tall ? 0 : end * -3.1;
      s.look([tx + Math.sin(a) * Math.cos(high) * far, ty + Math.sin(high) * far, Math.cos(a) * Math.cos(high) * far], [tx, ty, 0.1]);
      ctx.fillStyle = TABLE;
      ctx.fillRect(0, 0, W, H);
      s.paint(ctx, sub);
      const v = ctx.createRadialGradient(cx, H * 0.5, Math.min(W, H) * 0.45, cx, H * 0.5, Math.max(W, H) * 0.72);
      v.addColorStop(0, "rgba(10,26,30,0)");
      v.addColorStop(1, "rgba(10,26,30,.5)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, W, H);

      const o = { x: cx, y: tall ? 1440 : 1000, size: tall ? 112 : 88, color: CREAM, family: "Fraunces", track: -0.02, lead: 1.08, gap: 0.1 };
      words(ctx, t, tall ? "Once there\nwas a cart." : "Once there was a cart.", { ...o, at: 0.45, out: 3.4 });
      words(ctx, t, "Then a shop.", { ...o, at: 4.4, out: 6.8 });
      words(ctx, t, tall ? "Then a\nwhole street." : "Then a whole street.", { ...o, at: 7.9, out: 10.4 });
      const e = tall ? { ...o, y: 360 } : { ...o, align: "left", x: 110, y: 500 };
      words(ctx, t, "Mossbank", { ...e, size: tall ? 205 : 166, at: 11.1 });
      words(ctx, t, tall ? "Loans for first chapters." : "Loans for\nfirst chapters.", { ...e, y: tall ? 456 : 586, size: tall ? 72 : 66, at: 11.7 });
      overlay(ctx, paper, 0.42);
      signoff(ctx, env, t, 13.2, CREAM);
    };
  },
  music: (m) => {
    // A storyteller's band: wood, paper and a small bell. 26 beats, every page turn is a little drum.
    const up = (b, notes) => { m.paper(b, 1.2, 0.3); notes.forEach((n, i) => m.wood(b + 0.15 + i * 0.22, n, 0.9)); };
    up(0, [60, 64, 67, 72, 76]);
    m.pad(0, [48, 55, 60, 64], 6, 0.6, 1000);
    m.every(1.5, 6, 0.5, (b, i) => m.wood(b, [67, 72, 76, 72, 74, 71, 67, 71, 72][i], i % 2 ? 0.5 : 0.8));
    m.every(1, 6, 1, (b, i) => (i % 2 ? m.brush(b, 0.8) : m.bass(b, [48, 43, 45][i >> 1], 0.8)));
    for (const b of [6.25, 12.2]) { m.paper(b, 1.6, 0.5); m.whoosh(b + 0.7, 0.45, 0.6); m.boom(b + 1, 0.35); }
    up(7.05, [65, 69, 72, 77, 81]);
    m.pad(7, [41, 53, 57, 60], 5.2, 0.6, 1100);
    m.every(8.5, 12, 0.5, (b, i) => m.wood(b, [77, 81, 84, 81, 79, 77, 76][i], i % 2 ? 0.55 : 0.85));
    m.every(8, 12, 1, (b, i) => { (i % 2 ? m.snap : m.kick)(b, 0.5); m.bass(b, [41, 41, 43, 43][i], 0.8); });
    up(13, [60, 64, 67, 72, 76, 79, 84, 88]);
    m.pad(13, [48, 55, 60, 64, 67], 6, 0.9, 1500);
    m.every(14, 25, 1, (b, i) => { (i % 2 ? m.snap : m.kick)(b, 0.7); m.brush(b + 0.5, 0.6); });
    m.every(14, 25, 0.5, (b, i) => m.wood(b, [84, 79, 76, 79, 81, 84, 88, 84, 83, 79, 74, 79, 84, 88, 91, 88, 84, 79, 76, 72, 76, 79][i], i % 2 ? 0.5 : 0.85));
    m.every(14, 25, 2, (b, i) => m.bass(b, [48, 53, 55, 48, 53, 48][i], 1.2, 0.9));
    m.pad(19, [48, 55, 60, 64, 71], 6.5, 0.9, 1500);
    m.roll(19.3, [72, 76, 79, 84, 91], "bell", 0.9, 0.12);
    m.roll(24.5, [60, 67, 72, 76, 84], "keys", 1, 0.08);
  },
};
