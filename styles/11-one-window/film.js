// One Window: a dark street, one lit window, and a small story inside it. Sample: Two Cups, a made-up charity.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";

const NIGHT = "#0c1230", CREAM = "#ffe9c4", AMBER = "#ffb454";
const WALLS = ["#1b2450", "#222a58", "#182046", "#272b5c", "#1d2853"];
/** One window is 250 x 290. They repeat every 360 x 420. The story is in window 0, 0. */
const CW = 360, CH = 420, WW = 250, WH = 290;

const oval = (ctx, x, y, rx, ry, fill, turn = 0) => {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, turn, 0, 7);
  ctx.fillStyle = fill;
  ctx.fill();
};
const block = (ctx, x, y, w, h, r, fill) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
};

/** A simple person. `look` is -1 (left) to 1 (right), `down` tilts the head, `smile` goes from 0 to 1. */
const person = (ctx, { x, y, look = 0, down = 0, smile = 0, skin, hair, top, bun, hand, blink }) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.moveTo(-35, 74);
  ctx.bezierCurveTo(-38, 26, -36, -8, -14, -15);
  ctx.lineTo(14, -15);
  ctx.bezierCurveTo(36, -8, 38, 26, 35, 74);
  ctx.fill();
  block(ctx, -7, -26, 14, 18, 6, skin);
  ctx.save();
  ctx.translate(look * 3 + look * down * 6, -46 + down * 6);
  ctx.rotate(look * (0.05 + down * 0.16));
  if (bun) oval(ctx, -look * 15, -25, 12, 11, hair);
  oval(ctx, -look * 3, -5, 25, 26, hair);
  oval(ctx, look * 3, 2, 20, 21, skin);
  // The hair falls over the forehead.
  ctx.beginPath();
  ctx.ellipse(-look * 2, -10, 24, 15, look * 0.22, Math.PI, 0);
  ctx.quadraticCurveTo(look * 8, -12, -24, -8);
  ctx.fillStyle = hair;
  ctx.fill();
  ctx.fillStyle = ctx.strokeStyle = "#2b1420";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  for (const side of [-7.5, 7.5]) {
    const ex = look * 7 + side;
    if (down > 0.5 || blink) {
      ctx.beginPath();
      ctx.arc(ex, 2, 3, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else oval(ctx, ex, 3, 2.3, 2.9, "#2b1420");
  }
  ctx.globalAlpha = 0.3 + smile * 0.3;
  for (const side of [-12, 12]) oval(ctx, look * 6 + side, 9, 4, 2.8, "#ff7f66");
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.moveTo(look * 7 - 4 - smile * 2, 12);
  ctx.quadraticCurveTo(look * 7, 12 + smile * 7 - (1 - smile) * 1.5, look * 7 + 4 + smile * 2, 12);
  ctx.stroke();
  ctx.restore();
  if (hand) {
    ctx.strokeStyle = top;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(look * 20, 10);
    ctx.quadraticCurveTo(look * 30, 46, hand[0] - look * 6, hand[1]);
    ctx.stroke();
    oval(ctx, hand[0], hand[1], 7, 7, skin);
  }
  ctx.restore();
};
const MRS = { skin: "#d99a74", hair: "#efe6e6", top: "#8d3b5e", bun: true };
const SAM = { skin: "#9c5f42", hair: "#2a1a2c", top: "#2e7480" };

const cup = (ctx, x, y, t, k = 1, color = CREAM) => {
  if (k <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(11, -9, 5.5, -1.4, 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-11, -18);
  ctx.lineTo(11, -18);
  ctx.quadraticCurveTo(11, 0, 4, 0);
  ctx.lineTo(-4, 0);
  ctx.quadraticCurveTo(-11, 0, -11, -18);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = "rgba(255,246,226,.55)";
  ctx.lineWidth = 2.4;
  for (const i of [0, 1]) {
    const s = Math.sin(t * 2.4 + i * 2) * 3;
    ctx.beginPath();
    ctx.moveTo(-4 + i * 8, -24);
    ctx.bezierCurveTo(-10 + i * 8 + s, -32, 2 + i * 8 + s, -40, -4 + i * 8, -50);
    ctx.stroke();
  }
  ctx.restore();
};
const plant = (ctx, x, y, n, t) => {
  for (let i = 0; i < 5; i++) {
    const a = -1.57 + (i - 2) * 0.42 + Math.sin(t * 0.9 + i + n) * 0.03, l = 40 + rand(n + i) * 20;
    oval(ctx, x + (Math.cos(a) * l) / 2, y - 24 + (Math.sin(a) * l) / 2, l / 2, 6.5, i % 2 ? "#3c7a5c" : "#2c6150", a);
  }
  block(ctx, x - 14, y - 26, 28, 26, 5, "#c4603f");
};
const lamp = (ctx, x, y) => {
  ctx.fillStyle = "#3a1d33";
  ctx.fillRect(x - 1.5, -WH / 2, 3, y + WH / 2);
  ctx.beginPath();
  ctx.moveTo(x - 9, y);
  ctx.lineTo(x + 9, y);
  ctx.lineTo(x + 31, y + 25);
  ctx.lineTo(x - 31, y + 25);
  ctx.fillStyle = "#c9473f";
  ctx.fill();
  oval(ctx, x, y + 26, 11, 6, "#fff6dc");
};

/** What is inside a window. `lit` goes from 0 (dark) to 1. */
const inside = (ctx, c, r, lit, t) => {
  const n = c * 17 + r * 5 + 40, main = c === 0 && r === 0, next = c === 1 && r === 0;
  ctx.fillStyle = "#0e1434";
  ctx.fillRect(-WW / 2, -WH / 2, WW, WH);
  if (lit > 0.01) {
    ctx.save();
    ctx.globalAlpha = lit;
    const wall = ctx.createRadialGradient(0, -40, 10, 0, 0, 230), tone = main ? 0 : next ? 1 : Math.floor(rand(n) * 4);
    const [a, b] = [["#ffd689", "#e28a45"], ["#ffdf9f", "#d99550"], ["#ffcf7d", "#d0743f"], ["#ffe0aa", "#dd9a5a"]][tone];
    wall.addColorStop(0, a);
    wall.addColorStop(1, b);
    ctx.fillStyle = wall;
    ctx.fillRect(-WW / 2, -WH / 2, WW, WH);
    if (main) {
      // The story: one cup, a knock, two cups.
      const open = move(t, 5.15, 5.55, ease.soft) - move(t, 6.15, 6.6, ease.inOut), come = move(t, 5.4, 6.2, ease.inOut), sit = move(t, 6.15, 6.55, ease.inOut);
      const turn = move(t, 4.95, 5.2, ease.soft), glad = move(t, 5.55, 6.2, ease.soft);
      block(ctx, -106, -98, 54, 66, 3, "#a8553a");
      block(ctx, -99, -91, 40, 52, 1, "#ffe7b8");
      oval(ctx, -79, -64, 9, 11, "#a8553a");
      oval(ctx, -79, -48, 16, 10, "#a8553a");
      block(ctx, 62, -98, 78, 260, 2, "#9a4a35");
      ctx.fillStyle = "#fff3d2";
      ctx.fillRect(68, -92, 72 * clamp(open + 0.0001), 260);
      block(ctx, 68 + 72 * open, -92, 72, 260, 1, "#b9603f");
      oval(ctx, 78 + 72 * open, 24, 4, 4, CREAM);
      lamp(ctx, 0, -100);
      // Two chairs.
      for (const x of [-86, 86]) block(ctx, x + Math.sign(x) * 18 - 5, 22, 10, 130, 4, "#5a2436");
      person(ctx, { ...MRS, x: -66, y: 52 + Math.sin(t * 1.7) * 0.8, look: 1, down: (1 - turn) * 0.95, smile: glad, hand: [33, 34], blink: t > 6.95 && t < 7.07 });
      if (come > 0) person(ctx, { ...SAM, x: mix(150, 68, come), y: mix(14, 52, sit) + Math.sin(come * 12) * 3 * (1 - sit), look: -1, smile: 1, hand: [-35 + (1 - sit) * 4, 34 - (1 - sit) * 12] });
      cup(ctx, -24, 91, t, 1);
      cup(ctx, 24, 91, t, spring(t, 6.45, 12, 0.4), "#ffd9a8");
      block(ctx, -78, 90, 156, 11, 5, "#6b2b3c");
      ctx.fillStyle = "#6b2b3c";
      ctx.fillRect(-5, 98, 10, 60);
    } else if (next) {
      const see = move(t, 3.35, 3.7, ease.soft), go = move(t, 4.35, 5.0, ease.in), pour = span(t, 2.4, 3.3);
      block(ctx, 20, -84, 76, 8, 2, "#8a4636");
      [["#2e7480", 34], ["#c9473f", 26], ["#f4d9a5", 38], ["#8d3b5e", 30]].forEach(([color, h], i) => block(ctx, 30 + i * 14, -84 - h, 11, h, 1, color));
      lamp(ctx, -30, -112);
      plant(ctx, 62, 118, 3, t);
      person(ctx, { ...SAM, x: mix(4, -190, go), y: 70 - Math.abs(Math.sin(go * 11)) * 5, look: mix(1, -1, see), smile: see * 0.3 + move(t, 4.0, 4.3) * 0.7, hand: go > 0 ? undefined : [mix(34, -30, see), mix(18, 40, see)] });
      if (see < 0.5 && !go) {
        // The watering can.
        ctx.save();
        ctx.translate(41, 84);
        ctx.rotate(0.25 * Math.sin(pour * 3));
        block(ctx, -10, -10, 22, 17, 4, "#c9473f");
        ctx.restore();
      }
      block(ctx, -125, 116, 250, 40, 0, "#a8553a");
    } else {
      const kind = [0, 1, 2, 3, 0, 3, 1, 4, 2, 3, 1][Math.floor(rand(n + 3) * 11)];
      if (kind !== 2) lamp(ctx, (rand(n + 7) - 0.5) * 110, -106);
      if (kind === 0) plant(ctx, (rand(n + 8) - 0.5) * 120, 142, n, t);
      if (kind === 1 || kind === 3) {
        const who = { skin: ["#d99a74", "#9c5f42", "#c27f58"][n % 3], hair: ["#2a1a2c", "#5b2d2a", "#efe6e6"][(n + 1) % 3], top: ["#8d3b5e", "#2e7480", "#c9473f", "#4c4f8f"][n % 4], smile: 1 };
        person(ctx, { ...who, x: kind === 3 ? -38 : 0, y: 78, look: kind === 3 ? 1 : Math.sin(n) });
        if (kind === 3) person(ctx, { ...who, top: "#e0a03c", hair: "#2a1a2c", x: 42, y: 78, look: -1 });
      }
      if (kind === 2) for (let i = 0; i < 8; i++) block(ctx, -104 + i * 27, 30 - rand(n + i) * 30, 20, 130, 2, ["#8d3b5e", "#2e7480", "#c9473f", "#f4d9a5"][(i + n) % 4]);
      if (kind === 4) {
        oval(ctx, 20, 116, 36, 30, "#3a1d33");
        oval(ctx, -8, 86, 20, 18, "#3a1d33");
        for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-8 + s * 5, 74); ctx.lineTo(-8 + s * 17, 62); ctx.lineTo(-8 + s * 18, 82); ctx.fill(); }
      }
    }
    // Light from the lamp falls down and fades at the sides.
    const shade = ctx.createLinearGradient(-WW / 2, 0, WW / 2, 0);
    shade.addColorStop(0, "rgba(90,20,50,.35)");
    shade.addColorStop(0.25, "rgba(90,20,50,0)");
    shade.addColorStop(0.75, "rgba(90,20,50,0)");
    shade.addColorStop(1, "rgba(90,20,50,.35)");
    ctx.fillStyle = shade;
    ctx.fillRect(-WW / 2, -WH / 2, WW, WH);
    ctx.restore();
  }
  // Curtains.
  if (!main && !next && rand(n + 11) > 0.45) for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo((s * WW) / 2, -WH / 2);
    ctx.lineTo(s * 34, -WH / 2);
    ctx.quadraticCurveTo(s * 62, 20, s * 92, WH / 2);
    ctx.lineTo((s * WW) / 2, WH / 2);
    ctx.fillStyle = lit > 0.3 ? "rgba(201,71,63,.75)" : "#151c44";
    ctx.fill();
  }
};

/** Houses of three windows each, with roofs at different heights. The first row of a house is its top row. */
const house = (c) => Math.floor((c + 1) / 3);
const topRow = (h) => (h === 0 ? -1 : [-2, 0, -1, -2, 0][((h % 5) + 5) % 5]);

export default {
  seconds: 12,
  bpm: 80,
  poster: 7.0,
  grain: 0.012,
  make: (env) => {
    const { W, H, tall, cx } = env;
    // Where the camera looks (x, y), how close (s), and where that point lands on the screen (px, py).
    const near = tall ? { x: 0, y: 0, s: 3.35, px: cx, py: 740 } : { x: 0, y: 0, s: 2.95, px: 1330, py: 520 };
    const both = tall ? { x: 180, y: 0, s: 1.64, px: cx, py: 760 } : { x: 180, y: 0, s: 2.3, px: cx, py: 430 };
    const street = tall ? { x: 0, y: 1050, s: 0.44, px: cx, py: 1400 } : { x: 0, y: 1050, s: 0.3, px: cx, py: 946 };
    const go = (a, b, k) => {
      const s = a.s * (b.s / a.s) ** k, e = Math.abs(b.s - a.s) < 0.01 ? k : (1 / s - 1 / a.s) / (1 / b.s - 1 / a.s);
      return { x: mix(a.x, b.x, e), y: mix(a.y, b.y, e), s, px: mix(a.px, b.px, k), py: mix(a.py, b.py, k) };
    };
    return (ctx, t) => {
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#0a0f2b");
      sky.addColorStop(0.7, "#2a2b63");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      let cam = go(near, both, move(t, 2.45, 3.25, ease.inOut));
      cam = go(cam, near, move(t, 4.75, 5.45, ease.inOut));
      cam = go(cam, street, move(t, 7.25, 8.75, ease.inOut));
      cam.s *= 1 + 0.012 * Math.min(t, 7);
      for (let i = 0; i < 90; i++) {
        ctx.globalAlpha = (0.25 + rand(i + 5) * 0.6) * move(t, 7.6, 9);
        oval(ctx, rand(i) * W, rand(i + 0.5) * H * 0.55, 1 + rand(i + 9) * 1.6, 1 + rand(i + 9) * 1.6, "#dfe4ff");
      }
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.translate(cam.px, cam.py);
      ctx.scale(cam.s, cam.s);
      ctx.translate(-cam.x, -cam.y);
      const L = cam.x - cam.px / cam.s, R = cam.x + (W - cam.px) / cam.s, T = cam.y - cam.py / cam.s, B = cam.y + (H - cam.py) / cam.s;
      const c0 = Math.floor(L / CW) - 1, c1 = Math.ceil(R / CW) + 1, small = cam.s < 1;
      for (let h = house(c0); h <= house(c1); h++) {
        const x = (h * 3 - 1.5) * CW, top = (topRow(h) - 0.5) * CH - 20;
        ctx.fillStyle = WALLS[((h % 5) + 5) % 5];
        ctx.fillRect(x, top, CW * 3 + 1, 1070 - top);
        block(ctx, x - 14, top - 26, CW * 3 + 28, 34, 4, "#323a74");
        block(ctx, x + 160 + rand(h + 3) * 500, top - 150, 90, 130, 3, WALLS[(((h + 2) % 5) + 5) % 5]);
        // Rows of brick, only where you can see them.
        if (!small) {
          ctx.fillStyle = "rgba(255,255,255,.028)";
          for (let y = Math.floor(T / 20) * 20; y < B; y += 20) for (let b = 0; b < 27; b++) if (rand(b + y * 3.1 + h) > 0.55) ctx.fillRect(x + b * 40 + ((y / 20) % 2 ? 20 : 0), y, 37, 17);
        }
      }
      for (let c = c0; c <= c1; c++) for (let r = Math.max(topRow(house(c)), Math.floor(T / CH)); r <= Math.min(2, Math.ceil(B / CH)); r++) {
        const main = c === 0 && r === 0, far = Math.hypot(c, r * 1.3), on = 7.45 + far * 0.13 + rand(c * 3 + r * 7 + 60) * 0.25;
        let lit = move(t, on, on + 0.25, ease.soft);
        if (main) lit = 1;
        if (c === 1 && r === 0) lit = Math.max(move(t, 2.3, 2.5), 0) * (1 - move(t, 4.95, 5.2)) + move(t, 7.6, 7.8);
        ctx.save();
        ctx.translate(c * CW, r * CH);
        if (lit > 0.01) {
          const glow = ctx.createRadialGradient(0, 0, 90, 0, 0, 330);
          glow.addColorStop(0, `rgba(255,170,80,${0.42 * lit})`);
          glow.addColorStop(1, "rgba(255,150,70,0)");
          ctx.fillStyle = glow;
          ctx.fillRect(-330, -330, 660, 660);
        }
        block(ctx, -WW / 2 - 13, -WH / 2 - 13, WW + 26, WH + 26, 6, "#39427e");
        ctx.save();
        ctx.beginPath();
        ctx.rect(-WW / 2, -WH / 2, WW, WH);
        ctx.clip();
        inside(ctx, c, r, clamp(lit), t);
        // A soft reflection on dark glass.
        ctx.globalAlpha = 0.07 * (1 - lit * 0.6);
        ctx.fillStyle = "#cfd8ff";
        ctx.beginPath();
        ctx.moveTo(-70, -WH / 2); ctx.lineTo(10, -WH / 2); ctx.lineTo(-90, WH / 2); ctx.lineTo(-170, WH / 2);
        ctx.fill();
        ctx.restore();
        if (!main && !(Math.abs(c) === 1 && r === 0)) {
          ctx.fillStyle = "#39427e";
          ctx.fillRect(-4, -WH / 2, 8, WH);
          ctx.fillRect(-WW / 2, -34, WW, 8);
        }
        block(ctx, -WW / 2 - 24, WH / 2 + 8, WW + 48, 16, 4, "#4a548f");
        ctx.restore();
      }
      ctx.fillStyle = NIGHT;
      ctx.fillRect(L - 50, 1050, R - L + 100, 4000);
      ctx.fillStyle = "#2a3266";
      ctx.fillRect(L - 50, 1050, R - L + 100, 12);
      ctx.restore();

      const say = tall ? { x: cx, y: 1446, size: 92 } : { x: 110, y: 500, size: 100, align: "left" };
      const mid = tall ? { x: cx, y: 1158, size: 92 } : { x: cx, y: 942, size: 104 };
      words(ctx, t, tall ? "She set one cup." : "She set\none cup.", { ...say, color: CREAM, accent: AMBER, at: 0.35, out: 2.4 });
      words(ctx, t, "Someone noticed.", { ...mid, color: CREAM, at: 3.3, out: 4.75 });
      words(ctx, t, tall ? "Now there are *two.*" : "Now there\nare *two.*", { ...say, color: CREAM, accent: AMBER, at: 6.0, out: 7.3 });
      words(ctx, t, "Two Cups", { x: cx, y: tall ? 440 : 250, size: tall ? 190 : 176, color: CREAM, at: 8.55, track: -0.05 });
      words(ctx, t, "Ten minutes is enough.", { x: cx, y: tall ? 545 : 345, size: tall ? 70 : 62, color: AMBER, at: 9.05, track: -0.025 });
      signoff(ctx, env, t, 9.9, CREAM);
    };
  },
  music: (m) => {
    // One slow piano. A second hand joins when the neighbour comes in.
    [[0, 57], [1, 64], [2, 60], [3, 64], [4, 53], [5, 60], [6, 57], [6.5, 60]].forEach(([b, n]) => m.keys(b + 0.3, n + 12, 0.75, 2));
    m.pad(0, [45, 57, 60], 4, 0.5, 700);
    m.pad(4, [41, 57, 60], 3, 0.5, 800);
    m.click(3.1, 0.25);
    // Knock, knock.
    m.wood(6.72, 43, 1.1);
    m.wood(6.98, 43, 1.1);
    m.pop(8.62, 0.5, 79);
    m.roll(7.35, [48, 55, 64, 67], "keys", 0.9, 0.09);
    m.pad(7.3, [48, 55, 64], 2.6, 0.7, 1000);
    [[8, 76], [8.5, 74], [9, 72], [9.5, 67]].forEach(([b, n]) => m.keys(b, n, 0.7, 1.6));
    m.bass(7.35, 36, 2, 0.8);
    m.rise(9.4, 11.4, 0.35);
    m.every(9.9, 12.4, 0.16, (b, i) => m.bell(b, [72, 76, 79, 84, 79, 88, 84, 91][i % 8], 0.4, 0.7));
    m.boom(11.4, 0.4);
    m.pad(11.4, [41, 48, 57, 60, 64], 2, 0.9, 1400);
    m.roll(11.4, [53, 60, 69, 72, 76], "keys", 1, 0.06);
    m.bass(11.4, 41, 2);
    m.pad(13.2, [48, 55, 64, 67, 74], 3, 0.9, 1200);
    m.roll(13.2, [48, 60, 67, 72, 76, 84], "keys", 1, 0.1);
    m.bass(13.2, 36, 3);
    m.keys(14.4, 79, 0.6, 2);
  },
};
