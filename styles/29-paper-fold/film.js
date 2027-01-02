// Paper Fold: one sheet of paper that becomes whatever it needs to be. Sample: Farnote, a made-up app that prints and posts your letters.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, stage } from "../../kit/stage3d.js";
import { grain, lay, overlay, piece } from "../../kit/paper.js";

const INK = "#23305c", CREAM = "#fff8ea", CORAL = "#ff6a4d";
const LINE = "The tree has flowers again.";

// ---- Four shapes, each made of the same 16 triangles. The nose of everything points to +x. ----
const halves = (f) => [-1, 1].flatMap(f);
const fan = (top, path) => path.slice(1).map((p, i) => [top, path[i], p]);
/** Splits a line with corners into `n` equal parts per leg. */
const walk = (corners, n) => corners.slice(1).flatMap((b, i) => Array.from({ length: n }, (_, k) => corners[i].map((v, j) => mix(v, b[j], k / n)))).concat([corners.at(-1)]);
const SHEET = halves((s) => fan([0, 1.42, 0], walk([[0, -1.42, 0], [s * 1.02, -1.42, 0], [s * 1.02, 1.42, 0]], 4)));
const PLANE = halves((s) => fan([1.95, 0, 0], walk([[-1.35, -0.55, 0], [-1.45, 0.06, s * 0.1], [-1.4, 0.3, s * 1.25]], 4)));
const BOAT = halves((s) => {
  const bow = [1.85, 0.66, 0], back = [-1.85, 0.66, 0], a = [0.95, -0.32, s * 0.36], b = [-0.95, -0.32, s * 0.36], d = [0, 0.38, s * 0.66], top = [0, 1.5, 0], l = [-0.86, 0.36, 0], r = [0.86, 0.36, 0], c = [0, 0.26, s * 0.2];
  return [[bow, a, d], [a, b, d], [b, back, d], [a, b, [0, -0.32, 0]], [top, l, c], [top, c, r], [top, l, c], [top, c, r]];
});
const BIRD = (flap) => halves((s) => {
  const y1 = 0.18 + flap * 0.5, y2 = 0.1 + flap * 1.25, f = [0.52, 0.16, s * 0.13], b = [-0.5, 0.16, s * 0.13], u = [0.46, -0.24, 0], v = [-0.42, -0.24, 0], m = [0.5, y1, s * 0.95], n = [-0.52, y1, s * 0.95];
  return [[[1.4, 1.0, 0], f, u], [[1.4, 1.0, 0], [1.86, 0.68, 0], [1.24, 0.72, s * 0.05]], [f, u, b], [u, b, v], [[-1.8, 0.95, 0], b, v], [f, b, m], [b, m, n], [m, n, [-0.2, y2, s * 1.95]]];
});

export default {
  seconds: 15,
  bpm: 88,
  poster: 6.9,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env, paper = grain(W, H, 44, 2000), midY = tall ? 860 : 520, k = tall ? 1.05 : 1;
    const s = stage(env, { fov: 22, fill: "#cfd0d8", panels: [[0, 8, 3, 9, 7, "#ffffff", 2.3], [-7, 3, 5, 5, 8, "#fff2e0", 1.5], [7, 0, 4, 4, 7, "#dfe6ff", 1.1]], light: { from: [-4, 8, 7], strength: 2.6, color: "#fff6ea", reach: 4, size: 0.5 }, exposure: 0.97 });

    // The sheet: one side has the letter on it, the other side is coral.
    const c = Object.assign(document.createElement("canvas"), { width: 1024, height: 1426 }), x = c.getContext("2d"), map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 16;
    let drawn = -1;
    const write = (n) => {
      if (n === drawn) return;
      drawn = n;
      x.fillStyle = CREAM;
      x.fillRect(0, 0, 1024, 1426);
      x.strokeStyle = "rgba(80,120,200,.2)";
      x.lineWidth = 3;
      for (let y = 300; y < 1380; y += 104) { x.beginPath(); x.moveTo(90, y); x.lineTo(934, y); x.stroke(); }
      x.fillStyle = INK;
      x.font = "600 118px Fraunces";
      const t = LINE.slice(0, n), rows = ["The tree has", "flowers again."];
      x.fillText(t.slice(0, 12), 110, 590);
      x.fillText(t.slice(13), 110, 590 + 156);
      if (n >= LINE.length) { x.strokeStyle = CORAL; x.lineWidth = 11; x.lineCap = "round"; x.beginPath(); x.moveTo(640, 1000); x.bezierCurveTo(600, 930, 520, 980, 640, 1080); x.bezierCurveTo(760, 980, 680, 930, 640, 1000); x.stroke(); }
      map.needsUpdate = true;
    };
    const geo = new THREE.BufferGeometry(), pos = new Float32Array(16 * 9), uv = new Float32Array(16 * 6);
    SHEET.flat().forEach(([a, b], i) => { uv[i * 2] = a / 2.04 + 0.5; uv[i * 2 + 1] = b / 2.84 + 0.5; });
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const obj = new THREE.Group(), mats = [new THREE.MeshStandardMaterial({ map, side: THREE.FrontSide, roughness: 0.9, flatShading: true }), new THREE.MeshStandardMaterial({ color: CORAL, side: THREE.BackSide, roughness: 0.88, flatShading: true })];
    for (const m of mats) { const q = new THREE.Mesh(geo, m); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; obj.add(q); }
    s.scene.add(obj);
    // Every shape keeps a list that says which corner of its drawing goes to which corner of the sheet.
    const all = (tris) => tris.map((_, i) => [0, 1, 2].map((j) => [i, j])), get = (tris, ids) => ids.map((r) => r.map(([i, j]) => tris[i][j]));
    /** Turns every triangle so that the chosen side of the paper looks outward. */
    const facing = (tris, out, mid = [0, 0, 0]) => all(tris).map((r, i) => {
      const [a, b, d] = tris[i], u = b.map((v, k) => v - a[k]), w = d.map((v, k) => v - a[k]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], m = [0, 1, 2].map((k) => (a[k] + b[k] + d[k]) / 3 - mid[k]);
      return (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] > 0) === out ? r : [r[0], r[2], r[1]];
    });
    /** Gives every triangle of `from` the nearest free triangle of the next shape, so nothing crosses while it folds. */
    const near = (from, tris, ids) => {
      const free = new Set(ids.map((_, i) => i));
      return from.map((src) => {
        let best = [1e9];
        for (const i of free) for (let k = 0; k < 3; k++) { const r = [0, 1, 2].map((j) => ids[i][(j + k) % 3]), c = r.reduce((v, [x1, x2], j) => v + tris[x1][x2].reduce((q, n, m) => q + (n - src[j][m]) ** 2, 0), 0); if (c < best[0]) best = [c, i, r]; }
        free.delete(best[1]);
        return best[2];
      });
    };
    // The sheet stands upright and the plane lies flat: `lift` stands a shape up so both point the same way.
    const lift = (tris) => tris.map((r) => r.map(([x1, y1, z1]) => [z1, x1, y1])), LAY = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1)), NONE = new THREE.Quaternion();
    const sheetIds = SHEET.map(([a, b, d], i) => ((b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) > 0 ? [0, 1, 2] : [0, 2, 1]).map((j) => [i, j]));
    const front = get(SHEET, sheetIds), plane = get(PLANE, sheetIds), planeUp = lift(plane);
    front.forEach((tri, i) => tri.forEach((q, j) => { uv[i * 6 + j * 2] = q[0] / 2.04 + 0.5; uv[i * 6 + j * 2 + 1] = q[1] / 2.84 + 0.5; }));
    const boat = get(BOAT, near(plane, BOAT, facing(BOAT, false))), rest = BIRD(0.3), out = facing(rest, false, [0, -0.1, 0]), wingsA = near(boat, rest, out), wingsB = near(front, lift(rest), out);
    const fold = (A, B, q) => { let n = 0; for (let i = 0; i < 16; i++) { const e = ease.inOut(clamp(q * 1.35 - (i % 8) * 0.045)); for (let j = 0; j < 3; j++) for (let a = 0; a < 3; a++) pos[n++] = mix(A[i][j][a], B[i][j][a], e); } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };

    // ---- The world is flat paper, drawn once and moved past. ----
    const put = (p, color, high = 0.6, edge = "rgba(255,255,255,.4)") => (q) => lay(q, p, color, { high, shade: "30,36,80", edge });
    const cloud = (w, color, n) => piece(w + 80, w * 0.5 + 80, (q) => { const p = new Path2D(); for (let i = 0; i < 6; i++) { const u = (i / 5 - 0.5) * w * 0.72, r = w * (0.13 + 0.1 * Math.sin((i / 5) * 3.14) + rand(n + i) * 0.03); p.moveTo(u + r, 0); p.arc(u, -r * 0.35, r, 0, 7); } p.rect(-w * 0.42, -w * 0.02, w * 0.84, w * 0.12); put(p, color, 0.6, "rgba(255,255,255,0)")(q); });
    const clouds = Array.from({ length: 9 }, (_, i) => cloud(260 + rand(i) * 320, ["#ffffff", "#eef6ff", "#fff3e4"][i % 3], i * 7));
    const grey = Array.from({ length: 6 }, (_, i) => cloud(420 + rand(i) * 300, ["#7f8fb5", "#93a3c6", "#6c7ba3"][i % 3], i * 5));
    const wave = (color, n, r) => piece(W + 900, 720, (q) => { const p = new Path2D(), w = W + 900; p.moveTo(-w / 2, 340); p.lineTo(-w / 2, -250); for (let u = -w / 2; u < w / 2; u += r * 2) { p.quadraticCurveTo(u + r * 0.9, -250 + r * 0.95, u + r * 1.7, -250 - r * 0.25); p.quadraticCurveTo(u + r * 1.5, -250 + r * 0.3, u + r * 2, -250); } p.lineTo(w / 2, 340); p.closePath(); put(p, color, 0.9)(q); });
    const waves = [["#3f67b5", 130], ["#2f539f", 150], ["#254487", 165], ["#1c356f", 180]].map(([col, r], i) => [wave(col, i, r * (tall ? 0.9 : 1)), r * 2 * (tall ? 0.9 : 1)]);
    const roofs = (color, lit, n, big) => piece(W + 1500, 900, (q, w) => { let u = -w / 2, i = 0; while (u < w / 2) { const a = (130 + rand(n + i) * 110) * big, h = (210 + rand(n * 3 + i) * 210) * big, p = new Path2D(); p.moveTo(u, 440); p.lineTo(u, 440 - h); p.lineTo(u + a / 2, 440 - h - a * 0.44); p.lineTo(u + a, 440 - h); p.lineTo(u + a, 440); p.closePath(); put(p, color, 0.7)(q); for (let r = 0; r < 3; r++) for (let e = 0; e < 2; e++) if (rand(n + i * 9 + r * 2 + e) > 0.45) { q.fillStyle = lit; q.fillRect(u + a * (0.2 + e * 0.36), 440 - h + 24 * big + r * 62 * big, a * 0.2, 32 * big); } u += a + 4; i++; } });
    const town = [roofs("#a8567c", "#ffc98a", 1, 0.9), roofs("#6f3b70", "#ffd37a", 5, 1.25), roofs("#3c2458", "#ffdc8c", 9, 1.7)];
    const SEA = [5.3, 8.1], scenes = { sky: ["#8ecdf2", "#e6f5fb"], storm: ["#4a5a8c", "#a7b6d6"], dusk: ["#5b4aa0", "#ffab8f"], night: ["#2c2860", "#8d5a94"], page: ["#ffd9b8", "#ffeeda"] };
    const blend = (a, b, q) => a.map((h, i) => new THREE.Color(h).lerp(new THREE.Color(b[i]), q).getStyle());

    return (ctx, t, sub) => {
      let tone = blend(scenes.page, scenes.sky, ease.inOut(span(t, 2.5, 3.1)));
      if (t > 4.6) tone = blend(scenes.sky, scenes.storm, ease.inOut(span(t, 4.6, 5.4)));
      if (t > 7.6) tone = blend(scenes.storm, scenes.dusk, ease.inOut(span(t, 7.6, 8.6)));
      if (t > 10.2) tone = blend(scenes.dusk, scenes.page, ease.inOut(span(t, 10.5, 11.3)));
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, tone[0]);
      g.addColorStop(1, tone[1]);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      const pass = (p, px, py, size = 1) => { ctx.save(); ctx.translate(px, py); ctx.scale(size, size); ctx.drawImage(p, -p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); };
      // Clouds.
      const fly = ease.inOut(span(t, 2.6, 3.5)), road = Math.max(0, t - 2.6);
      const drift = (list, speed, top, low, alpha, rise, near) => { if (alpha <= 0) return; ctx.globalAlpha = 1; list.forEach((p, i) => { if ((i % 3 === 0) !== near) return; const sp = speed * (near ? 2.1 : 0.7 + (i % 3) * 0.35), all = W + 900, px = ((((rand(i * 3) * all - road * sp) % all) + all) % all) - 450; pass(p, px, mix(top, low, rand(i * 7 + 1)) + rise, near ? 1.35 : 0.8); }); };
      const inSky = t > 2.5 && t < 5.6, up = (1 - fly) * H * 0.9 + ease.in(span(t, 4.7, 5.6)) * -H;
      if (inSky) drift(clouds, 420, H * 0.12, H * 0.9, 1, up, false);
      const inStorm = t > 4.5 && t < 8.7, bow = (1 - ease.out(span(t, 4.6, 5.6))) * -500 + ease.in(span(t, 7.8, 8.6)) * -700;
      if (inStorm) drift(grey, 160, tall ? 220 : 60, tall ? 480 : 260, 1, bow, false), drift(grey, 120, tall ? 140 : 10, tall ? 330 : 120, 1, bow, true);
      if (t > 4.9 && t < 8.2) { ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineCap = "round"; ctx.globalAlpha = span(t, 4.9, 5.3) * (1 - span(t, 7.6, 8.1)); for (let i = 0; i < 60; i++) { const q = (rand(i) + t * (1.5 + rand(i * 3) * 0.5)) % 1, px = rand(i * 1.7) * W * 1.2 - q * 160, py = q * (H + 200) - 100; ctx.lineWidth = 3 + rand(i) * 3; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 13, py + 62); ctx.stroke(); } ctx.globalAlpha = 1; }
      // The sea comes up from below, and goes down again when the bird leaves it.
      const sea = ease.out(span(t, 5.0, 6.0)) * (1 - ease.in(span(t, 7.9, 8.7))), level = tall ? 1030 : 660;
      const water = (from, to) => { if (sea > 0) for (let i = from; i < to; i++) { const [p, loop] = waves[i], off = (road * (150 + i * 75)) % loop; pass(p, cx - off + loop * 1.2, level + i * (tall ? 74 : 56) + 250 - 30 + Math.sin(t * 2.3 + i * 1.3) * 15 + (1 - sea) * 900); } };
      water(0, 2);
      if (sea > 0 && tall) { ctx.fillStyle = "#1c356f"; ctx.fillRect(0, level + 560 + (1 - sea) * 900, W, H); }
      const roof = ease.out(span(t, 8.0, 9.2)) * (1 - ease.in(span(t, 10.4, 11.1)));
      const city = (from, to) => { if (roof > 0) for (let i = from; i < to; i++) pass(town[i], cx + 560 - (t - 8) * (90 + i * 130), (tall ? 1260 : 760) + i * (tall ? 150 : 105) + 40 + (1 - roof) * 900); };
      city(0, 2);

      // ---- The sheet itself ----
      write(Math.round(span(t, 0.25, 1.95) * LINE.length));
      const flap = Math.sin(t * 8.4) * 0.75 + 0.3, bird = BIRD(flap);
      const f1 = span(t, 2.45, 3.2), f2 = span(t, 5.2, 5.95), f3 = span(t, 7.75, 8.5), f4 = span(t, 10.45, 11.2);
      if (f2 <= 0) fold(front, planeUp, f1); else if (f3 <= 0) fold(plane, boat, f2); else if (f4 <= 0) fold(boat, get(bird, wingsA), f3); else fold(lift(get(bird, wingsB)), front, f4);
      const pulse = (q) => Math.sin(Math.PI * clamp(q)), loopK = ease.inOut(span(t, 3.5, 4.7));
      const turnA = ease.inOut(f1), turnB = ease.inOut(f2), turnC = ease.inOut(f3), turnD = ease.inOut(f4);
      // Turning: front view for the letter, three quarters from the side for everything that travels.
      const yaw = mix(-0.28 + Math.sin(t * 0.8) * 0.1, -0.5, turnA) + turnB * 0.06 - turnC * 0.1 + turnD * 0.54 - (turnD > 0 ? 0 : 0);
      const roll = (1 - turnA) * 0.05 + pulse(f1) * 0.7 + Math.sin(t * 2.6) * 0.07 * turnA + loopK * (f2 > 0 ? 0 : 1) * 0 - ease.in(span(t, 4.75, 5.3)) * 0.75 * (1 - turnB) + Math.sin(t * 2.3) * 0.09 * turnB * (1 - turnC) - turnD * Math.sin(t * 2.6) * 0.07;
      const pitch = mix(-0.06, 0.42, turnA) - turnB * 0.14 + turnC * 0.06 - turnD * 0.34 + pulse(f1) * 0.5 + pulse(f3) * 0.4;
      obj.rotation.set(0, 0, 0);
      obj.quaternion.setFromEuler(new THREE.Euler(pitch, yaw, roll, "XYZ"));
      const flat = f4 > 0 ? 1 - turnD : f2 > 0 ? 0 : turnA;
      if (f2 <= 0 || f4 > 0) obj.quaternion.multiply(NONE.clone().slerp(LAY, flat));
      if (f1 >= 1 && f2 <= 0) obj.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.sin((t - 3.2) * 3) * 0.16 + loopK * Math.PI * 2));
      const arrive = spring(t, -0.35, 7, 0.25), bob = Math.sin(t * 2.3) * 0.07;
      const u = 1 / (tall ? 150 : 148);
      obj.position.set(mix(0, Math.sin(t * 1.3) * 0.25, turnA) * (1 - turnD), (1 - arrive) * -6 + bob * turnA * (1 - turnD) + pulse(f1) * 0.5 + pulse(f2) * 0.35 + (turnB - turnC) * (tall ? -0.25 : -0.3) + turnC * (1 - turnD) * (tall ? 0.35 : -0.2), 0);
      const end = ease.inOut(span(t, 11.3, 12.1));
      if (!tall) obj.position.x += end * 2.15;
      obj.position.y += end * (tall ? 0.95 : 0.0);
      const size = mix(tall ? 1.12 : 1.06, tall ? 0.94 : 1.12, turnA) * mix(1, 1.0, turnD) * mix(1, tall ? 0.94 : 0.96, end);
      obj.scale.setScalar(size);
      const d = tall ? 15.4 : 11.2;
      s.look([0, 0, d], [0, tall ? -0.26 : -0.04, 0]);
      // A soft shadow behind the sheet when it lies still.
      const still = (1 - span(t, 2.45, 2.7)) + span(t, 10.95, 11.3);
      if (still > 0) { const ppu = H / (2 * d * Math.tan((11 * Math.PI) / 180)); ctx.save(); ctx.globalAlpha = still * 0.5; ctx.filter = "blur(34px)"; ctx.translate(cx + obj.position.x * ppu + 20, H / 2 - (obj.position.y + (tall ? 0.26 : 0.04)) * ppu + 44); ctx.scale(Math.max(0.05, Math.abs(Math.cos(yaw))), 1); ctx.fillStyle = "#b06a4a"; ctx.fillRect(-1.0 * ppu * size, -1.4 * ppu * size, 2.0 * ppu * size, 2.8 * ppu * size); ctx.restore(); }
      s.paint(ctx, sub);
      water(2, 4);
      if (sea > 0) { ctx.fillStyle = "#1c356f"; ctx.fillRect(0, level + (tall ? 700 : 560) + (1 - sea) * 900, W, H); }
      city(2, 3);
      if (inSky) drift(clouds, 420, H * (tall ? 0.66 : 0.8), H * (tall ? 1 : 1.1), 1, up, true);

      const o = { x: cx, y: tall ? 1440 : 980, size: tall ? 116 : 96, color: INK, family: "Fraunces", track: -0.02, lead: 1.08, gap: 0.1 };
      words(ctx, t, "She wrote one line.", { ...o, size: tall ? 98 : 84, at: 0.5, out: 2.5 });
      words(ctx, t, "It flew.", { ...o, at: 3.25, out: 4.85 });
      words(ctx, t, "It sailed.", { ...o, color: "#fff", at: 5.9, out: 7.6 });
      words(ctx, t, "It found him.", { ...o, y: tall ? 1230 : 150, color: "#fff", at: 8.7, out: 10.4 });
      const e = tall ? { ...o, y: 1240 } : { ...o, align: "left", x: 170, y: 520 };
      words(ctx, t, "Farnote", { ...e, size: tall ? 230 : 220, at: 11.7 });
      words(ctx, t, tall ? "Real letters, from your phone." : "Real letters,\nfrom your phone.", { ...e, y: tall ? 1340 : 618, size: tall ? 66 : 70, at: 12.2, lead: 1.15, gap: 0.08 });
      overlay(ctx, paper, 0.5);
      signoff(ctx, env, t, 13.4, INK);
    };
  },
  music: (m) => {
    // Piano and wind. Every fold is a run of paper sounds. 22 beats.
    for (let i = 0; i < 13; i++) m.brush(0.4 + i * 0.19, 0.5 + rand(i) * 0.3);
    const crease = (b) => { for (let i = 0; i < 6; i++) { m.paper(b + i * 0.16, 1.1, 0.12); m.pluck(b + i * 0.16, 72 + [0, 4, 7, 12, 16, 19][i], 0.7); } };
    m.pad(0, [48, 55, 60, 64], 4, 0.6, 900);
    m.roll(0, [60, 67, 72, 76], "keys", 0.8, 0.14);
    m.keys(2, 79, 0.7, 2);
    crease(3.6);
    m.whoosh(5, 1, 0.9);
    m.pad(4.6, [41, 53, 57, 60, 67], 3, 0.9, 1800);
    m.every(4.8, 7.4, 0.5, (b, i) => m.keys(b, [77, 81, 84, 88, 84, 81][i], 0.9));
    m.bass(4.8, 41, 2.4, 0.9);
    m.boom(7.2, 0.9);
    crease(7.65);
    m.every(7.3, 11.4, 0.25, (b, i) => m.click(b + rand(i) * 0.1, 0.2 + rand(i * 3) * 0.2));
    m.pad(7.6, [45, 52, 57, 60], 4, 0.9, 900);
    m.every(8.6, 11.4, 0.5, (b, i) => m.keys(b, [69, 72, 76, 72, 74, 71][i % 6], 0.8));
    m.every(8.6, 11.4, 1, (b, i) => m.bass(b, [45, 45, 43][i], 0.9, 0.9));
    crease(11.4);
    m.whoosh(12.4, 0.9, 0.8);
    m.pad(12, [41, 53, 57, 60, 64], 3.6, 0.9, 1600);
    m.every(12.5, 15.3, 0.5, (b, i) => m.keys(b, [77, 76, 72, 76, 79, 81][i % 6], 0.9));
    m.every(12.5, 15.3, 1, (b, i) => { m.bass(b, [41, 41, 43][i], 0.9); m.snap(b + 0.5, 0.4); });
    crease(15.35);
    m.roll(16.6, [48, 55, 60, 64, 67, 72, 76, 79], "keys", 1, 0.09);
    m.pad(16.6, [48, 55, 60, 64, 67], 5.2, 1, 1500);
    m.bass(16.6, 36, 4, 0.9);
    m.roll(17.8, [76, 79, 84, 88], "bell", 0.8, 0.16);
    m.roll(20, [72, 76, 84], "bell", 0.6, 0.2);
  },
};
