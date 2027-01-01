// Soft Clay: a small handmade world with soft light and fingerprints. Sample: Nook, made-up home insurance.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, picture, slab, stage } from "../../kit/stage3d.js";

const INK = "#3b2a4a";
const SKIES = [["#ffd9c4", "#ffb9a3"], ["#9fb0c9", "#7787a6"], ["#ffe3b8", "#ffc08f"]];

/** Pushes the surface in and out a little, so nothing looks made by a machine. */
const pinch = (mesh, n, amount = 0.022) => {
  const p = mesh.geometry.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const d = Math.sin(v.x * 3.1 + n) * Math.sin(v.y * 3.7 + n * 1.7) * Math.sin(v.z * 3.3 + n * 2.3) + 0.5 * Math.sin(v.x * 7.3 + n * 3) * Math.sin(v.y * 6.1 + n);
    p.setXYZ(i, v.x + d * amount, v.y + d * amount * 0.8, v.z + d * amount);
  }
  mesh.geometry.computeVertexNormals();
  return mesh;
};

export default {
  seconds: 12,
  bpm: 100,
  poster: 7.6,
  grain: 0.007,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const s = stage(env, { fov: 20, fill: "#b9a9b5", panels: [[0, 8, 2, 9, 7, "#fff6ea", 2.4], [-8, 3, 4, 5, 8, "#ffe9da", 1.7], [8, 2, 2, 3, 7, "#d9d4ff", 1.4]], light: { from: [-5, 10, 6.5], strength: 2.5, color: "#fff1df", reach: 7, size: 2 }, exposure: 0.98 });
    const prints = picture(512, 512, (c) => {
      c.fillStyle = "#808080";
      c.fillRect(0, 0, 512, 512);
      // Fingerprints and small dents.
      for (let i = 0; i < 46; i++) {
        const x = rand(i) * 512, y = rand(i + 0.3) * 512, r = 20 + rand(i + 0.6) * 24;
        c.save();
        c.translate(x, y);
        c.rotate(rand(i + 0.9) * 6);
        c.scale(1, 0.72);
        for (let k = 5; k < r; k += 4.2) { c.strokeStyle = `rgba(${k % 8.4 < 4.2 ? "60,60,60" : "200,200,200"},.3)`; c.lineWidth = 2; c.beginPath(); c.arc(0, 0, k, 0.3, 5.8); c.stroke(); }
        c.restore();
      }
      for (let i = 0; i < 900; i++) { c.fillStyle = rand(i + 0.1) > 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.09)"; c.beginPath(); c.arc(rand(i * 1.1) * 512, rand(i * 1.7) * 512, 2 + rand(i * 2.3) * 11, 0, 7); c.fill(); }
    }, false);
    prints.wrapS = prints.wrapT = THREE.RepeatWrapping;
    const clay = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.72, sheen: 0.5, sheenRoughness: 0.6, sheenColor: new THREE.Color("#ffffff"), bumpMap: prints, bumpScale: 2.4, envMapIntensity: 0.8 });
    const C = { cream: clay("#fff0dc"), coral: clay("#ff7c5c"), mint: clay("#8fd3a8"), green: clay("#57b585"), blue: clay("#5aa9f0"), gray: clay("#8f98ad"), yellow: clay("#ffc845"), violet: clay("#8b6cf0"), brown: clay("#a8694a"), white: clay("#ffffff") };
    const ball = (r, m, n = 1, amount) => { const b = pinch(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), m), n, amount ?? r * 0.045); b.castShadow = b.receiveShadow = true; return b; };
    const put = (parent, mesh, x, y, z) => { mesh.position.set(x, y, z); parent.add(mesh); return mesh; };

    const world = new THREE.Group();
    s.scene.add(world);
    const ground = pinch(new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.5, 0.62, 96, 6), C.mint), 4, 0.03);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(2.56, 0.2, 24, 96), C.mint);
    lip.rotation.x = Math.PI / 2;
    lip.scale.z = 1.15;
    lip.castShadow = lip.receiveShadow = ground.castShadow = ground.receiveShadow = true;
    put(world, ground, 0, -0.33, 0);
    put(world, lip, 0, -0.2, 0);

    const house = new THREE.Group();
    world.add(house);
    put(house, pinch(slab(1.9, 1.5, 1.6, 0.16, C.cream), 2), 0, 0.74, 0);
    const gable = new THREE.Shape();
    gable.moveTo(-1.16, 0).lineTo(1.16, 0).lineTo(0, 1.02).lineTo(-1.16, 0);
    const roofShape = new THREE.ExtrudeGeometry(gable, { depth: 1.62, bevelEnabled: true, bevelSize: 0.13, bevelThickness: 0.13, bevelSegments: 8, steps: 8 });
    roofShape.translate(0, 0, -0.81);
    const roof = new THREE.Mesh(roofShape, C.coral);
    roof.castShadow = roof.receiveShadow = true;
    put(house, roof, 0, 1.52, 0);
    put(house, pinch(slab(0.34, 0.8, 0.34, 0.08, C.brown), 7), 0.58, 2.32, -0.2);
    put(house, pinch(slab(0.5, 0.86, 0.16, 0.08, C.violet), 3, 0.01), -0.36, 0.46, 0.8);
    put(house, ball(0.05, C.yellow), -0.2, 0.46, 0.91);
    const frame = put(house, pinch(slab(0.62, 0.56, 0.12, 0.07, C.white), 5, 0.01), 0.46, 0.84, 0.8);
    const pane = put(house, slab(0.44, 0.38, 0.12, 0.05, new THREE.MeshPhysicalMaterial({ color: "#ffd772", emissive: "#ffb52e", emissiveIntensity: 0.5, roughness: 0.6 })), 0.46, 0.84, 0.84);
    put(house, slab(0.045, 0.4, 0.05, 0.02, C.white), 0.46, 0.84, 0.92);
    put(house, slab(0.46, 0.045, 0.05, 0.02, C.white), 0.46, 0.84, 0.92);
    // Four trees and a stone path.
    const things = [[-1.72, 0.55, 1], [1.72, 0.35, 0.8], [1.45, -1.1, 1.15], [-1.5, -1.0, 0.85]].map(([x, z, k], i) => {
      const tree = new THREE.Group();
      const trunk = put(tree, new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.5, 20), C.brown), 0, 0.24, 0);
      trunk.castShadow = true;
      put(tree, ball(0.42, i % 2 ? C.green : C.mint, i + 2), 0, 0.78, 0);
      put(tree, ball(0.27, i % 2 ? C.green : C.mint, i + 5), 0.12, 1.16, 0.03);
      tree.position.set(x, 0, z);
      tree.userData.k = k;
      world.add(tree);
      return tree;
    });
    const stones = [0, 1, 2].map((i) => { const b = put(world, ball(0.19, C.cream, i), -0.36 - i * 0.05 * i, 0.0, 1.22 + i * 0.44); b.scale.set(1.25, 0.28, 0.9); return b; });

    const cloud = new THREE.Group();
    [[0, 0, 0, 0.62], [-0.68, -0.1, 0.05, 0.44], [0.7, -0.08, 0, 0.48], [0.3, 0.3, 0, 0.46], [-0.32, 0.26, -0.02, 0.42], [1.14, -0.2, 0.05, 0.28], [-1.08, -0.2, 0.04, 0.27]].forEach(([x, y, z, r], i) => put(cloud, ball(r, C.gray, i + 1), x, y, z));
    world.add(cloud);
    const drops = Array.from({ length: 30 }, (_, i) => {
      const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.13, 6, 14), C.blue);
      d.castShadow = true;
      world.add(d);
      d.userData = { x: (rand(i) - 0.5) * 2.7, z: (rand(i + 0.5) - 0.5) * 2.1, at: rand(i + 0.2) };
      return d;
    });

    // The umbrella: eight soft panels in two colors, and a handle.
    const umbrella = new THREE.Group();
    for (let i = 0; i < 8; i++) {
      const g = new THREE.SphereGeometry(1.95, 20, 24, (i / 8) * Math.PI * 2, Math.PI / 4, 0, Math.PI * 0.36), p = g.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const a = Math.atan2(p.getZ(j), -p.getX(j)), part = (((a / (Math.PI / 4)) % 1) + 1) % 1, down = 1 - p.getY(j) / 1.95, puff = Math.sin(part * Math.PI);
        const r = 1 + puff * 0.05;
        p.setXYZ(j, p.getX(j) * r, p.getY(j) * 0.78 + puff * down * 0.2, p.getZ(j) * r);
      }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, (i % 2 ? C.white : C.violet).clone());
      m.material.side = THREE.DoubleSide;
      m.castShadow = m.receiveShadow = true;
      umbrella.add(m);
    }
    put(umbrella, ball(0.12, C.yellow), 0, 1.6, 0);
    world.add(umbrella);

    const sun = new THREE.Group();
    put(sun, ball(0.56, C.yellow, 3), 0, 0, 0);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, ray = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.2, 6, 14), C.yellow); ray.position.set(Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0); ray.rotation.z = a - Math.PI / 2; ray.castShadow = true; sun.add(ray); }
    world.add(sun);

    return (ctx, time, sub) => {
      // The clay moves 15 times a second, as if a hand moved it. The camera stays smooth.
      const t = Math.floor(time * 15 + 1e-6) / 15;
      const storm = move(time, 2.3, 3.2, ease.inOut), clear = move(time, 7.9, 8.8, ease.inOut);
      const tone = (i) => { const [a, b, c] = SKIES.map((x) => new THREE.Color(x[i])); return `#${a.lerp(b, storm).lerp(c, clear).getHexString()}`; };
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, tone(0));
      g.addColorStop(1, tone(1));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // Everything pops up with a squash: wide and low first, then tall, then right.
      const pop = (o, at, k = 1) => { const a = spring(t, at, 8, 0.42); o.visible = a > 0.01; o.scale.set(k * mix(a, 2 - a, 0.35 * clamp(a)), k * a, k * mix(a, 2 - a, 0.35 * clamp(a))); };
      const g0 = spring(t, -0.25, 7, 0.3);
      ground.scale.setScalar(Math.max(0.01, g0));
      lip.scale.set(Math.max(0.01, g0), Math.max(0.01, g0), 1.15 * Math.max(0.01, g0));
      pop(house, -0.02);
      things.forEach((o, i) => pop(o, 0.4 + i * 0.12, o.userData.k));
      stones.forEach((o, i) => { o.visible = t > 0.8 + i * 0.1; });
      const shiver = storm * (1 - move(t, 5.3, 5.5)) * (t > 2.9 ? 1 : 0);
      house.rotation.z = (Math.floor(t * 15) % 2 ? 1 : -1) * 0.013 * shiver;
      things.forEach((o, i) => { o.rotation.z = Math.sin(t * 2.2 + i) * 0.03 + shiver * Math.sin(t * 9 + i) * 0.08; });
      pane.material.emissiveIntensity = mix(0.35, 1.0, storm) * mix(1, 0.5, clear);

      const come = spring(t, 2.4, 5, 0.25), leave = move(t, 7.8, 8.9, ease.in);
      cloud.visible = come > 0.01 && leave < 1;
      cloud.position.set(mix(-5.5, 0, come) + leave * 6.5, (tall ? 4.35 : 4.3) + Math.sin(t * 2) * 0.06, 0.1);
      for (const d of drops) {
        const { x, z, at } = d.userData, k = (t * 1.25 + at) % 1, y = mix(4.0, 0.05, k);
        // Under the umbrella it stays dry: the drops stop on the roof of it.
        const dry = t > 5.45 && y < 3.3 - Math.hypot(x, z) * 0.35;
        d.visible = t > 3 + at * 0.5 && t < 7.7 && !dry;
        d.position.set(x, y, z);
      }
      const open = spring(t, 5.4, 9, 0.4), shut = move(t, 8.2, 8.8, ease.in);
      umbrella.visible = open > 0.01 && shut < 1;
      umbrella.scale.set(Math.max(0.01, open * (1 - shut)), Math.max(0.01, mix(1.5, 1, open) * open * (1 - shut)), Math.max(0.01, open * (1 - shut)));
      umbrella.position.set(0, 1.78 + shut * 2.5, 0);
      umbrella.rotation.y = t * 0.22;
      umbrella.rotation.z = Math.sin(t * 1.7) * 0.03;
      const shine = spring(t, 8.5, 6, 0.35);
      sun.visible = shine > 0.01;
      sun.position.set(tall ? 1.15 : 2.25, mix(1.2, tall ? 4.15 : 3.55, shine), -1.3);
      sun.rotation.z = Math.floor(t * 7.5) * 0.06;
      sun.scale.setScalar(Math.max(0.01, shine));

      const u = time, far = (tall ? 31 : 23) * mix(0.84, 1, move(u, 0, 2.6, ease.inOut)) * mix(1, tall ? 1.06 : 1.22, move(u, 8.3, 9.5, ease.inOut)), a = -0.5 + u * 0.075;
      s.look([Math.sin(a) * far, far * 0.36, Math.cos(a) * far], [0, mix(0.5, tall ? -0.55 : -0.02, move(u, 8.3, 9.5, ease.inOut)) + storm * (1 - clear) * (tall ? 0.1 : 0.74), 0]);
      s.paint(ctx, sub);

      const o = { x: cx, y: tall ? 1430 : 1000, size: tall ? 130 : 104, color: INK, weight: 720, track: -0.045 };
      words(ctx, time, "Home.", { ...o, at: 0.5, out: 2.2 });
      words(ctx, time, "Uh-oh.", { ...o, color: "#fff", at: 3, out: 5.2 });
      words(ctx, time, "Covered.", { ...o, color: "#fff", at: 5.5, out: 7.7 });
      words(ctx, time, "Nook", { ...o, y: tall ? 1300 : 862, size: tall ? 220 : 185, at: 8.6, weight: 780, track: -0.055 });
      words(ctx, time, "Home cover in plain words.", { ...o, y: tall ? 1385 : 930, size: tall ? 62 : 52, at: 9.2, weight: 550, lead: 1.1, track: -0.03 });
      signoff(ctx, env, time, 10.2, INK);
    };
  },
  music: (m) => {
    // A toy band: wooden notes, finger snaps, one thunder.
    const tune = [72, 76, 79, 76, 81, 79, 76, 74];
    [0, 0.7, 0.9, 1.1, 1.3].forEach((b, i) => m.pop(b, 1, 67 + i * 4));
    m.every(0, 4, 0.5, (b, i) => m.wood(b, tune[i % 8], i % 2 ? 0.6 : 1));
    m.every(0, 4, 1, (b, i) => (i % 2 ? m.snap(b, 0.7) : m.bass(b, [36, 43][i >> 1], 0.7)));
    m.boom(5, 1);
    m.pad(4, [44, 51, 56, 59], 5, 0.9, 800);
    m.every(5, 9, 0.25, (b, i) => m.click(b + rand(i) * 0.1, 0.25 + rand(i + 4) * 0.3));
    m.every(5, 9, 1, (b, i) => m.wood(b, [56, 59, 56, 54][i], 0.8));
    m.pop(9, 1.3, 84);
    m.whoosh(9, 0.7, 0.5);
    m.every(9, 20, 1, (b, i) => (i % 2 ? m.snap(b, 0.8) : m.kick(b, 0.7)));
    m.every(9, 20, 2, (b, i) => m.bass(b, [36, 41, 43, 36, 41, 36][i], 0.8));
    m.every(9, 18, 0.5, (b, i) => m.wood(b, [72, 76, 79, 84, 81, 79, 77, 76, 74, 77, 79, 83, 84, 83, 79, 76, 72, 79][i], i % 2 ? 0.55 : 1));
    m.every(9, 20, 0.5, (b) => m.brush(b, 0.5));
    m.every(9, 13, 0.5, (b, i) => m.click(b + 0.2, 0.3));
    m.pad(14.2, [48, 55, 60, 64, 67], 6, 0.9, 1500);
    m.roll(14.2, [72, 76, 79, 84, 88], "bell", 0.9, 0.12);
    m.roll(18, [60, 64, 67, 72, 76, 84], "wood", 1, 0.1);
    m.keys(18, 72, 0.9, 2);
  },
};
