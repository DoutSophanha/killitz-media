// Tiny City: the software is a small toy city, and every feature is a building. Sample: Blockwell, a made-up system for shops.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, picture, slab, stage } from "../../kit/stage3d.js";

const BACK = "#ffd9c0", INK = "#2a1a3e", BLUE = "#2f55ff", CORAL = "#ff5f45", MINT = "#62cfa8", YELLOW = "#ffc12e", CREAM = "#fff6ea", LILAC = "#a594ff";
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.62, ...o });
const SCENES = [[0.15, "Open your shop."], [1.95, "Fill the shelves."], [3.65, "Get paid."], [5.3, "Send it out."]];

export default {
  seconds: 12,
  bpm: 118,
  poster: 7.6,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const s = stage(env, { fov: 13, fill: "#f2c4ab", panels: [[0, 8, 2, 9, 7, "#fff3e4", 3.4], [-8, 3, 4, 4, 7, "#ffffff", 2.4], [8, 2, 2, 3, 6, "#ffd3c0", 2]], light: { from: [5, 11, 4.5], strength: 2.7, color: "#fff0dc", reach: 13, size: 1.1 }, exposure: 1.02 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.ShadowMaterial({ color: "#8a3b2a", opacity: 0.26 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    s.scene.add(floor);

    // A wall of windows, drawn once for every color.
    const wall = (color, glass, rows, cols) => mat("#ffffff", { map: picture(256, 256, (c) => { c.fillStyle = color; c.fillRect(0, 0, 256, 256); for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { c.fillStyle = glass; c.beginPath(); c.roundRect((x + 0.24) * (256 / cols), (y + 0.24) * (256 / rows), (256 / cols) * 0.52, (256 / rows) * 0.52, 8); c.fill(); } }) });
    const part = (g, w, h, d, r, m, x, y, z) => { const p = slab(w, h, d, r, m); p.position.set(x, y, z); g.add(p); return p; };
    const place = (x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); s.scene.add(g); return g; };
    const sign = (text, color, back, w = 512, h = 150) => new THREE.MeshStandardMaterial({ roughness: 0.6, map: picture(w, h, (c) => { c.fillStyle = back; c.fillRect(0, 0, w, h); c.fillStyle = color; c.font = "800 100px Geist"; c.textAlign = "center"; c.fillText(text, w / 2, h / 2 + 35); }) });
    const flat = (g, w, h, m, x, y, z) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); p.position.set(x, y, z); g.add(p); return p; };

    // Roads: light strips that are only a bit higher than the floor.
    const roads = [[0, 1.75, 46, 0.95], [0, -3.05, 46, 0.95]].map(([x, z, w, d]) => { const r = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat("#ffe9d8", { roughness: 1 })); r.rotation.x = -Math.PI / 2; r.position.set(x, 0.006, z); r.receiveShadow = true; s.scene.add(r); return r; });
    const cross = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 46), mat("#ffe9d8", { roughness: 1 })); cross.rotation.x = -Math.PI / 2; cross.position.set(4.25, 0.005, 0); cross.receiveShadow = true; s.scene.add(cross);

    // 1. The shop.
    const shop = place(0, 0);
    part(shop, 2.3, 1.5, 1.7, 0.08, mat(CREAM), 0, 0.75, 0);
    part(shop, 2.42, 0.16, 1.82, 0.06, mat(BLUE), 0, 1.55, 0);
    part(shop, 1.5, 0.44, 0.12, 0.05, mat(BLUE), 0, 1.86, 0.5); flat(shop, 1.3, 0.38, sign("SHOP", "#ffffff", BLUE), 0, 1.86, 0.565);
    part(shop, 1.05, 0.72, 0.06, 0.03, mat("#bfe3ff", { roughness: 0.15 }), -0.42, 0.66, 0.85);
    part(shop, 0.5, 0.96, 0.06, 0.03, mat(CORAL), 0.7, 0.48, 0.85);
    for (let i = 0; i < 8; i++) { const a = part(shop, 0.29, 0.05, 0.62, 0.02, mat(i % 2 ? "#ffffff" : CORAL), -1.015 + i * 0.29, 1.2, 1.1); a.rotation.x = 0.42; }
    // 2. The store house, with a door that is full of boxes.
    const store = place(-3.1, 0.05);
    part(store, 2.1, 1.25, 1.9, 0.07, mat(YELLOW), 0, 0.62, 0);
    for (let i = 0; i < 4; i++) { const r = part(store, 0.52, 0.34, 1.9, 0.05, mat("#ffdf85"), -0.78 + i * 0.52, 1.33, 0); r.rotation.z = 0.22; }
    part(store, 1.3, 0.92, 0.04, 0.02, mat("#5a3a1a"), 0, 0.47, 0.94);
    const boxes = [[-0.35, 0.2, 1.35], [0.12, 0.2, 1.38], [-0.1, 0.56, 1.36], [0.6, 0.2, 1.3], [0.56, 0.56, 1.3], [-0.85, 0.2, 1.32], [0.3, 0.92, 1.34]].map(([x, y, z], i) => { const b = part(store, 0.38, 0.36, 0.38, 0.04, mat(i % 3 ? "#d99a5b" : "#e8b27a"), x, y, z); part(b, 0.08, 0.37, 0.39, 0.01, mat("#fff0d0"), 0, 0, 0); b.userData.y = y; return b; });
    // 3. The place for money: a tower like a card reader, and a coin.
    const bank = place(2.35, -0.15);
    part(bank, 1.35, 2.3, 1.1, 0.16, mat(MINT), 0, 1.15, 0);
    part(bank, 1.0, 0.62, 0.05, 0.05, mat("#123b34"), 0, 1.75, 0.55);
    for (let i = 0; i < 9; i++) part(bank, 0.24, 0.17, 0.07, 0.04, mat(i === 8 ? CORAL : "#ffffff"), -0.33 + (i % 3) * 0.33, 1.15 - Math.floor(i / 3) * 0.27, 0.56);
    const okay = flat(bank, 0.9, 0.5, new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, map: picture(360, 200, (c) => { c.strokeStyle = "#8dffd0"; c.lineWidth = 26; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(120, 105); c.lineTo(165, 148); c.lineTo(245, 58); c.stroke(); }) }), 0, 1.75, 0.585);
    const coin = new THREE.Group(), disc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 48), mat("#ffb81c", { metalness: 0.35, roughness: 0.3 })), ring = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 12, 48), mat("#fff0b8", { metalness: 0.3, roughness: 0.3 }));
    disc.rotation.x = Math.PI / 2; ring.position.z = 0.05; disc.castShadow = true; coin.add(disc, ring); s.scene.add(coin);
    // 4. Vans on the road.
    const van = (color) => { const g = place(0, 1.78); part(g, 0.95, 0.52, 0.48, 0.07, mat(color), -0.14, 0.46, 0); part(g, 0.4, 0.38, 0.46, 0.09, mat(CREAM), 0.5, 0.38, 0); part(g, 0.05, 0.17, 0.36, 0.02, mat("#35507a", { roughness: 0.2 }), 0.69, 0.45, 0); for (const x of [-0.4, 0.42]) for (const z of [-0.23, 0.23]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 24), mat(INK)); w.rotation.x = Math.PI / 2; w.position.set(x, 0.14, z); w.castShadow = true; g.add(w); } return g; };
    const vans = [BLUE, CORAL, "#ffffff", MINT].map(van);
    // 5. All the houses that come later, and trees.
    const walls = [[CREAM, "#9ecbff"], [CORAL, "#ffe1b8"], [BLUE, "#cfe0ff"], [LILAC, "#fff3c9"], [YELLOW, "#fff8e0"], [MINT, "#eafff6"]].map(([a, b]) => wall(a, b, 4, 3)), tops = [CORAL, BLUE, CREAM, YELLOW, BLUE, CREAM].map((c) => mat(c));
    const town = [];
    for (let gx = -6; gx <= 6; gx++) for (let gz = -4; gz <= 2; gz++) {
      const x = gx * 1.72 + (gx > 2 ? 0.25 : 0), z = gz < 0 ? gz * 1.62 - 0.25 : gz * 1.66 + 1.6, i = (gx + 7) * 11 + gz + 5;
      if (Math.abs(x - 4.25) < 1.05 || Math.abs(z + 3.05) < 0.95 || Math.abs(z - 1.75) < 0.95 || (Math.abs(x) < 4.4 && z > -1.6 && z < 1.7)) continue;
      const g = place(x, z), n = Math.floor(rand(i) * 6), h = gz > 0 ? 0.55 + rand(i + 3) * 0.55 : 0.8 + rand(i + 3) ** 2 * 2.5, w = 1.0 + rand(i + 6) * 0.25;
      if (rand(i + 8) > 0.84) for (let j = 0; j < 3; j++) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.3 + rand(i + j) * 0.14, 24, 18), mat("#4fbf8b")); t.position.set((j - 1) * 0.42, 0.5, (rand(j + i) - 0.5) * 0.6); t.castShadow = true; g.add(t); part(g, 0.09, 0.36, 0.09, 0.02, mat("#9a6540"), (j - 1) * 0.42, 0.16, t.position.z); }
      else { part(g, w, h, w, 0.06, walls[n], 0, h / 2, 0); part(g, w + 0.08, 0.1, w + 0.08, 0.04, tops[n], 0, h + 0.03, 0); if (h > 1.6) part(g, 0.34, 0.24, 0.34, 0.04, mat(CREAM), 0.15, h + 0.2, 0.1); }
      g.userData.far = Math.hypot(x, z);
      town.push(g);
    }
    const pop = (g, t, at) => { const k = spring(t, at, 8.5, 0.38); g.visible = k > 0.01; g.scale.set(mix(0.7, 1, Math.min(1.1, k)), Math.max(0.01, k), mix(0.7, 1, Math.min(1.1, k))); };
    const views = [[0, 0.95, 0, 21, -0.5], [-2.9, 0.65, 0.2, 18, -0.3], [2.3, 1.15, 0, 19, -0.72], [0.2, 0.5, 1.2, 27, -0.5], [0, 0.4, -0.6, 62, -0.62]];

    return (ctx, t, sub) => {
      ctx.fillStyle = BACK;
      ctx.fillRect(0, 0, W, H);
      pop(shop, t, -0.2); pop(store, t, 1.95); pop(bank, t, 3.65);
      boxes.forEach((b, i) => { const k = span(t, 2.25 + i * 0.15, 2.55 + i * 0.15); b.visible = k > 0; b.position.y = b.userData.y + (1 - k) ** 2 * 2.6; });
      const c = span(t, 4.15, 4.75);
      coin.visible = t > 4.1 && c < 1;
      coin.position.set(2.35, mix(4.6, 2.35, c ** 2), 0.1); coin.rotation.y = t * 9;
      bank.scale.y *= 1 - 0.07 * Math.sin(span(t, 4.73, 5.0) * Math.PI);
      okay.visible = t > 4.78;
      vans.forEach((v, i) => { const lane = i % 2; v.visible = t > 5.2; v.position.x = lane ? 7.5 - (t - 5.3 - i * 0.3) * 3.6 : -5.5 + (t - 5.3 - i * 0.55) * 3.8; v.position.z = 1.75 + (lane ? -0.23 : 0.25); v.rotation.y = lane ? Math.PI : 0; v.position.y = Math.abs(Math.sin(t * 15 + i)) * 0.018; });
      town.forEach((g) => pop(g, t, 6.55 + g.userData.far * 0.085));

      // The camera: one look at each building, then the whole city.
      let v = views[0];
      [[1.95, 1], [3.65, 2], [5.3, 3], [6.9, 4]].forEach(([a, i]) => { const k = move(t, a - 0.3, a + (i === 4 ? 0.75 : 0.35), ease.inOut); v = v.map((n, j) => mix(n, views[i][j], k)); });
      const far = move(t, 6.6, 7.65, ease.inOut), last = move(t, 8.2, 8.9, ease.inOut), dist = v[3] * (tall ? 1.42 : 1) * (1 - t * 0.006) * mix(1, 1.04, last);
      const a = v[4] + t * 0.045, up = mix(0.5, 0.62, far);
      const shift = (tall ? mix(-0.62, -0.5, far) : mix(-0.3, -1.0, far)) - last * (tall ? -4.6 : -4.6) * 1;
      s.look([v[0] + Math.sin(-a) * Math.cos(up) * dist, v[1] + shift + Math.sin(up) * dist, v[2] + Math.cos(a) * Math.cos(up) * dist], [v[0], v[1] + shift, v[2]]);
      s.paint(ctx, sub);

      const o = { x: cx, color: INK, accent: CORAL, size: tall ? 104 : 88, weight: 680 };
      SCENES.forEach(([from, text], i) => words(ctx, t, text, { ...o, y: tall ? 1400 : 985, at: from + 0.05, out: i < 3 ? SCENES[i + 1][0] - 0.28 : 6.6 }));
      if (t > 8) {
        // A soft sky, so the name is easy to read.
        const g = ctx.createLinearGradient(0, tall ? 760 : 380, 0, tall ? 1150 : 640); g.addColorStop(0, BACK); g.addColorStop(1, "rgba(255,217,192,0)");
        ctx.globalAlpha = last; ctx.fillStyle = BACK; ctx.fillRect(0, 0, W, tall ? 761 : 381); ctx.fillStyle = g; ctx.fillRect(0, tall ? 760 : 380, W, 400); ctx.globalAlpha = 1;
        words(ctx, t, "Blockwell", { ...o, y: tall ? 560 : 270, size: tall ? 204 : 250, weight: 760, track: -0.055, color: BLUE, at: 8.45 });
        words(ctx, t, tall ? "Your whole business,\nin one small city." : "Your whole business, in one small city.", { ...o, y: tall ? 690 : 380, size: tall ? 78 : 64, weight: 560, at: 9.05, lead: 1.15 });
        const k = move(t, 9.9, 10.5); ctx.globalAlpha = k; const f = ctx.createLinearGradient(0, H - (tall ? 620 : 210), 0, H - (tall ? 380 : 80)); f.addColorStop(0, "rgba(255,217,192,0)"); f.addColorStop(1, BACK); ctx.fillStyle = f; ctx.fillRect(0, H - (tall ? 620 : 210), W, 700); ctx.globalAlpha = 1;
        signoff(ctx, env, t, 10.1, INK);
      }
    };
  },
  music: (m) => {
    // Toy music: wood, bells and a bouncing bass. One more sound for every building.
    const s = (x) => (x * 118) / 60, tune = [67, 72, 76, 74, 72, 76, 79, 76];
    [0.05, 1.95, 3.65].forEach((x, i) => { m.boom(s(x), 0.5); m.pop(s(x), 1, 67 + i * 5); m.roll(s(x), [60, 64, 67, 72].map((n) => n + i * 2), "wood", 0.9, 0.06); });
    m.every(0, 16, 1, (b, i) => { m.kick(b, 0.7); m.bass(b, [36, 43, 41, 43][i % 4], 0.5, 0.9); m.snap(b + 0.5, i > 3 ? 0.7 : 0.3); });
    m.every(0, 16, 0.5, (b, i) => m.wood(b, tune[i % 8], i % 2 ? 0.5 : 0.8));
    for (let i = 0; i < 7; i++) m.pop(s(2.53 + i * 0.15), 0.8, 62 + i * 2);
    m.bell(s(4.75), 88, 1.1, 1.2); m.bell(s(4.85), 93, 0.9, 1.4);
    m.every(s(5.3), 16, 0.5, (b) => m.hat(b + 0.25, 0.8));
    m.whoosh(s(5.6), 0.8); m.rise(s(5.6), s(7), 0.8);
    for (let i = 0; i < 16; i++) m.pop(s(6.7 + i * 0.07), 0.6, 60 + ((i * 7) % 24));
    m.pad(s(6.9), [60, 64, 67, 72], 3, 1, 1700);
    m.whoosh(s(8.3), 0.8); m.boom(s(8.45), 0.9);
    m.pad(s(8.45), [48, 60, 64, 67, 74], 6.5, 1.1, 2000);
    m.roll(s(8.5), [60, 64, 67, 72, 76, 79, 84], "bell", 1, 0.1);
    m.every(18, 23, 1, (b, i) => { m.kick(b, 0.5); m.snap(b + 0.5, 0.5); m.wood(b, tune[i], 0.8); m.wood(b + 0.5, tune[i + 2], 0.5); });
    m.bass(s(8.45), 36, 3, 1); m.bass(21, 36, 2, 0.8);
  },
};
