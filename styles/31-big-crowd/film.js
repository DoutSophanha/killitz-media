// Big Crowd: hundreds of tiny 3D people who make one picture together. Sample: Chipinn, a made-up place to fund small ideas.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, stage } from "../../kit/stage3d.js";
import { ball, person, soft } from "../../kit/people.js";

const INK = "#22203c", N = 560;
const SHIRTS = ["#ff6b57", "#3f6df0", "#21a98e", "#ffb52e", "#8a63e8", "#ff8fb0", "#f4f1ea", "#27335e"], SKIN = ["#f0c29f", "#d9a07a", "#b87a55", "#8d5a3f", "#5e3b2b"], HAIR = ["#201514", "#3a2219", "#6e4326", "#b98345", "#15131a", "#8b8b92"];

/** Is this point part of a light bulb? 1 is glass, 2 is the metal foot. x goes right, y goes up, the bulb is about 9 high. */
const bulb = (x, y) => {
  const r = Math.hypot(x, y - 1.1);
  const neck = Math.abs(x) < mix(1.2, 2.3, clamp((y + 2.6) / 1.75) ** 1.25) && y > -2.6 && y < -0.6;
  if (r < 3.05 || neck) return 1;
  if (Math.abs(x) < (y < -3.7 ? 0.85 : 1.15) && y < -2.85 && y > -4.3) return 2;
  return 0;
};

export default {
  seconds: 15,
  bpm: 112,
  poster: 10.2,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const s = stage(env, { fov: 18, fill: "#b9bdd0", panels: [[0, 9, 2, 10, 8, "#ffffff", 2.3], [-8, 3, 4, 5, 8, "#fff0e0", 1.4], [8, 3, 2, 3, 7, "#e4e6ff", 1.4]], light: { from: [-6, 11, 4], strength: 2.5, color: "#fff4e4", reach: 9.5, size: 1.0 }, exposure: 0.98 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.ShadowMaterial({ color: "#3a2f66", opacity: 0.26 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    s.scene.add(floor);

    // Places inside the bulb, in a loose grid, from the middle to the outside.
    const spots = [];
    for (let j = 0; j < 60; j++) for (let i = 0; i < 44; i++) {
      const step = 0.305, x = (i - 21.5 + (j % 2) * 0.5) * step, y = (j - 29.5) * step * 0.9, kind = bulb(x, y);
      if (kind) spots.push({ x: x + (rand(i * 9 + j) - 0.5) * 0.07, z: -(y + (rand(i * 7 + j * 3) - 0.5) * 0.07), kind });
    }
    spots.sort((a, b) => Math.hypot(a.x, a.z + 1) - Math.hypot(b.x, b.z + 1));
    const M = Math.min(spots.length, N + 300);

    // One small person is six shapes. Each shape is drawn once for everybody.
    const mat = () => soft("#fff", { roughness: 0.7 }), one = new THREE.Object3D(), root = new THREE.Object3D();
    const many = (geometry, count = M) => { const m = new THREE.InstancedMesh(geometry, mat(), count); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; s.scene.add(m); return m; };
    const body = new THREE.CapsuleGeometry(0.085, 0.13, 6, 14), leg = new THREE.CapsuleGeometry(0.037, 0.13, 4, 8), head = new THREE.SphereGeometry(0.092, 18, 14), hair = new THREE.SphereGeometry(0.1, 18, 12, 0, 6.3, 0, 1.75), arm = new THREE.CapsuleGeometry(0.027, 0.14, 4, 8);
    hair.rotateX(-0.42);
    body.scale(1, 1, 0.8);
    const bodies = many(body), heads = many(head), hairs = many(hair), legs = [many(leg), many(leg)], arms = [many(arm), many(arm)];
    const card = new THREE.ConeGeometry(0.158, 0.085, 8, 1, true), brollies = many(card);
    brollies.material.side = THREE.DoubleSide;
    brollies.material.emissive = new THREE.Color("#ffb400");
    brollies.material.emissiveIntensity = 0;
    const color = new THREE.Color();
    const people = spots.slice(0, M).map((p, i) => {
      const a = rand(i * 3.3) * 6.283, far = 9.5 + rand(i * 1.9) * 5;
      bodies.setColorAt(i, color.set(SHIRTS[Math.floor(rand(i * 5.1) * SHIRTS.length)]));
      for (const m of arms) m.setColorAt(i, color);
      heads.setColorAt(i, color.set(SKIN[Math.floor(rand(i * 2.7) * SKIN.length)]));
      hairs.setColorAt(i, color.set(HAIR[Math.floor(rand(i * 4.3) * HAIR.length)]));
      for (const m of legs) m.setColorAt(i, color.set(["#2c3558", "#4a4250", "#7b6a58", "#1f2438"][Math.floor(rand(i * 6.1) * 4)]));
      brollies.setColorAt(i, color.set(p.kind === 2 ? "#5b6488" : ["#ffb70f", "#ffc933", "#ffa800", "#ffd65c"][Math.floor(rand(i * 9.7) * 4)]));
      // The first ones come early and alone. Then more and more come at once.
      const at = i < 1 ? 3.3 : i < 9 ? 4.2 + i * 0.1 : 4.9 + (Math.sqrt(i / M)) * 2.5 + rand(i) * 0.25;
      return { ...p, sx: Math.cos(a) * far, sz: Math.sin(a) * far, at, time: 1.5 + rand(i * 8.1) * 0.5, phase: rand(i) * 6, size: 0.92 + rand(i * 3) * 0.22 };
    });

    // She is the only one with a face. Her idea is a small lamp in her hands.
    const her = person({ skin: "#b87a55", hair: "#2b1a17", top: "#ff6b57", pants: "#27335e", shoes: "#fff", style: { line: 0.36, long: 0.1, puff: 1.14, part: -0.5 }, tail: false, bun: true, collar: "#fff1dd" });
    s.scene.add(her.group);
    const lamp = new THREE.Group(), glass = new THREE.MeshPhysicalMaterial({ color: "#ffe9a0", emissive: "#ffc21a", emissiveIntensity: 1, roughness: 0.25 }), b1 = ball(0.19, glass), b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.14, 24), soft("#7f88a8", { roughness: 0.35 }));
    b1.scale.set(1, 1.08, 1); b2.position.y = -0.22; b2.castShadow = true;
    lamp.add(b1, b2);
    her.group.add(lamp);

    return (ctx, t, sub) => {
      const glow = ease.soft(span(t, 9.0, 10.2)), g = ctx.createRadialGradient(cx, H * 0.45, 0, cx, H * 0.45, H * 0.9);
      const tone = (a, b) => color.set(a).lerp(new THREE.Color(b), glow).getStyle();
      g.addColorStop(0, tone("#f3f0ff", "#fff3c4"));
      g.addColorStop(1, tone("#d5d3f2", "#ffd25e"));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      let arrived = 0;
      people.forEach((p, i) => {
        const k = span(t, p.at - p.time, p.at), go = ease.soft(k), x = mix(p.sx, p.x, go), z = mix(p.sz, p.z, go), moving = k > 0 && k < 0.93 ? 1 - Math.max(0, k - 0.75) * 5 : 0;
        // The middle stays free for her until the picture is complete.
        const beat = t > 9.1 ? Math.max(0, Math.sin(((t - 9.1) / 60) * 112 * Math.PI + Math.hypot(p.x, p.z) * 0.55)) * 0.075 * span(t, 9.3, 9.9) * (1 - span(t, 12, 13.5) * 0.55) : 0;
        const run = t * 15 + p.phase, face = moving > 0.1 ? Math.atan2(p.x - p.sx, p.z - p.sz) : p.turn ?? 0;
        if (k >= 1) arrived++;
        const size = k <= 0 ? 0.0001 : p.size * clamp(k * 9);
        root.position.set(x, beat + Math.abs(Math.sin(run)) * 0.03 * moving, z);
        root.rotation.set(moving * 0.16, face * clamp(moving * 3), 0);
        root.scale.setScalar(size);
        root.updateMatrix();
        const put = (m, px, py, pz, rx = 0, rz = 0, sc = 1) => { one.position.set(px, py, pz); one.rotation.set(rx, 0, rz); one.scale.setScalar(sc); one.updateMatrix(); m.setMatrixAt(i, one.matrix.premultiply(root.matrix)); };
        const sw = Math.sin(run) * 0.75 * moving, open = spring(t, 8.15 + Math.hypot(p.x, p.z + 1) * 0.16 + (p.kind === 2 ? 0.1 : 0), 9, 0.35), up = clamp(open * 1.4);
        put(bodies, 0, 0.32, 0);
        put(heads, 0, 0.53, 0.008);
        put(hairs, 0, 0.541, 0);
        put(legs[0], -0.045, 0.1, sw * 0.07, -sw);
        put(legs[1], 0.045, 0.1, -sw * 0.07, sw);
        put(arms[0], -0.108, 0.33, -sw * 0.06, sw, -0.16);
        put(arms[1], 0.108, mix(0.33, 0.47, up), sw * 0.06, -sw - up * 2.9, 0.16);
        put(brollies, 0.03, 0.74, 0.02, 0.05, 0, Math.max(0.0001, open));
      });
      for (const m of [bodies, heads, hairs, ...legs, ...arms, brollies]) m.instanceMatrix.needsUpdate = true;
      brollies.material.emissiveIntensity = glow * 0.22;

      // Her story: alone, then surprised, then very small in a very big light.
      const idea = spring(t, 0.15, 7, 0.4), look = ease.inOut(span(t, 2.2, 2.6)), happy = t > 3.3 ? 2 : t > 2.5 ? 1 : t > 1.1 ? 0 : 1;
      const small = mix(1, 0.42, ease.inOut(span(t, 3.5, 5.6)));
      her.group.scale.setScalar(small * 0.62);
      her.group.position.set(0, Math.max(0, Math.sin((t - 4.6) * 9)) * 0.1 * span(t, 4.6, 4.8) * (1 - span(t, 7.4, 7.8)), mix(0.15, 0.9, 0));
      her.group.visible = t < 8.8;
      her.pose({ mood: happy, brow: t > 2.5 ? 1 : t > 1.1 ? -0.7 : 0.6, turn: t < 2.2 ? (t > 1.1 ? Math.sin((t - 1.1) * 4.5) * 0.55 : 0) : look * 0.35 * (1 - span(t, 3.2, 3.6)), nod: t < 1.1 ? 0.22 : t < 2.2 ? 0.05 : 0, breathe: Math.sin(t * 2), blink: [0.8, 1.7, 2.45, 3.6, 5].some((b) => Math.abs(t - b) < 0.07) ? 1 : 0, hands: [[-0.16, 1.3 + Math.max(0, t - 4.4 > 0 ? 0.6 * ease.out(span(t, 4.4, 4.8)) : 0), 0.44], [0.16, 1.3 + 0.6 * ease.out(span(t, 4.4, 4.8)), 0.44]] });
      lamp.position.set(0, 1.58 + 0.6 * ease.out(span(t, 4.4, 4.8)), 0.48);
      lamp.scale.setScalar(Math.max(0.01, idea));
      glass.emissiveIntensity = 0.55 + 0.35 * Math.sin(t * 5) + arrived * 0.002;

      // From her face to a bird's view.
      const out1 = ease.inOut(span(t, 2.5, 4.4)), out2 = ease.inOut(span(t, 4.3, 7.9)), last = ease.inOut(span(t, 10.6, 11.9));
      const d = mix(mix(tall ? 11.5 : 7.4, tall ? 19 : 13.5, out1), tall ? 49 : 36.5, out2) * mix(1, tall ? 1.16 : 1, last), high = mix(mix(0.13, 0.5, out1), 1.13, out2) + 0.0 * last;
      const a = mix(mix(-0.3, 0.1, ease.inOut(span(t, 0, 4))), 0, out2);
      const ty = mix(mix(0.66, 0.35, out1), 0, out2), tz = mix(0, tall ? 0.6 : 0, out2), tx = last * (tall ? 0 : -3.1);
      const down = tall ? last * 0.55 : 0;
      s.look([tx + Math.sin(a) * Math.cos(high) * d, ty + Math.sin(high) * d, tz - down + Math.cos(a) * Math.cos(high) * d], [tx, ty, tz - down]);
      s.paint(ctx, sub);

      const o = { x: cx, y: tall ? 1440 : 990, size: tall ? 104 : 90, color: INK, weight: 740, track: -0.045, lead: 1.08 };
      words(ctx, t, tall ? "One person\nhad an idea." : "One person had an idea.", { ...o, at: 0.2, out: 2.15 });
      words(ctx, t, "Then one more liked it.", { ...o, size: tall ? 88 : 90, at: 2.5, out: 4.3 });
      // A little light behind the words, so the crowd never makes them hard to read.
      const calm = span(t, 4.8, 5.2) * (1 - span(t, 7.9, 8.2));
      if (calm) { const q = tall ? ctx.createLinearGradient(0, 180, 0, 640) : ctx.createLinearGradient(260, 0, 900, 0); q.addColorStop(0, `rgba(226,223,250,${0.95 * calm})`); q.addColorStop(1, "rgba(226,223,250,0)"); ctx.fillStyle = q; ctx.fillRect(0, 0, W, H); }
      const side = tall ? { ...o, y: 290 } : { ...o, align: "left", x: 110, y: 200 };
      words(ctx, t, tall ? "And then nobody\ncould count them." : "And then\nnobody could\ncount them.", { ...side, size: tall ? 100 : 78, at: 5.0, out: 7.9 });
      const e = tall ? { ...o, y: 360 } : { ...o, align: "left", x: 110, y: 500 };
      words(ctx, t, "Chipinn", { ...e, size: tall ? 230 : 210, at: 11.3, weight: 800, track: -0.06 });
      words(ctx, t, tall ? "Small money. Bright ideas." : "Small money.\nBright ideas.", { ...e, y: tall ? 455 : 592, size: tall ? 70 : 68, at: 11.9, weight: 600, track: -0.03, lead: 1.14 });
      signoff(ctx, env, t, 13.3, INK);
    };
  },
  music: (m) => {
    // One finger snap, then two, then a whole street. 28 beats.
    m.pop(0.3, 1.1, 72);
    m.every(0, 4.5, 2, (b, i) => m.pluck(b, [60, 64, 67][i], 0.7));
    m.every(1, 8, 2, (b) => m.snap(b, 0.7));
    m.every(4.3, 8, 1, (b, i) => m.pluck(b, [67, 72, 76, 79][i], 0.9));
    m.click(4.3, 1);
    for (let i = 0; i < 9; i++) m.pop(5.8 + i * 0.26, 0.6, 62 + i * 2);
    m.every(8, 15, 0.5, (b, i) => { m.hat(b + 0.25, 0.3 + i * 0.05); if (i % 2 === 0) m.kick(b, 0.5 + i * 0.03); else m.snap(b, 0.6 + i * 0.03); });
    m.every(8, 15, 1, (b, i) => m.bass(b, [48, 48, 53, 53, 55, 55, 57][i], 0.7, 0.8));
    m.every(8, 15, 0.25, (b, i) => m.click(b + rand(i) * 0.12, 0.12 + i * 0.011));
    m.every(8, 15, 0.5, (b, i) => m.pluck(b, [72, 76, 79, 76, 77, 81, 84, 81, 79, 83, 86, 83, 84, 88][i], 0.8));
    m.rise(11, 15.2, 0.9);
    m.boom(15.2, 1);
    for (let i = 0; i < 18; i++) m.pop(15.2 + i * 0.07, 0.4, 66 + (i % 9) * 2);
    m.pad(15.2, [48, 55, 60, 64, 67], 6, 1, 1900);
    m.pad(21.2, [48, 55, 60, 64, 71], 6, 1, 1700);
    m.every(16, 26, 1, (b, i) => { if (i % 2) m.clap(b, 0.8); m.kick(b, 0.85); m.hat(b + 0.5, 0.7); });
    m.every(16, 26, 1, (b, i) => m.bass(b, [48, 48, 53, 53, 55, 55, 48, 48, 53, 55][i], 0.7));
    m.every(16, 26, 0.5, (b, i) => m.pluck(b, [84, 79, 76, 79, 81, 77, 72, 77, 83, 79, 74, 79, 84, 79, 76, 72, 77, 81, 79, 83][i], i % 2 ? 0.55 : 0.85));
    m.roll(21, [72, 76, 79, 84, 88], "bell", 0.9, 0.1);
    m.roll(26, [60, 67, 72, 76, 84], "keys", 1, 0.06);
  },
};
