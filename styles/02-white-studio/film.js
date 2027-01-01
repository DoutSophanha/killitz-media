// White Studio: one object, a lot of empty space, and soft daylight. Sample: Olo, a made-up speaker.
import { clamp, ease, mix, move, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, picture, stage } from "../../kit/stage3d.js";

const WHITE = "#f4f3f0", INK = "#171614", ORANGE = "#ff6a1f", DOTS = 44;

/** A round thing with soft edges, made by turning a line around the middle. */
const turned = (r, h, edge, material, { taper = 0 } = {}) => {
  const p = [new THREE.Vector2(0, 0)], low = r - taper;
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI * 0.5; p.push(new THREE.Vector2(low - edge + Math.sin(a) * edge, edge - Math.cos(a) * edge)); }
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * Math.PI * 0.5; p.push(new THREE.Vector2(r - edge + Math.cos(a) * edge, h - edge + Math.sin(a) * edge)); }
  p.push(new THREE.Vector2(0, h));
  const m = new THREE.Mesh(new THREE.LatheGeometry(p, 128), material);
  m.castShadow = m.receiveShadow = true;
  return m;
};

export default {
  seconds: 12,
  bpm: 120,
  poster: 5.6,
  grain: 0.007,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const s = stage(env, { fov: 24, fill: "#e6e4df", panels: [[0, 8, 1, 10, 7, "#ffffff", 3.4], [-8, 3, 3, 4, 8, "#ffffff", 3], [8, 2, -1, 1.2, 8, "#ffffff", 4], [0, 1, 9, 8, 2, "#ffffff", 0.8]], light: { from: [-4.5, 9, 4], strength: 2.1, reach: 6, size: 1.5 }, exposure: 0.93 });
    // The floor only shows shadows. So the product stands in pure, endless white.
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.3, color: "#4a4033" }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    s.scene.add(floor);

    // Woven cloth, as tiny bumps.
    const cloth = picture(64, 64, (c) => {
      c.fillStyle = "#555";
      c.fillRect(0, 0, 64, 64);
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const g = c.createRadialGradient(x * 16 + 8, y * 16 + 8, 1, x * 16 + 8, y * 16 + 8, 9), flip = (x + y) % 2;
        g.addColorStop(0, flip ? "#fff" : "#ccc");
        g.addColorStop(1, "#333");
        c.fillStyle = g;
        c.fillRect(x * 16, y * 16 + (flip ? 1 : 3), 16, flip ? 14 : 10);
      }
    }, false);
    cloth.wrapS = cloth.wrapT = THREE.RepeatWrapping;
    cloth.repeat.set(58, 11);
    const fabric = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.95, bumpMap: cloth, bumpScale: 2.2, envMapIntensity: 0.75 });
    const shell = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.46, clearcoat: 0.25, clearcoatRoughness: 0.5, envMapIntensity: 0.85 });

    const speaker = (cloth, top, mark) => {
      const all = new THREE.Group(), knob = new THREE.Group();
      const foot = turned(0.86, 0.09, 0.03, shell("#2b2926")), body = turned(1, 1.12, 0.2, fabric(cloth), { taper: 0.03 }), plate = turned(0.9, 0.06, 0.028, shell(top));
      body.position.y = 0.06;
      plate.position.y = 1.16;
      const cap = turned(0.5, 0.2, 0.05, shell(top)), line = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.17, 4, 12), new THREE.MeshStandardMaterial({ color: mark, roughness: 0.5 }));
      line.rotation.x = Math.PI / 2;
      line.position.set(0, 0.2, -0.33);
      knob.add(cap, line);
      knob.position.y = 1.22;
      const lights = Array.from({ length: DOTS }, (_, i) => {
        const a = -Math.PI * 0.75 + (i / (DOTS - 1)) * Math.PI * 1.5;
        const d = new THREE.Mesh(new THREE.SphereGeometry(0.0185, 16, 10), new THREE.MeshBasicMaterial());
        d.position.set(Math.sin(a) * 0.68, 1.224, -Math.cos(a) * 0.68);
        d.scale.y = 0.35;
        all.add(d);
        return d;
      });
      all.add(foot, body, plate, knob);
      all.userData = { knob, lights, body };
      s.scene.add(all);
      return all;
    };
    const main = speaker("#dcd8d0", "#f2f0ec", ORANGE), left = speaker("#d9562a", "#ec6a36", "#fff"), right = speaker("#33312e", "#3d3b38", ORANGE);
    const on = new THREE.Color(ORANGE).multiplyScalar(1.05), off = new THREE.Color("#c9c4bb"), tint = new THREE.Color();
    const waves = Array.from({ length: 5 }, () => {
      const m = new THREE.Mesh(new THREE.RingGeometry(0.985, 1, 160), new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, depthWrite: false }));
      m.rotation.x = -Math.PI / 2;
      m.position.y = 0.004;
      s.scene.add(m);
      return m;
    });

    return (ctx, t, sub) => {
      ctx.fillStyle = WHITE;
      ctx.fillRect(0, 0, W, H);
      const glow = ctx.createLinearGradient(0, 0, 0, H);
      glow.addColorStop(0, "#dedbd4");
      glow.addColorStop(0.55, "#f1efeb");
      glow.addColorStop(1, "#f8f7f4");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // How loud it is: the knob turns in steps, a little past each one and back.
      const loud = [3.5, 4, 4.5, 5].reduce((v, at) => v + 0.24 * spring(t, at, 16, 0.3), 0.04);
      const beat = t > 6 && t < 11 ? Math.exp(-((t * 2) % 1) * 5) : 0;
      for (const g of [main, left, right]) {
        g.userData.knob.rotation.y = -(-Math.PI * 0.75 + loud * Math.PI * 1.5);
        g.userData.lights.forEach((d, i) => d.material.color.copy(tint.copy(off).lerp(on, clamp(loud * DOTS - i + 0.5))));
        g.userData.body.scale.set(1 + beat * 0.014, 1 - beat * 0.006, 1 + beat * 0.014);
      }
      const three = move(t, 8.5, 9.3);
      left.visible = right.visible = three > 0;
      left.position.set(mix(-7, tall ? -1.18 : -2.55, three), 0, tall ? -2.1 : -0.3);
      right.position.set(mix(7, tall ? 1.18 : 2.55, three), 0, tall ? -2.1 : -0.3);

      waves.forEach((m, i) => {
        const at = 6 + i * 0.5, k = span(t, at, at + 1.5);
        m.visible = k > 0 && k < 1;
        m.scale.setScalar(1 + ease.soft(k) * (tall ? 1.9 : 2.5));
        m.material.opacity = (1 - k) ** 1.5 * 0.9;
      });

      // Far away, then very close, then low on the floor, then back.
      const dive = move(t, 2.35, 3.25, ease.inOut), low = move(t, 5.7, 6.35, ease.inOut), back = move(t, 8.35, 9.2, ease.inOut), f = tall ? 1.45 : 1;
      const shots = [
        [[0, 9 - t * 0.2, (tall ? 50 : 40) - t * 0.9], [0, tall ? 0.4 : 0.2, 0]],
        [[(tall ? -1.5 : -2.5) + (t - 3) * 0.28, 4.0 * (tall ? 1.95 : 1.12), 4.5 * (tall ? 1.95 : 1.12)], [tall ? 0 : -0.95, tall ? 0.28 : 0.66, 0.1]],
        [[1.6 - (t - 6) * 0.24, 0.95, 7.3 * (tall ? 1.62 : 1)], [0, tall ? 0.15 : 0.32, 0]],
        [[0, 2.3, tall ? 17.6 : 14.2], [0, tall ? -0.35 : -0.55, 0]],
      ];
      const go = (n) => [0, 1, 2].map((i) => mix(mix(mix(shots[0][n][i], shots[1][n][i], dive), shots[2][n][i], low), shots[3][n][i], back));
      s.look(go(0), go(1));
      s.paint(ctx, sub);

      const o = { x: cx, y: tall ? 1400 : 965, size: tall ? 116 : 96, color: INK, accent: ORANGE };
      words(ctx, t, "Small.", { ...o, y: tall ? 1180 : 790, size: tall ? 76 : 62, at: 0.35, out: 2.2 });
      words(ctx, t, "One *knob.*", { ...o, ...(tall ? {} : { x: 470, y: 590, size: 120 }), at: 3.35, out: 5.55 });
      words(ctx, t, "Big sound.", { ...o, at: 6.35, out: 8.2 });
      words(ctx, t, "Olo", { ...o, y: tall ? 1270 : 850, size: tall ? 250 : 230, at: 9, weight: 680, track: -0.055 });
      words(ctx, t, "The small speaker.", { ...o, y: tall ? 1375 : 935, size: tall ? 72 : 56, at: 9.6, weight: 500, color: "#5d5851" });
      signoff(ctx, env, t, 10.2, INK);
    };
  },
  music: (m) => {
    // Almost nothing, until the knob turns. Every step adds a layer.
    m.every(0, 5, 1, (b) => m.click(b, 0.35));
    m.keys(0.5, 64, 0.7, 2.4);
    m.keys(2.5, 71, 0.6, 2.4);
    m.whoosh(5.8, 0.6, 0.7);
    [7, 8, 9, 10].forEach((b, i) => { m.click(b, 1.3); m.pop(b, 0.5, 70 + i * 3); });
    m.every(7, 24, 1, (b) => m.kick(b, b < 12 ? 0.55 : b < 22 ? 0.95 : 0.0001));
    m.every(8, 22, 0.5, (b, i) => m.hat(b + 0.25, 0.7));
    m.every(9, 22, 1, (b, i) => m.bass(b + 0.5, [40, 40, 43, 45][Math.floor(i / 2) % 4], 0.35, b < 12 ? 0.6 : 1));
    m.every(10, 22, 2, (b) => m.clap(b + 1, 0.7));
    m.rise(10.4, 12, 0.8);
    m.boom(12, 0.9);
    m.every(12, 22, 0.5, (b, i) => m.keys(b, [64, 71, 74, 76, 79, 76, 74, 71][i % 8] + (i % 8 === 4 ? 0 : 0), i % 2 ? 0.45 : 0.8, 0.6));
    m.pad(12, [52, 59, 62, 67], 4, 0.8, 1300);
    m.pad(16, [48, 55, 59, 64], 2, 0.8, 1300);
    m.whoosh(17, 0.7);
    m.pad(18, [52, 59, 64, 68, 71], 6, 1, 1600);
    m.roll(18, [64, 68, 71, 76, 80], "keys", 1, 0.09);
    m.roll(22, [52, 64, 71, 76, 80], "keys", 1.1, 0.03);
    m.bass(22, 28, 2);
  },
};
