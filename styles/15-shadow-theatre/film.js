// Shadow Theatre: black cut puppets behind a lit cloth. Sample: Riverlong, a made-up river boat line.
import { clamp, ease, mix, move, rand, signoff, span, words } from "../../kit/util.js";

const DARK = "#240b07";

/** A canvas to cut puppets from: draw in black, then punch holes, then put it on the screen. */
const sheet = (w, h) => {
  const c = Object.assign(document.createElement("canvas"), { width: w, height: h });
  return [c, c.getContext("2d")];
};
const blob = (x, px, py, rx, ry, turn = 0) => {
  x.beginPath();
  x.ellipse(px, py, rx, ry, turn, 0, 7);
  x.fill();
};
const line = (x, points, width) => {
  x.lineWidth = width;
  x.lineCap = x.lineJoin = "round";
  x.beginPath();
  points.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"](a, b));
  x.stroke();
};
/** Everything drawn in `f` becomes a hole that lets the light through. */
const punch = (x, f) => {
  x.save();
  x.globalCompositeOperation = "destination-out";
  f();
  x.restore();
};
/** A ring of small drops, the pattern on every puppet. */
const flower = (x, px, py, r, n = 8) => {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283;
    blob(x, px + Math.cos(a) * r, py + Math.sin(a) * r, r * 0.42, r * 0.17, a);
  }
  blob(x, px, py, r * 0.26, r * 0.26);
};

const makeBoat = () => {
  const [c, x] = sheet(900, 520);
  x.translate(450, 400);
  // The hull, with a high curved front and back.
  x.beginPath();
  x.moveTo(-420, -96);
  x.bezierCurveTo(-330, 20, -250, 70, -120, 74);
  x.lineTo(150, 74);
  x.bezierCurveTo(290, 70, 360, 0, 432, -150);
  x.bezierCurveTo(360, -70, 290, -26, 190, -20);
  x.lineTo(-190, -20);
  x.bezierCurveTo(-290, -26, -350, -52, -420, -96);
  x.fill();
  // The roof: four posts and a bent mat.
  for (const px of [-150, -50, 50, 140]) x.fillRect(px - 5, -190, 10, 180);
  x.beginPath();
  x.moveTo(-196, -176);
  x.quadraticCurveTo(-5, -286, 186, -176);
  x.lineTo(168, -160);
  x.quadraticCurveTo(-5, -250, -178, -160);
  x.fill();
  // The lantern at the front.
  line(x, [[300, -50], [318, -190], [352, -206]], 8);
  x.fillRect(338, -206, 30, 46);
  punch(x, () => {
    x.fillRect(344, -198, 18, 30);
    for (let i = 0; i < 11; i++) blob(x, -210 + i * 42, 26, 13, 5, i % 2 ? 0.6 : -0.6);
    for (let i = 0; i < 12; i++) blob(x, -190 + i * 35, 52, 4.5, 4.5);
    flower(x, 300, -14, 20, 7);
    flower(x, -290, -4, 17, 7);
    for (let i = 0; i < 9; i++) blob(x, -142 + i * 34, -196 - Math.sin(((i + 0.5) / 9) * 3.14) * 34, 8, 3, 0);
  });
  return c;
};
/** A seated person in profile, looking right. The child is smaller and has a tail of hair. */
const makePerson = (old) => {
  const [c, x] = sheet(260, 300);
  x.translate(120, 260);
  x.beginPath();
  x.moveTo(-50, 20);
  x.bezierCurveTo(-62, -60, -40, -118, -6, -122);
  x.bezierCurveTo(32, -118, 34, -70, 30, -34);
  x.lineTo(74, -26);
  x.quadraticCurveTo(88, -10, 74, 20);
  x.fill();
  blob(x, 4, -156, 33, 36);
  // Nose and chin.
  x.beginPath();
  x.moveTo(30, -172);
  x.lineTo(47, -150);
  x.lineTo(33, -146);
  x.lineTo(32, -128);
  x.lineTo(6, -124);
  x.fill();
  if (old) {
    blob(x, -30, -176, 20, 18);
    blob(x, -4, -176, 34, 22, -0.2);
  } else {
    blob(x, -6, -172, 36, 26, -0.25);
    line(x, [[-30, -172], [-56, -148], [-52, -112]], 15);
  }
  line(x, old ? [[10, -98], [34, -62], [60, -44]] : [[10, -100], [52, -92], [96, -112]], 15);
  punch(x, () => {
    blob(x, 20, -160, 5, 2.6, 0.1);
    for (let i = 0; i < 4; i++) blob(x, -24 + i * 15, -18, 5, 9, 0.3);
    for (let i = 0; i < 5; i++) blob(x, -38 + i * 9, -82 + i * 6, 3.2, 3.2);
    flower(x, -14, -52, old ? 17 : 13, 6);
    line(x, [[-34, -182], [-12, -192], [10, -188]], 3);
  });
  return c;
};
const makeElephant = () => {
  const [c, x] = sheet(820, 680);
  x.translate(400, 620);
  blob(x, 60, -260, 220, 150);
  for (const [px, w] of [[-70, 74], [30, 62], [150, 62], [226, 72]]) { x.beginPath(); x.roundRect(px - w / 2, -220, w, 224, 16); x.fill(); }
  blob(x, -150, -340, 108, 100);
  blob(x, -128, -412, 62, 46);
  line(x, [[270, -300], [300, -220], [292, -150]], 11);
  x.beginPath();
  x.moveTo(-70, -410);
  x.bezierCurveTo(30, -420, 60, -300, -10, -226);
  x.bezierCurveTo(-70, -230, -104, -300, -70, -410);
  x.fill();
  // The tusk.
  x.beginPath();
  x.moveTo(-216, -270);
  x.quadraticCurveTo(-270, -236, -306, -276);
  x.quadraticCurveTo(-262, -262, -226, -302);
  x.fill();
  punch(x, () => {
    blob(x, -184, -358, 11, 5, 0.2);
    flower(x, 90, -290, 52, 10);
    flower(x, 90, -290, 28, 8);
    for (let i = 0; i < 13; i++) { const a = 3.5 + (i / 12) * 2.5; blob(x, 70 + Math.cos(a) * 190, -250 + Math.sin(a) * 122, 11, 4.5, a + 1.57); }
    for (const px of [-70, 30, 150, 226]) for (let i = 0; i < 3; i++) blob(x, px - 16 + i * 16, -30, 4, 9);
    for (let i = 0; i < 6; i++) blob(x, -22 - i * 5, -384 + i * 24, 5, 8, 0.4);
    for (let i = 0; i < 5; i++) blob(x, -160 + i * 17, -430 + Math.abs(i - 2) * 5, 4, 7);
    line(x, [[-52, -396], [20, -380], [14, -270], [-22, -244]], 4);
  });
  return c;
};
const makeFish = () => {
  const [c, x] = sheet(900, 380);
  x.translate(450, 190);
  x.beginPath();
  x.moveTo(330, 10);
  x.bezierCurveTo(220, -130, -60, -130, -250, -14);
  x.lineTo(-410, -120);
  x.quadraticCurveTo(-350, 0, -410, 120);
  x.lineTo(-250, 22);
  x.bezierCurveTo(-60, 140, 220, 130, 330, 10);
  x.fill();
  x.beginPath();
  x.moveTo(-60, -92);
  x.quadraticCurveTo(20, -190, 130, -150);
  x.lineTo(160, -86);
  x.fill();
  punch(x, () => {
    blob(x, 252, -22, 13, 13);
    line(x, [[190, -84], [166, 0], [190, 84]], 6);
    for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++) {
      const px = 126 - i * 40 + (r % 2) * 20, py = (r - 2) * 32;
      if (Math.abs(py) < 92 - Math.abs(px + 30) * 0.29) blob(x, px, py, 12, 6, 1.1);
    }
    for (let i = 0; i < 4; i++) line(x, [[-290 - i * 22, -20 - i * 16], [-300 - i * 22, 20 + i * 16]], 5);
    for (let i = 0; i < 4; i++) line(x, [[0 + i * 34, -112 - i * 4], [26 + i * 30, -146 + i * 2]], 5);
  });
  return c;
};
const makePalm = (n) => {
  const [c, x] = sheet(560, 900);
  x.translate(280, 880);
  const lean = (rand(n) - 0.5) * 120, h = 560;
  x.beginPath();
  x.moveTo(-17, 20);
  x.quadraticCurveTo(-10 + lean * 0.2, -h / 2, lean - 9, -h);
  x.lineTo(lean + 9, -h);
  x.quadraticCurveTo(16 + lean * 0.2, -h / 2, 17, 20);
  x.fill();
  for (let i = 0; i < 9; i++) {
    const a = -3.5 + (i / 8) * 3.86, l = 190 + rand(n + i) * 40, ex = lean + Math.cos(a) * l, ey = -h + Math.sin(a) * l * 0.72 + 50;
    x.beginPath();
    x.moveTo(lean, -h);
    x.quadraticCurveTo(lean + Math.cos(a) * l * 0.55, -h + Math.sin(a) * l * 0.95 - 24, ex, ey);
    x.quadraticCurveTo(lean + Math.cos(a) * l * 0.5, -h + Math.sin(a) * l * 0.5 + 14, lean, -h);
    x.fill();
  }
  punch(x, () => { for (let i = 0; i < 11; i++) { const k = i / 11; x.fillRect(lean * k * k - 8, -40 - i * 46, 16, 5); } });
  return c;
};
const makeHouse = () => {
  const [c, x] = sheet(520, 620);
  x.translate(260, 600);
  for (const px of [-130, -46, 46, 130]) x.fillRect(px - 7, -200, 14, 220);
  x.fillRect(-170, -214, 340, 20);
  x.fillRect(-140, -350, 280, 142);
  x.beginPath();
  x.moveTo(-216, -334);
  x.quadraticCurveTo(-90, -380, -34, -500);
  x.lineTo(0, -560);
  x.lineTo(34, -500);
  x.quadraticCurveTo(90, -380, 216, -334);
  x.fill();
  line(x, [[170, -206], [226, 10]], 9);
  line(x, [[140, -206], [196, 10]], 9);
  for (let i = 0; i < 6; i++) line(x, [[147 + i * 9, -178 + i * 34], [177 + i * 9, -178 + i * 34]], 7);
  punch(x, () => {
    for (const px of [-92, 30]) { x.beginPath(); x.roundRect(px, -318, 58, 84, [29, 29, 2, 2]); x.fill(); }
    flower(x, 0, -424, 26, 8);
    for (let i = 0; i < 10; i++) blob(x, -144 + i * 32, -350, 9, 3.5);
  });
  return c;
};

export default {
  seconds: 12,
  bpm: 76,
  poster: 6.6,
  grain: 0.014,
  rate: 3.6,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const boat = makeBoat(), gran = makePerson(true), girl = makePerson(false), elephant = makeElephant(), fish = makeFish(), palms = [1, 2, 3].map(makePalm), house = makeHouse();
    const [stage, s] = sheet(W, H), water = tall ? 1270 : 790, size = tall ? 0.8 : 0.9;
    const moonAt = tall ? [cx, 660] : [cx, 392], moonR = tall ? 395 : 352;
    // The threads of the cloth.
    const [cloth, w] = sheet(W, H);
    for (let y = 0; y < H; y += 3) { w.fillStyle = `rgba(70,20,0,${0.03 + rand(y) * 0.06})`; w.fillRect(0, y, W, 1); }
    for (let x = 0; x < W; x += 3) { w.fillStyle = `rgba(70,20,0,${0.03 + rand(x + 0.5) * 0.06})`; w.fillRect(x, 0, 1, H); }

    /** Puts a puppet on the stage. (x, y) is where its origin lands, and `stick` shows the rod that holds it. */
    const put = (c, ox, oy, x, y, k = 1, turn = 0, flip = 1, stick = 0) => {
      if (x < -900 || x > W + 900) return;
      s.save();
      s.translate(x, y);
      s.rotate(turn);
      if (stick) { s.globalAlpha = 0.3; s.fillRect(stick - 3, 0, 6, 1200); s.globalAlpha = 1; }
      s.scale(k * flip, k);
      s.drawImage(c, -ox, -oy);
      s.restore();
    };
    const ridge = (base, high, n, shift, alpha) => {
      s.save();
      s.globalAlpha = alpha;
      s.beginPath();
      s.moveTo(-10, H);
      for (let x = -10; x <= W + 20; x += 10) {
        const p = x + shift;
        s.lineTo(x, base - high * (0.5 + 0.34 * Math.sin(p * 0.0042 + n) + 0.16 * Math.sin(p * 0.0105 + n * 3)));
      }
      s.lineTo(W + 20, H);
      s.fill();
      s.restore();
    };
    /** A strip of waves, cut like a comb of curls. */
    const waves = (y, shift, step, alpha) => {
      s.save();
      s.globalAlpha = alpha;
      s.beginPath();
      s.moveTo(-step * 2, H);
      for (let x = -step * 2 + (((shift % step) + step) % step); x < W + step * 2; x += step) {
        s.lineTo(x, y + step * 0.3);
        s.bezierCurveTo(x + step * 0.3, y + step * 0.26, x + step * 0.42, y - step * 0.2, x + step * 0.86, y - step * 0.1);
        s.quadraticCurveTo(x + step * 0.58, y + step * 0.02, x + step, y + step * 0.3);
      }
      s.lineTo(W + step * 2, H);
      s.fill();
      s.globalCompositeOperation = "destination-out";
      s.globalAlpha = 1;
      for (let x = -step * 2 + (((shift % step) + step) % step); x < W + step * 2; x += step) { blob(s, x + step * 0.5, y + step * 0.32, step * 0.17, step * 0.045, -0.3); blob(s, x + step * 1.02, y + step * 0.56, step * 0.13, step * 0.035, 0.2); }
      s.restore();
    };

    return (ctx, t) => {
      // A flame behind the cloth. It never burns completely still.
      const flame = 1 + Math.sin(t * 7.1) * 0.014 + Math.sin(t * 17.3 + 1) * 0.01, start = move(t, 0, 0.9, ease.soft);
      const moon = ease.soft(span(t, 4.9, 7.4)), rest = move(t, 7.5, 8.5, ease.inOut);
      const fx = cx, fy = mix(tall ? 900 : 560, moonAt[1], moon), glow = ctx.createRadialGradient(fx, fy, 0, fx, fy, Math.hypot(W, H) * 0.56 * flame * mix(0.35, 1, start));
      ["#ffe7ab", "#ffc766", "#f2933a", "#b54a1b", "#5c1a0c", "#260a07"].forEach((c, i) => glow.addColorStop([0, 0.2, 0.45, 0.7, 0.9, 1][i], c));
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // The moon is a brighter circle in the cloth.
      if (moon > 0) {
        const my = mix(water + 380, moonAt[1], moon), m = ctx.createRadialGradient(cx, my, moonR * 0.3, cx, my, moonR * 1.5);
        m.addColorStop(0, "rgba(255,250,222,1)");
        m.addColorStop(0.645, "rgba(255,244,200,1)");
        m.addColorStop(0.668, "rgba(255,226,150,.42)");
        m.addColorStop(1, "rgba(255,214,120,0)");
        ctx.fillStyle = m;
        ctx.fillRect(0, 0, W, H);
      }

      s.reset();
      s.fillStyle = s.strokeStyle = "#1a0705";
      const trip = ease.soft(span(t, 0, 9)) * 9, drift = trip * 150;
      ridge(water - 30, tall ? 330 : 250, 1.3, drift * 0.25 + 300, 0.28 * (1 - rest * 0.4));
      ridge(water - 6, tall ? 210 : 160, 4.1, drift * 0.5, 0.5);
      // Things on the far bank pass by.
      const bank = water + 14, slow = drift * 1.25;
      put(house, 260, 600, W * 0.9 - 140 - slow, bank, 0.62);
      put(palms[0], 280, 880, W * 0.99 + (tall ? 330 : -20) - slow, bank, 0.66);
      put(palms[1], 280, 880, W * 0.3 - slow, bank, 0.6);
      put(palms[2], 280, 880, W * 0.48 - slow, bank, 0.48);

      // The elephant lifts its trunk to say hello.
      const ex = mix(W + 600, tall ? W - 170 : W - 380, move(t, 4.6, 6.5, ease.soft)), hello = move(t, 6.1, 6.9, ease.inOut), ek = tall ? 0.54 : 0.68;
      if (t > 4.4) {
        put(elephant, 400, 620, ex, bank + 30, ek, Math.sin(t * 2) * 0.008);
        s.save();
        s.translate(ex, bank + 30);
        s.scale(ek, ek);
        s.fillStyle = "#000";
        // The trunk is a curve of circles that get smaller. Four points move from "down" to "up".
        const sway = Math.sin(t * 3) * 10;
        const p = [[-206, -318, -206, -318], [-300, -250, -350, -262], [-236, -120, -352 + sway, -440], [-284, -34, -246 + sway, -500]].map(([a, b, c, d]) => [mix(a, c, hello), mix(b, d, hello)]);
        const at = (k, j) => p[0][j] * (1 - k) ** 3 + 3 * p[1][j] * k * (1 - k) ** 2 + 3 * p[2][j] * k * k * (1 - k) + p[3][j] * k ** 3;
        for (let i = 0; i <= 70; i++) blob(s, at(i / 70, 0), at(i / 70, 1), 46 - (i / 70) * 31, 46 - (i / 70) * 31);
        s.restore();
      }

      waves(water + 26, -drift * 0.9 + Math.sin(t) * 10, tall ? 150 : 170, 0.62);
      // The boat rocks, and the girl points at what she sees.
      const bx = mix(-620, tall ? cx - 30 : cx - 40, ease.soft(span(t, 0.2, 3.4))) - (tall ? 90 : 300) * move(t, 4.6, 7, ease.inOut), by = water + 24 + Math.sin(t * 1.9) * 9, rock = Math.sin(t * 1.9 + 0.7) * 0.022;
      const ride = (px, py) => [bx + (px * Math.cos(rock) - py * Math.sin(rock)) * size, by + (px * Math.sin(rock) + py * Math.cos(rock)) * size];
      put(boat, 450, 400, bx, by, size, rock, 1, -80 * size);
      const see = move(t, 3.3, 3.9, ease.inOut);
      put(gran, 120, 260, ...ride(-96, -22), 0.72 * size, rock + Math.sin(t * 1.3) * 0.02);
      put(girl, 120, 260, ...ride(mix(64, 196, see), mix(-22, -30, see)), 0.6 * size, rock - 0.1 * see + Math.sin(t * 2.3) * 0.03);
      waves(water + 84, -drift * 1.5, tall ? 190 : 220, 0.84);
      // A very large fish swims under the boat.
      const swim = span(t, 2.7, 5.9);
      if (swim > 0 && swim < 1) {
        const fx = mix(-500, W + 560, swim), fy = water + (tall ? 300 : 190) - Math.sin(swim * 3.14) * (tall ? 110 : 60) + Math.sin(t * 4) * 8;
        // Lamp light comes through the water around it, so the dark fish is easy to see.
        s.save();
        s.globalCompositeOperation = "destination-out";
        s.translate(fx, fy + 48);
        s.scale(1, 0.29);
        const glow = s.createRadialGradient(0, 0, 120, 0, 0, 620);
        glow.addColorStop(0, "rgba(0,0,0,.95)");
        glow.addColorStop(0.55, "rgba(0,0,0,.7)");
        glow.addColorStop(1, "rgba(0,0,0,0)");
        s.fillStyle = glow;
        s.fillRect(-620, -620, 1240, 1240);
        s.restore();
        put(fish, 450, 190, fx, fy, tall ? 0.95 : 0.8, -0.2 * Math.cos(swim * 3.14) + Math.sin(t * 5) * 0.02);
      }
      waves(water + (tall ? 350 : 210), -drift * 2.1, tall ? 250 : 280, 1);
      if (tall) waves(water + 480, -drift * 2.6, 300, 1);

      // Birds leave when the moon comes up.
      for (let i = 0; i < 7; i++) {
        const k = span(t, 5.3 + i * 0.1, 9.6 + i * 0.1);
        if (k <= 0 || k >= 1) continue;
        const px = mix(W * 0.16, W * 0.86, k) + (i % 3) * 52, py = (tall ? 480 : 190) - k * (tall ? 190 : 120) + Math.abs(i - 3) * 34, flap = Math.sin(t * 9 + i) * 15;
        line(s, [[px - 30, py - flap], [px - 8, py], [px + 8, py], [px + 30, py - flap]], 6);
      }

      // Puppets a little away from the cloth have a soft edge.
      ctx.save();
      ctx.globalAlpha = 0.4;
      ctx.filter = "blur(7px)";
      ctx.drawImage(stage, 5 + Math.sin(t * 7) * 1.2, 4);
      ctx.filter = "blur(0.8px)";
      ctx.globalAlpha = 0.95;
      ctx.drawImage(stage, 0, 0);
      ctx.restore();

      const o = { x: cx, y: tall ? 420 : 200, size: tall ? 88 : 86, color: DARK, family: "Fraunces", track: -0.02, lead: 1.14 };
      words(ctx, t, tall ? "Grandmother said\nthe river was long." : "Grandmother said the river was long.", { ...o, at: 0.7, out: 3.3 });
      words(ctx, t, "She never said", { ...o, at: 3.65, out: 5.15 });
      words(ctx, t, "it was this\nbeautiful.", { ...o, y: moonAt[1] - (tall ? 10 : 20), size: tall ? 108 : 104, at: 5.95, out: 7.75 });
      words(ctx, t, "Riverlong", { ...o, y: moonAt[1] + (tall ? 22 : 18), size: tall ? 150 : 138, at: 8.2, track: -0.035 });
      words(ctx, t, "Take the slow way.", { ...o, y: moonAt[1] + (tall ? 116 : 104), size: tall ? 62 : 56, at: 8.7 });

      ctx.drawImage(cloth, 0, 0);
      // The edge of the cloth falls into the dark.
      const edge = ctx.createRadialGradient(cx, H / 2, Math.min(W, H) * 0.45, cx, H / 2, Math.hypot(W, H) * 0.54);
      edge.addColorStop(0, "rgba(20,4,2,0)");
      edge.addColorStop(1, "rgba(20,4,2,.75)");
      ctx.fillStyle = edge;
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = `rgba(14,4,2,${1 - clamp(start * 1.4)})`;
      ctx.fillRect(0, 0, W, H);
      signoff(ctx, env, t, 9.7, "#ffe7b5");
    };
  },
  music: (m) => {
    // Wood, small gongs and a low drum. Five notes only.
    const five = [62, 64, 67, 69, 72, 74, 76, 79];
    m.pad(0, [38, 50, 57], 4, 0.6, 600);
    m.every(0.5, 10.4, 0.5, (b, i) => m.wood(b, five[[0, 2, 4, 3, 5, 4, 2, 3, 0, 3, 4, 6, 5, 4, 3, 2][i % 16]], i % 2 ? 0.5 : 0.85));
    m.every(1, 9.5, 2, (b) => m.bell(b, 50, 0.9, 2.2));
    m.every(0, 9.5, 1, (b, i) => m.bass(b, [38, 38, 43, 38][i % 4], 0.5, i % 2 ? 0.5 : 0.9));
    m.every(1.5, 9.5, 1, (b) => m.brush(b, 0.5));
    m.every(0, 12, 1.6, (b) => m.whoosh(b + 0.8, 0.18, 0.9));
    m.drop(4, 0.5, 72);
    m.drop(4.4, 0.4, 67);
    m.pad(4, [43, 50, 55, 62], 3, 0.6, 800);
    m.pad(7, [38, 50, 57, 62, 66], 3.4, 0.9, 1300);
    m.bell(7.5, 62, 1, 3);
    m.every(7.5, 9.5, 0.25, (b, i) => m.pluck(b, five[i % 8] + 12, 0.35, 0.4));
    m.boom(10.4, 0.5);
    m.bell(10.4, 50, 1.2, 3.5);
    m.pad(10.4, [38, 45, 54, 57, 62], 5, 0.9, 1100);
    m.roll(10.5, [62, 66, 69, 74, 78, 81], "wood", 0.9, 0.16);
    m.bass(10.4, 38, 4);
    m.roll(12.4, [74, 78, 81, 86], "bell", 0.7, 0.2);
  },
};
