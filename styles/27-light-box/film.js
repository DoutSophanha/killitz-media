// Light Box: layers of cut paper with a lamp behind them. Sample: Hushwood, made-up bedtime stories you listen to.
import { clamp, dot, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { grain, lay, overlay, piece, step } from "../../kit/paper.js";

// From the lamp to the front: bright and warm, then darker and darker.
const SKY = ["#ffe9b0", "#ffbf6b", "#ef8354"], LAYERS = ["#f08a5b", "#c85a58", "#8f3b5e", "#5a2a5c", "#2e1a47", "#160e2b"], GLOW = "#ffe7a0";
const LONG = 5200;

/** A row of trees and hills as one sheet of paper, drawn once. */
const forest = (n, color, H, base, size, count, kind) => {
  const sharp = 0.75;
  return piece(LONG, H + 200, (x, w, h) => {
    x.translate(0, -h / 2);
    const p = new Path2D(), top = (u) => base + Math.sin(u * 0.0031 + n * 2.3) * 42 * size + Math.sin(u * 0.0083 + n * 4.1) * 16 * size;
    p.moveTo(-w / 2, h + 60);
    for (let u = -w / 2; u <= w / 2; u += 14) p.lineTo(u, top(u));
    p.lineTo(w / 2, h + 60);
    p.closePath();
    for (let i = 0; i < count; i++) {
      const u = -w / 2 + ((i + 0.2 + rand(i * 3.1 + n * 17) * 0.6) / count) * w, y = top(u) + 16, s = size * (0.75 + rand(i * 1.9 + n * 7) * 0.6);
      const q = new Path2D();
      if (kind === "pine") {
        q.rect(-9, -60, 18, 90);
        for (let k = 0; k < 4; k++) { const a = 108 - k * 21, b = -46 - k * 76; q.moveTo(-a, b); q.quadraticCurveTo(-a * 0.35, b - 44, 0, b - 128); q.quadraticCurveTo(a * 0.35, b - 44, a, b); q.quadraticCurveTo(0, b - 20, -a, b); q.closePath(); }
      } else if (kind === "round") {
        q.moveTo(-14, 30); q.quadraticCurveTo(-4, -120, -46, -210); q.lineTo(-32, -214); q.quadraticCurveTo(-4, -170, 2, -130); q.quadraticCurveTo(10, -180, 44, -224); q.lineTo(56, -216); q.quadraticCurveTo(12, -130, 18, 30); q.closePath();
        for (let k = 0; k < 7; k++) { const a = rand(i * 9 + k) * 6.3, r = 62 + rand(i * 5 + k) * 34, cx = Math.cos(a) * 76, cy = -262 + Math.sin(a) * 52; q.moveTo(cx + r, cy); q.arc(cx, cy, r, 0, 7); }
      } else {
        // Ferns and grass at the very front.
        for (let k = -3; k < 4; k++) { const l = 120 + rand(i * 7 + k) * 130, e = k * 42; q.moveTo(k * 9 - 9, 34); q.quadraticCurveTo(k * 12 - 7, -l * 0.6, e, -l); q.quadraticCurveTo(k * 12 + 11, -l * 0.5, k * 9 + 11, 34); q.closePath(); }
      }
      p.addPath(q, new DOMMatrix([s, 0, 0, s, u, y]));
    }
    // Light comes from behind, so the shadow falls toward us and the edges glow.
    x.save();
    Object.assign(x, { shadowColor: "rgba(20,6,30,.55)", shadowBlur: 46 * sharp, shadowOffsetY: 8 * sharp, fillStyle: color });
    x.fill(p);
    x.restore();
    // A thin rim of light on top of every cut edge.
    const face = piece(w, h, (f) => { f.translate(0, -h / 2); f.fillStyle = color; f.fill(p); f.globalCompositeOperation = "destination-in"; f.translate(1.5, 5); f.fill(p); }, sharp);
    x.fillStyle = "#ffcf96";
    x.globalAlpha = 0.55;
    x.fill(p);
    x.globalAlpha = 1;
    x.drawImage(face, -w / 2, 0, w, h);
    x.save();
    x.clip(p);
    const g = x.createLinearGradient(0, base - 200 * size, 0, h);
    g.addColorStop(0, "rgba(255,180,110,.16)");
    g.addColorStop(1, "rgba(10,4,24,.45)");
    x.fillStyle = g;
    x.fillRect(-w / 2, 0, w, h + 60);
    x.restore();
  }, sharp);
};

const INK = "#1b1030";
const limb = (x, pts, w, color = INK) => { x.strokeStyle = color; x.lineWidth = w; x.lineCap = x.lineJoin = "round"; x.beginPath(); pts.forEach(([a, b], i) => x[i ? "lineTo" : "moveTo"](a, b)); x.stroke(); };
/** The girl, in profile, with a big coat and a jar. Her feet are at 0, 0. `reach` lifts the jar above her head. */
const girl = (x, walk, reach, look) => {
  const s = Math.sin(walk), c = Math.cos(walk), up = Math.abs(c) * 7;
  x.save();
  x.translate(0, -up);
  for (const [k, d] of [[s, -5], [-s, 5]]) { limb(x, [[d, -74], [d + k * 24, -32 + Math.max(0, -k) * 6], [d + k * 40, up - 5]], 19); limb(x, [[d + k * 40, up - 6], [d + k * 40 + 16, up - 6]], 15); }
  // The coat and its hood.
  x.fillStyle = "#d8433f";
  x.beginPath();
  x.moveTo(-18, -176);
  x.bezierCurveTo(-34, -130, -50 - s * 5, -84, -52 - s * 6, -52);
  x.quadraticCurveTo(0, -40, 46 - s * 4, -54);
  x.bezierCurveTo(42, -100, 32, -140, 20, -176);
  x.fill();
  x.save();
  x.translate(2, -178);
  x.rotate(-look * 0.42);
  x.beginPath();
  x.moveTo(-26, 12);
  x.bezierCurveTo(-64, -10, -56, -78, -6, -84);
  x.bezierCurveTo(26, -88, 44, -64, 40, -40);
  x.bezierCurveTo(44, -10, 30, 14, 4, 18);
  x.fill();
  x.beginPath();
  x.moveTo(-40, -66);
  x.lineTo(-60, -104);
  x.lineTo(-10, -84);
  x.fill();
  // Her face, lit by the jar.
  x.fillStyle = "#ffcf9c";
  x.beginPath();
  x.ellipse(20, -34, 25, 32, -0.1, 0, 7);
  x.fill();
  x.beginPath();
  x.ellipse(44, -28, 6, 5, 0, 0, 7);
  x.fill();
  x.fillStyle = INK;
  x.beginPath();
  x.moveTo(-4, -60);
  x.quadraticCurveTo(24, -74, 42, -50);
  x.quadraticCurveTo(18, -56, 2, -38);
  x.fill();
  x.beginPath();
  x.ellipse(30, -34, 3.6, 5, 0, 0, 7);
  x.fill();
  limb(x, [[28, -15], [33, -13], [38, -17]], 3, "#a5483c");
  x.fillStyle = "rgba(230,90,70,.5)";
  x.beginPath();
  x.arc(18, -20, 7, 0, 7);
  x.fill();
  x.restore();
  const hx = mix(66, 40, reach), hy = mix(-112 + s * 3, -296, reach);
  limb(x, [[6, -150], [mix(36, 34, reach), mix(-106, -212, reach)], [hx - 4, hy + 6]], 21, "#b7322f");
  x.fillStyle = "#ffcf9c";
  x.beginPath();
  x.arc(hx, hy + 4, 10, 0, 7);
  x.fill();
  x.restore();
  return [hx, hy - up];
};
const fox = (x, k) => {
  x.fillStyle = "#e0703a";
  x.beginPath();
  x.moveTo(-60, 0);
  x.bezierCurveTo(-150, -10, -152, -96, -104, -110);
  x.bezierCurveTo(-122, -60, -92, -30, -46, -26);
  x.bezierCurveTo(-54, -90, -14, -122, 18, -132);
  x.lineTo(50, 0);
  x.fill();
  x.save();
  x.translate(26, -138);
  x.rotate(-k * 0.35);
  x.beginPath();
  x.moveTo(-38, -14);
  x.lineTo(-34, -66);
  x.lineTo(-10, -40);
  x.lineTo(14, -40);
  x.lineTo(34, -68);
  x.lineTo(38, -12);
  x.quadraticCurveTo(50, 8, 72, 18);
  x.quadraticCurveTo(30, 40, 0, 32);
  x.quadraticCurveTo(-34, 22, -38, -14);
  x.fill();
  x.fillStyle = "#ffe6c4";
  x.beginPath();
  x.moveTo(72, 18);
  x.quadraticCurveTo(34, 6, 6, 30);
  x.quadraticCurveTo(38, 40, 72, 18);
  x.fill();
  dot(x, 72, 17, 6, INK);
  dot(x, 28, -6, 5, INK);
  x.restore();
  x.fillStyle = "#ffe6c4";
  x.beginPath();
  x.ellipse(-112, -96, 15, 20, 0.5, 0, 7);
  x.fill();
};

export default {
  seconds: 15,
  bpm: 80,
  poster: 5.6,
  grain: 0.008,
  make: (env) => {
    const { W, H, tall, cx } = env, paper = grain(W, H, 40, 1800), ground = tall ? 1210 : 800, k = tall ? 1.25 : 1;
    const rows = [
      [forest(1, LAYERS[0], H, ground - 210 * k, 0.5 * k, 30, "pine"), 0.12],
      [forest(2, LAYERS[1], H, ground - 150 * k, 0.72 * k, 24, "round"), 0.24],
      [forest(3, LAYERS[2], H, ground - 84 * k, 1.0 * k, 17, "pine"), 0.42],
      [forest(4, LAYERS[3], H, ground, 0.8 * k, 7, "round"), 0.7],
      [forest(5, LAYERS[4], H, ground + 100 * k, 0.55 * k, 24, "fern"), 1],
      [forest(6, LAYERS[5], H, ground + 235 * k, 0.95 * k, 20, "fern"), 1.5],
    ];
    // Two dark trees frame the picture, like the edge of a stage.
    const edge = piece(700, H + 300, (x, w, h) => {
      const p = new Path2D();
      p.moveTo(-360, -h / 2); p.lineTo(60, -h / 2); p.bezierCurveTo(10, -h * 0.2, -90, 0, -70, h * 0.18); p.bezierCurveTo(-60, h * 0.34, -20, h * 0.42, 90, h / 2); p.lineTo(-360, h / 2); p.closePath();
      for (let i = 0; i < 9; i++) { const a = -h / 2 + 30 + i * 46, r = 92 + rand(i) * 50, px = 40 - i * 16 + rand(i + 3) * 70; p.moveTo(px + r, a); p.ellipse(px, a, r, r * 0.66, 0.3, 0, 7); }
      lay(x, p, LAYERS[5], { high: 1.6, edge: null, shade: "10,2,24" });
    }, 0.8);
    const stars = Array.from({ length: 70 }, (_, i) => [rand(i * 1.3) * W, rand(i * 2.7) * ground * 0.7, 2 + rand(i * 3.9) * 4]);
    const shine = (ctx, x, y, r, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,236,170,${a})`); g.addColorStop(0.35, `rgba(255,196,96,${a * 0.42})`); g.addColorStop(1, "rgba(255,160,70,0)"); ctx.fillStyle = g; ctx.globalCompositeOperation = "screen"; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.globalCompositeOperation = "source-over"; };

    return (ctx, time) => {
      // Paper moves 15 times a second. The camera and the light stay smooth.
      const t = step(time, 15);
      const night = ease.inOut(span(time, 1.5, 6.5)), dawn = ease.soft(span(time, 9.2, 11.2));
      const go = (q) => (q < 7.4 ? q * 210 : 7.4 * 210 + 210 * 0.9 * (1 - Math.exp(-(q - 7.4) / 0.9))), road = go(time), walking = clamp((8.6 - time) / 1.0), reach = move(t, 8.8, 9.5, ease.inOut);
      // The lamp behind the paper. It gets dark, and then the star makes it bright again.
      const mood = (a, b, c) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), [x, y, z] = [p(a), p(b), p(c)]; return `rgb(${x.map((v, i) => Math.round(mix(mix(v, y[i], night), z[i], dawn))).join()})`; };
      const sky = ctx.createLinearGradient(0, 0, 0, ground);
      sky.addColorStop(0, mood(SKY[2], "#1d1440", "#31205f"));
      sky.addColorStop(0.5, mood(SKY[1], "#4a2660", "#8a3f78"));
      sky.addColorStop(1, mood(SKY[0], "#a0506a", "#ff9d6a"));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      const far = span(time, 0, 15) * 30;
      ctx.fillStyle = "#fff3cf";
      stars.forEach(([x, y, r], i) => { ctx.globalAlpha = night * (0.45 + 0.45 * Math.sin(time * 2 + i * 1.7)); dot(ctx, x - far, y, r, "#fff3cf"); });
      ctx.globalAlpha = 1;

      const pan = ease.inOut(span(time, 9.9, 11.7)) * (tall ? 60 : 430), herX = cx - (tall ? 90 : 220) - pan * 0.9, tilt = ease.inOut(span(time, 9.9, 11.7)) * (tall ? 190 : 120), feet = ground + 34 * k + tilt * 0.94, size = tall ? 1.42 : 1.22;
      // Where the small light is: in the grass, in the jar, and then in the sky.
      const skyX = cx, skyY = tall ? 440 : 250;
      let lx, ly;
      const hand = [herX + mix(66, 40, reach) * size, feet + (mix(-112, -296, reach) + 30) * size];
      if (t < 1.1) { lx = mix(herX + 300, hand[0], ease.inOut(span(time, 0.5, 1.1))) + Math.sin(time * 5) * 10; ly = mix(feet - 120, hand[1], ease.inOut(span(time, 0.5, 1.1))) + Math.cos(time * 6) * 14; } else {
        const fly = ease.inOut(span(time, 9.6, 11.0));
        lx = mix(hand[0], skyX, fly) + Math.sin(fly * 3.14) * 130;
        ly = mix(hand[1], skyY, fly);
      }
      const star = ease.soft(span(time, 10.5, 11.6)), pulse = 1 + Math.sin(time * 4) * 0.06;

      rows.forEach(([p, speed], i) => {
        const x = cx + LONG / 2 - 300 - road * speed - W / 2;
        ctx.save();
        ctx.translate(-pan * (0.35 + i * 0.16), tilt * (0.55 + i * 0.13));
        ctx.drawImage(p, x - p.w / 2, 0, p.w, p.h);
        ctx.globalAlpha = 1;
        // The night lies over the layers that are far from her light.
        if (i < 5) { ctx.fillStyle = `rgba(22,10,46,${(night * 0.2 * (1 - dawn * 0.55)).toFixed(3)})`; ctx.fillRect(-100, -700, W + 900, H + 800); }
        ctx.restore();
        if (i === 2) shine(ctx, lx, ly, 560 * pulse * (1 - star * 0.3), 0.3);
        if (i === 3) {
          // Somebody follows her: two eyes first, then a fox.
          const fx = cx + 2150 - road * 1.02, show = span(time, 3.6, 4.2);
          if (fx < W + 300 && fx > -400) {
            const come = ease.inOut(span(time, 5.1, 6.0));
            ctx.save();
            ctx.translate(mix(fx, herX + (tall ? 330 : 400), ease.inOut(span(time, 5.4, 8.6))), feet + 2 - Math.abs(Math.sin(t * 9)) * 10 * come * walking);
            ctx.scale(-size * 0.95, size * 0.95);
            if (time > 5.0) fox(ctx, reach);
            else for (const d of [14, 40]) { ctx.globalAlpha = show; dot(ctx, d, -142, 7, GLOW); }
            ctx.restore();
          }
          shine(ctx, lx, ly, 300 * pulse, 0.35);
          ctx.save();
          ctx.translate(herX, feet);
          ctx.scale(size, size);
          ctx.shadowColor = "rgba(20,4,30,.5)";
          ctx.shadowBlur = 22;
          ctx.shadowOffsetY = 6;
          const [hx, hy] = girl(ctx, road / 29, reach, reach);
          ctx.shadowColor = "transparent";
          // The jar.
          if (t > 0.1) { ctx.fillStyle = "rgba(255,240,190,.25)"; ctx.strokeStyle = "rgba(255,244,210,.95)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(hx - 20, hy + 8, 40, 50, 11); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#caa25a"; if (reach < 0.9) ctx.fillRect(hx - 17, hy, 34, 10); }
          ctx.restore();
        }
      });
      // The light itself is always in front.
      shine(ctx, lx, ly, mix(150, 620, star) * pulse, mix(0.95, 0.85, star));
      dot(ctx, lx, ly, mix(9, 20, star) * pulse, "#fffbe6");
      if (star > 0) { ctx.save(); ctx.translate(lx, ly); ctx.fillStyle = "#fffbe6"; for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 4); const l = (i % 2 ? 150 : 72) * star * pulse; ctx.beginPath(); ctx.moveTo(-l, 0); ctx.quadraticCurveTo(0, -4, l, 0); ctx.quadraticCurveTo(0, 4, -l, 0); ctx.fill(); } ctx.restore(); }

      const close = mix(1, 0.94, ease.inOut(span(time, 0, 15)));
      for (const s of [-1, 1]) { ctx.save(); ctx.translate(cx + s * (W / 2 + (tall ? 130 : 60)) * (2 - close), H / 2); ctx.scale(-s * (tall ? 0.8 : 1), 1); ctx.rotate(Math.sin(time * 0.7 + s) * 0.006); ctx.drawImage(edge, -edge.w / 2, -edge.h / 2, edge.w, edge.h); ctx.restore(); }

      // A little shade behind the words.
      const shade = ctx.createLinearGradient(0, 0, 0, H * 0.45);
      shade.addColorStop(0, `rgba(110,24,60,${0.42 * (1 - night)})`);
      shade.addColorStop(1, "rgba(110,24,60,0)");
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, W, H * 0.45);
      const o = { x: cx, y: tall ? 440 : 215, size: tall ? 98 : 92, color: "#fff6dc", family: "Fraunces", track: -0.02, lead: 1.12, gap: 0.11, speed: 0.7 };
      words(ctx, time, tall ? "One night, a star\nfell in the grass." : "One night, a star fell in the grass.", { ...o, at: 0.35, out: 3.3 });
      words(ctx, time, tall ? "So she carried it\nthrough the dark," : "So she carried it through the dark,", { ...o, at: 3.9, out: 6.7 });
      words(ctx, time, "and gave it back.", { ...o, at: 7.5, out: 9.9 });
      words(ctx, time, "Hushwood", { ...o, y: tall ? 720 : 520, size: tall ? 196 : 190, at: 11.3 });
      words(ctx, time, "Stories for the end of the day.", { ...o, y: tall ? 818 : 608, size: tall ? 62 : 60, at: 11.9, gap: 0.08 });
      overlay(ctx, paper, 0.5);
      signoff(ctx, env, time, 13.2, "#fff6dc");
    };
  },
  music: (m) => {
    // A lullaby on a music box, with steps in the leaves. 20 beats.
    const tune = [76, 72, 69, 72, 74, 71, 67, 71, 72, 69, 65, 69, 71, 74, 79, 76];
    m.pad(0, [45, 57, 60, 64], 4, 0.8, 800);
    m.pad(4, [43, 55, 59, 62], 4, 0.8, 700);
    m.pad(8, [41, 53, 57, 60], 4, 0.8, 700);
    m.pad(12, [43, 55, 59, 65], 2.4, 0.8, 900);
    m.every(0.5, 12.5, 0.75, (b, i) => m.bell(b, tune[i % 16], i % 2 ? 0.5 : 0.85, 1.4));
    m.every(1.5, 11, 0.44, (b, i) => m.brush(b, i % 2 ? 0.34 : 0.5));
    for (const [b, n] of [[0, 45], [4, 43], [8, 41], [12, 43]]) m.bass(b, n, 2.5, 0.7);
    m.drop(1.45, 1, 84);
    m.pop(4.9, 0.5, 60);
    m.pop(5.2, 0.5, 64);
    m.keys(7, 52, 0.7);
    m.rise(12.6, 14.6, 0.6);
    m.whoosh(13.6, 0.5, 0.9);
    m.roll(14.7, [60, 64, 67, 72, 76, 79, 84, 88], "bell", 1, 0.11);
    m.boom(14.7, 0.5);
    m.pad(14.7, [48, 55, 60, 64, 67, 74], 5, 1, 1500);
    m.every(15.5, 19, 0.75, (b, i) => m.bell(b, [84, 79, 76, 79, 83, 84][i % 6], 0.6, 2));
    m.bass(14.7, 48, 4, 0.9);
  },
};
