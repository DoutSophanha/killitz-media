// The city folds over itself like a page, and the cars keep driving.
import { clay, corners, ease, lamp, many, mix, paintMany, rand, sky, span, story, THREE, tune, world } from "../../kit/story.js";

export default story({
  line: "Bend the rules.", bpm: 100, poster: 3.2,
  music: (m, s) => { tune(m, { mood: "epic", key: 41, scale: "minor" }); m.rise(s(0.6), s(2.8), 1); m.boom(s(3), 1); },
  scene: (env) => {
    const s = world(env, { back: 1.5, fov: 36, light: { from: [-6, 9, 7], strength: 2.4, reach: 16, color: "#ffe2bd" }, fill: "#6b7488" }), N = 9, M = 22, box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), n = N * M, colors = ["#d9c7ac", "#b9a58c", "#8f8a8c", "#c98d6a", "#6f7f94", "#e8dcc6"];
    const b = many(box, clay("#fff", { roughness: 0.75 }), n); paintMany(b, n, (i) => colors[Math.floor(rand(i * 3.1) * 6)]);
    const roofs = many(box, clay("#fff"), n); paintMany(roofs, n, (i) => (rand(i * 9) > 0.7 ? "#7da27a" : "#5b6274"));
    const glass = many(new THREE.BoxGeometry(1, 1, 1), lamp("#ffd894", 1.15), n * 4), road = many(new THREE.BoxGeometry(1, 1, 1), clay("#3c414d"), M), cars = many(new THREE.BoxGeometry(1, 1, 1), clay("#fff", { roughness: 0.3 }), 60); paintMany(cars, 60, (i) => ["#e8503a", "#f2c14e", "#f5f2ea", "#3f8fd0"][i % 4]);
    s.add(b, roofs, glass, road, cars);
    const lay = (o, x, y, z, bend) => { // z runs away from us. After the fold line the ground curls up and back over our heads.
      const start = -3, L = 7.2, d = start - z; if (d <= 0 || bend < 0.001) { o.position.set(x, y, z); return; }
      const full = Math.PI * 0.94 * bend, a = Math.min(1, d / L) * full, r = L / full, over = Math.max(0, d - L), py = r - Math.cos(a) * r, pz = start - Math.sin(a) * r;
      o.position.set(x, py + Math.sin(a) * over + Math.cos(a) * y, pz - Math.cos(a) * over + Math.sin(a) * y); o.rotation.x = a;
    };
    return (ctx, t, sub) => {
      const bend = ease.inOut(span(t, 0.5, 3.6)), at = (i) => [((i % N) - (N - 1) / 2) * 1.35 + (i % N > 3 ? 0.35 : -0.35), 4 - Math.floor(i / N) * 1.3], tall = (i) => 0.6 + rand(i * 1.7) ** 2 * 3.1;
      b.place((i, o) => { const [x, z] = at(i); lay(o, x, 0, z, bend); o.scale.set(0.9 + rand(i) * 0.2, tall(i), 0.9); });
      roofs.place((i, o) => { const [x, z] = at(i); lay(o, x, tall(i), z, bend); o.scale.set(0.7, 0.07, 0.7); });
      glass.place((i, o) => { const c = i % n, [x, z] = at(c), side = i >= n * 2 ? -1 : 1, h = tall(c) * (0.25 + 0.5 * rand(i * 3)); lay(o, x + side * (0.5 + rand(c) * 0.1) * 0.99, h, z + (rand(i * 7) - 0.5) * 0.5, bend); o.scale.set(0.03, 0.22, 0.14); });
      road.place((i, o) => { lay(o, 0, 0, 4 - i * 1.3, bend); o.scale.set(14, 0.06, 1.42); });
      cars.place((i, o) => { const lane = i % 2 ? 0.2 : -0.2, z = 4 - ((rand(i) * 27 + (i % 2 ? 1 : -1) * t * 2.2 + 54) % 27); lay(o, lane + 0, 0.1, z, bend); o.scale.set(0.17, 0.14, 0.34); });
      sky(ctx, env.W, env.H, "#9fb2cc", "#e9d6bd", "#f4c894");
      s.view([mix(2.4, 0.6, bend), mix(5.2, 4.6, bend), mix(12, 15.5, bend)], [0, mix(0.6, 3.6, bend), -5], { roll: bend * 0.05 });
      s.paint(ctx, sub); corners(ctx, env.W, env.H, 0.35);
    };
  },
});
