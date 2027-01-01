// Comic Strip: a page of four drawings that come alive one by one. Sample: Grumble, a made-up noodle bar.
import { clamp, ease, mix, move, rand, signoff, span, spring } from "../../kit/util.js";

const K = "#17111f", PAPER = "#fbf5e6", RED = "#ee3b2f", YELLOW = "#ffd02b", TEAL = "#14b8a6", BLUE = "#2c3f9e", FUR = "#8a4be8", SKIN = "#f2b48a";
const PW = 1000, PH = 960, GAP = 40;
/** When the camera is on each drawing, in seconds. */
const SHOW = [[0, 1.75], [1.75, 3.6], [3.6, 5.45], [5.45, 7.35]];

export default {
  seconds: 12,
  bpm: 130,
  poster: 2.9,
  grain: 0,
  rate: 3.4,
  make: (env) => {
    const { W, H, tall, cx } = env;
    // Printed dots. The same little picture is repeated over a shape.
    const dotted = (color, r, gap) => {
      const c = Object.assign(document.createElement("canvas"), { width: gap * 2, height: gap * 2 }), x = c.getContext("2d");
      x.fillStyle = color;
      for (const [a, b] of [[0.5, 0.5], [1.5, 1.5]]) { x.beginPath(); x.arc(a * gap, b * gap, r, 0, 7); x.fill(); }
      return c;
    };
    const DOTS = { dark: dotted("rgba(23,17,31,.2)", 4.2, 11), red: dotted("rgba(150,10,20,.35)", 5.5, 13), light: dotted("rgba(255,255,255,.3)", 4.6, 12), warm: dotted("rgba(240,110,0,.3)", 5.5, 13) };

    return (ctx, t) => {
      const jig = Math.floor(t * 12); // hand-drawn lines change 12 times per second
      const path = (f, fill, line = 10) => {
        ctx.beginPath();
        f();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (line) { ctx.strokeStyle = K; ctx.lineWidth = line; ctx.lineJoin = ctx.lineCap = "round"; ctx.stroke(); }
      };
      const oval = (x, y, rx, ry, fill, line = 10, turn = 0) => path(() => ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), turn, 0, 7), fill, line);
      const slab = (x, y, w, h, r, fill, line = 10) => path(() => ctx.roundRect(x, y, w, h, r), fill, line);
      const poly = (points, fill, line = 10) => path(() => { points.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](...p)); ctx.closePath(); }, fill, line);
      const curve = (points, line = 10, color = K) => { ctx.beginPath(); ctx.moveTo(...points[0]); ctx.bezierCurveTo(...points[1], ...points[2], ...points[3]); ctx.strokeStyle = color; ctx.lineWidth = line; ctx.lineCap = "round"; ctx.stroke(); };
      const screen = (name, x, y, w, h) => { ctx.fillStyle = ctx.createPattern(DOTS[name], "repeat"); ctx.fillRect(x, y, w, h); };
      const at = (x, y, f, k = 1, turn = 0) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(turn); ctx.scale(k, k); f(); ctx.restore(); };
      const rays = (x, y, color, n, shift, r = 1500) => { ctx.fillStyle = color; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + shift, b = a + (3.1416 / n) * (0.8 + rand(i) * 0.4); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.lineTo(x + Math.cos(b) * r, y + Math.sin(b) * r); ctx.fill(); } };
      /** Loud, hand-lettered sounds. Every letter has its own size and angle. */
      const loud = (text, x, y, size, color, { turn = -0.08, grow = 0, n = 99, shake = 0, edge = 0.17 } = {}) => at(x, y, () => {
        ctx.transform(1, 0, -0.14, 1, 0, 0);
        ctx.textAlign = "left";
        ctx.letterSpacing = "0px";
        ctx.lineJoin = "round";
        const parts = [...text].map((ch, i) => { const s = size * (1 + grow * i) * (0.94 + rand(i + text.length) * 0.14); ctx.font = `900 ${s}px Geist`; return { ch, s, w: ctx.measureText(ch).width * 0.97, a: (rand(i * 3 + 1) - 0.5) * 0.16 }; });
        for (const pass of [0, 1, 2]) {
          let left = -parts.reduce((a, p) => a + p.w, 0) / 2;
          parts.forEach((p, i) => {
            if (i < n) { ctx.save(); ctx.translate(left + p.w / 2 + (rand(jig + i) - 0.5) * shake, (rand(jig * 2 + i) - 0.5) * shake + (rand(i + 5) - 0.5) * size * 0.08); ctx.rotate(p.a); ctx.font = `900 ${p.s}px Geist`; ctx.textAlign = "center"; if (pass < 2) { ctx.strokeStyle = K; ctx.lineWidth = p.s * edge; if (!pass) ctx.translate(size * 0.05, size * 0.06); ctx.strokeText(p.ch, 0, p.s * 0.35); } else { ctx.fillStyle = color; ctx.fillText(p.ch, 0, p.s * 0.35); } ctx.restore(); }
            left += p.w;
          });
        }
      }, 1, turn);
      /** The yellow box that tells the story. */
      const tell = (text, x, y, from, right) => {
        const k = spring(t, from, 11, 0.3);
        ctx.font = "800 58px Geist";
        ctx.letterSpacing = "-1px";
        const w = ctx.measureText(text).width + 56;
        at(x + (right ? -w / 2 : w / 2), y, () => { ctx.fillStyle = K; ctx.fillRect(-w / 2 + 9, -40, w, 98); slab(-w / 2, -49, w, 98, 2, YELLOW, 8); ctx.fillStyle = K; ctx.font = "800 58px Geist"; ctx.letterSpacing = "-1px"; ctx.textAlign = "center"; ctx.fillText(text, 0, 21); }, k, right ? 0.012 : -0.012);
      };

      /** Mia, from the chest up. mood: 0 tired, 1 happy. */
      const mia = (x, y, mood) => at(x, y, () => {
        // Hair behind, then shoulders, neck, face, hair in front.
        path(() => { ctx.moveTo(-172, 110); ctx.bezierCurveTo(-210, -190, -110, -232, 0, -232); ctx.bezierCurveTo(110, -232, 210, -190, 172, 110); ctx.closePath(); }, K, 0);
        path(() => { ctx.moveTo(-245, 420); ctx.bezierCurveTo(-240, 210, -130, 175, 0, 172); ctx.bezierCurveTo(130, 175, 240, 210, 245, 420); }, TEAL);
        path(() => { ctx.moveTo(-62, 176); ctx.lineTo(0, 240); ctx.lineTo(62, 176); }, "#fff", 9);
        slab(-42, 104, 84, 96, 26, "#dd9a70", 9);
        path(() => { ctx.moveTo(-132, -60); ctx.bezierCurveTo(-138, 90, -70, 148, 0, 148); ctx.bezierCurveTo(70, 148, 138, 90, 132, -60); ctx.bezierCurveTo(120, -190, -120, -190, -132, -60); }, SKIN);
        path(() => { ctx.moveTo(-150, -20); ctx.bezierCurveTo(-170, -200, -70, -226, 0, -226); ctx.bezierCurveTo(90, -226, 170, -180, 150, -20); ctx.bezierCurveTo(130, -70, 112, -90, 92, -104); ctx.bezierCurveTo(20, -66, -60, -62, -104, -98); ctx.bezierCurveTo(-120, -80, -134, -60, -150, -20); }, K, 0);
        curve([[-70, -186], [-30, -208], [20, -208], [60, -188]], 9, "#5d5480");
        at(104, -128, () => slab(-34, -11, 68, 22, 8, YELLOW, 7), 1, 0.6);
        if (mood < 0.5) {
          for (const s of [-1, 1]) { oval(s * 54, 10, 27, 24, "#fff", 8); oval(s * 54 + 8, 18, 9, 10, K, 0); ctx.fillStyle = SKIN; ctx.fillRect(s * 54 - 32, -24, 64, 31); curve([[s * 54 - 30, 9], [s * 54 - 10, 5], [s * 54 + 10, 5], [s * 54 + 30, 9]], 9); curve([[s * 54 - 22, 42], [s * 54 - 8, 50], [s * 54 + 8, 50], [s * 54 + 22, 42]], 5, "#b5694a"); }
          curve([[-28, 96], [-12, 78], [14, 78], [30, 98]], 9);
        } else {
          for (const s of [-1, 1]) { curve([[s * 56 - 28, 16], [s * 56 - 16, -16], [s * 56 + 16, -16], [s * 56 + 28, 16]], 11); oval(s * 86, 52, 26, 17, "#ff8a7a", 0); }
          path(() => { ctx.moveTo(-40, 60); ctx.quadraticCurveTo(0, 74, 40, 60); ctx.quadraticCurveTo(32, 116, 0, 116); ctx.quadraticCurveTo(-32, 116, -40, 60); }, "#a31d2b", 9);
          path(() => { ctx.ellipse(0, 105, 21, 11, 0, 3.14, 0); ctx.closePath(); }, "#ff8a8a", 0);
        }
      });
      const laptop = (x, y, k = 1, turn = 0, bite) => at(x, y, () => {
        // After the monster, one corner is missing.
        const shell = () => { ctx.moveTo(-150, 0); ctx.lineTo(-112, -210); if (bite) { ctx.lineTo(44, -210); ctx.quadraticCurveTo(48, -158, 92, -160); ctx.quadraticCurveTo(88, -112, 139, -104); } else ctx.lineTo(150, -210); ctx.lineTo(128, 0); ctx.closePath(); };
        path(shell, "#cfd6ea");
        ctx.save();
        ctx.beginPath();
        shell();
        ctx.clip();
        poly([[-122, -18], [-92, -190], [128, -190], [110, -18]], "#fff6c9", 6);
        for (let i = 0; i < 5; i++) { ctx.fillStyle = ["#9aa6cf", RED, "#9aa6cf", "#9aa6cf", TEAL][i]; ctx.fillRect(-70 - i * 4, -166 + i * 30, 90 + rand(i) * 60, 11); }
        ctx.restore();
        path(shell);
        slab(-176, -4, 340, 32, 10, "#aab4d4");
      }, k, turn);
      const noodles = (n, f) => { for (let i = 0; i < n; i++) { ctx.beginPath(); f(i); ctx.lineCap = "round"; ctx.strokeStyle = K; ctx.lineWidth = 29; ctx.stroke(); } for (let i = 0; i < n; i++) { ctx.beginPath(); f(i); ctx.strokeStyle = i % 2 ? "#ffe08a" : "#ffeeb5"; ctx.lineWidth = 17; ctx.stroke(); } };
      const bowl = (x, y, k, full = true, s = t) => at(x, y, () => {
        oval(0, -10, 330, 92, full ? "#c4511c" : "#fff3dc");
        if (full) {
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(0, -10, 324, 87, 0, 0, 7);
          ctx.clip();
          noodles(9, (i) => { const px = -230 + i * 52; ctx.moveTo(px - 70, 20 + Math.sin(i * 2) * 22); ctx.bezierCurveTo(px - 30, -70, px + 30, 62, px + 90, -26 + Math.sin(i) * 20); });
          ctx.restore();
          at(150, -42, () => { oval(0, 0, 76, 50, "#fff", 8); oval(6, -2, 36, 25, "#ffab2e", 7); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(-4, -10, 9, 5, 0, 0, 7); ctx.fill(); }, 1, -0.12);
          for (let i = 0; i < 9; i++) at(-235 + rand(i) * 300, -48 + rand(i + 4) * 66, () => { oval(0, 0, 15, 10, "#43b85c", 5); }, 1, i);
          poly([[-250, -60], [-170, -168], [-96, -128], [-160, -22]], "#1f5a45", 9);
        } else { ctx.fillStyle = "#e6a15a"; ctx.beginPath(); ctx.ellipse(0, 20, 150, 26, 0, 0, 7); ctx.fill(); }
        path(() => { ctx.moveTo(-330, -6); ctx.bezierCurveTo(-320, 190, -190, 268, -120, 274); ctx.lineTo(120, 274); ctx.bezierCurveTo(190, 268, 320, 190, 330, -6); ctx.bezierCurveTo(240, 108, -240, 108, -330, -6); }, RED);
        for (let i = 0; i < 5; i++) { const px = -208 + i * 104, py = 150 + Math.sin((i / 4) * 3.14) * 30; path(() => { ctx.arc(px, py, 27, 0, 7); }, null, 8); path(() => { ctx.arc(px, py, 10, 0, 7); }, null, 7); }
        slab(-104, 268, 208, 30, 8, "#b92a22");
        void s;
      }, k);
      const steam = (x, y, k, n = 3) => { for (let i = 0; i < n; i++) { const a = (t * 0.7 + i / n) % 1, px = x + (i - (n - 1) / 2) * 150 * k, s = Math.sin(t * 4 + i * 2) * 22; ctx.globalAlpha = Math.sin(a * 3.14); for (const [line, c] of [[25, K], [11, "#fff"]]) curve([[px, y - a * 110 * k], [px - 54 * k + s, y - (70 + a * 110) * k], [px + 56 * k + s, y - (130 + a * 110) * k], [px, y - (205 + a * 110) * k]], line * k, c); ctx.globalAlpha = 1; } };

      const PANELS = [
        // 1. Two minutes before midnight. Mia is hungry.
        () => {
          ctx.fillStyle = BLUE;
          ctx.fillRect(0, 0, PW, PH);
          slab(560, 90, 350, 400, 4, "#121a4d");
          ctx.save(); ctx.beginPath(); ctx.rect(565, 95, 340, 390); ctx.clip();
          oval(800, 190, 54, 54, YELLOW, 8);
          for (let i = 0; i < 6; i++) { const h = 110 + rand(i + 2) * 160; slab(560 + i * 62, 490 - h, 64, h + 20, 0, "#26347f", 7); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) if (rand(i * 5 + a * 2 + b) > 0.5) { ctx.fillStyle = YELLOW; ctx.fillRect(573 + i * 62 + b * 22, 508 - h + a * 34, 12, 17); } }
          ctx.restore();
          path(() => { ctx.moveTo(735, 92); ctx.lineTo(735, 488); }, null, 9);
          screen("dark", 0, 0, PW, PH);
          oval(165, 200, 82, 82, "#fff"); for (const [a, l] of [[-1.69, 56], [-1.59, 38]]) path(() => { ctx.moveTo(165, 200); ctx.lineTo(165 + Math.cos(a) * l, 200 + Math.sin(a) * l); }, null, 9); oval(165, 200, 7, 7, RED, 0);
          at(0, 0, () => mia(390, 440 + Math.sin(t * 2.2) * 6, 0));
          slab(-40, 770, PW + 80, 260, 0, "#b56a3a");
          for (const y of [840, 905]) curve([[60, y], [300, y + 10], [600, y - 10], [940, y + 4]], 5, "#7c4322");
          laptop(740, 800, 1.08);
          // The stomach speaks. Each time a little louder.
          [[0.75, 118, 590, 62], [1.05, 190, 690, 92], [1.35, 270, 830, 150]].forEach(([s, x, y, size], i) => t > s && at(x, y, () => loud("grrr", 0, 0, size, ["#fff", YELLOW, RED][i], { shake: 7, turn: -0.1 + i * 0.1 }), spring(t, s, 13, 0.4)));
          tell("11:58 P.M.", 380, 92, 0.12);
        },
        // 2. Hunger wins.
        () => {
          ctx.fillStyle = RED;
          ctx.fillRect(0, 0, PW, PH);
          rays(500, 520, "#ff8a1f", 22, jig * 0.37);
          screen("red", 0, 0, PW, PH);
          // Keys fly off the keyboard.
          for (let i = 0; i < 12; i++) { const a = span(t, 1.95 + rand(i) * 0.3, 3.7), d = a * 720 + 160, r = rand(i + 2) * 6.283; if (a > 0) at(500 + Math.cos(r) * d, 590 + Math.sin(r) * d + a * a * 200, () => { slab(-30, -30, 60, 60, 11, "#e6ebf8", 8); ctx.fillStyle = K; ctx.font = "800 34px Geist"; ctx.textAlign = "center"; ctx.fillText("FOODNOW"[i % 7], 0, 12); }, 1, a * 9 * (i % 2 ? 1 : -1)); }
          const k = spring(t, 1.86, 10, 0.4), yell = 1 + Math.sin(t * 38) * 0.02;
          at(500, 600, () => {
            // Arms with claws.
            for (const s of [-1, 1]) at(s * 300, -40, () => { ctx.scale(s, 1); path(() => { ctx.moveTo(-70, 120); ctx.quadraticCurveTo(60, 60, 50, -110); ctx.lineTo(150, -120); ctx.quadraticCurveTo(190, 120, -10, 230); }, FUR); for (let i = 0; i < 3; i++) poly([[48 + i * 34, -108], [60 + i * 36, -188 - (i === 1 ? 18 : 0)], [84 + i * 34, -110]], "#fff", 8); }, 1, s * (0.1 + Math.sin(t * 20 + s) * 0.08));
            const spikes = []; for (let i = 0; i < 52; i++) { const a = (i / 52) * 6.283, r = (i % 2 ? 300 : 352 + (rand(i + jig) - 0.5) * 30); spikes.push([Math.cos(a) * r * 1.06, Math.sin(a) * r]); }
            poly(spikes, FUR, 12);
            for (let i = 0; i < 9; i++) { const x = -210 + rand(i + 1) * 420, y = -240 + rand(i + 8) * 110; curve([[x, y], [x + 8, y + 12], [x + 10, y + 22], [x + 2, y + 34]], 8, "#5a25b5"); }
            at(206, -226, () => slab(-44, -14, 88, 28, 9, YELLOW, 8), 1, 0.6);
            for (const s of [-1, 1]) { oval(s * 104, -116, 72, 76, "#fff"); oval(s * 84, -104, 17, 19, K, 0); poly([[s * 12, -128], [s * 196, -226], [s * 206, -186], [s * 24, -94]], "#5a25b5", 9); }
            path(() => { ctx.moveTo(-218, 8); ctx.quadraticCurveTo(0, 46, 218, 8); ctx.quadraticCurveTo(212, 254, 0, 256); ctx.quadraticCurveTo(-212, 254, -218, 8); }, "#5c0f1c");
            ctx.save(); ctx.clip();
            oval(0, 236 + Math.sin(t * 30) * 8, 120, 74, "#ff6f7d", 8);
            for (let i = 0; i < 8; i++) { const x = -210 + i * 60; poly([[x - 32, 0], [x + 32, 0], [x, 86]], "#fff", 8); if (i % 2) poly([[x - 28, 272], [x + 28, 272], [x, 204]], "#fff", 8); }
            ctx.restore();
          }, k * yell * 0.93, (rand(jig) - 0.5) * 0.04);
          loud("RAAAARGH!", 505, 140, 134, YELLOW, { grow: 0.015, n: Math.floor((t - 1.95) * 26), shake: 10, turn: -0.05 });
          tell("MIA WAS NOT MIA.", 965, 890, 2.45, true);
        },
        // 3. The food.
        () => {
          ctx.fillStyle = YELLOW;
          ctx.fillRect(0, 0, PW, PH);
          rays(500, 560, "#ffe98c", 16, t * 0.12);
          screen("warm", 0, 0, PW, PH);
          const land = spring(t, 3.68, 10, 0.34), lift = ease.soft(span(t, 4.1, 5.3));
          steam(520, 560, 1.05, 4);
          at(0, (1 - land) * -700, () => {
            bowl(500, 600, 1.16);
            // Chopsticks pull the noodles up.
            const hx = 372, hy = mix(560, 236, lift);
            noodles(5, (i) => { const x = hx - 62 + i * 31, s = Math.sin(t * 9 + i) * 9; ctx.moveTo(x, hy); ctx.bezierCurveTo(x + s, mix(600, 380, lift), x - s, mix(600, 480, lift), x + (i - 2) * 9, 600); });
            for (const s of [0, 1]) at(hx - 100, hy - 12 + s * 42, () => slab(0, -11, 760, 22, 9, s ? "#8d4a25" : "#a85b30", 8), 1, -0.3 - s * 0.05);
            for (let i = 0; i < 4; i++) { const a = (t * 1.6 + i * 0.25) % 1; oval(hx - 50 + i * 36, hy + 130 + a * 210, 7, 12 * (1 - a * 0.4), "#e2702a", 5); }
          });
          loud("SLUUURP!", 560, 812, 136, "#fff", { n: Math.floor((t - 4.25) * 16), turn: -0.07, grow: 0.02 });
          tell("THEN, NOODLES.", 34, 92, 3.95);
        },
        // 4. Mia is back.
        () => {
          ctx.fillStyle = "#8fe3d4";
          ctx.fillRect(0, 0, PW, PH);
          rays(430, 500, "#b9f2e6", 14, 0.2 + t * 0.1);
          screen("light", 0, 0, PW, PH);
          // What is left of the desk.
          at(140, 900, () => slab(-300, -40, 520, 190, 0, "#b56a3a"), 1, 0.2);
          at(900, 880, () => slab(-240, -40, 520, 230, 0, "#b56a3a"), 1, -0.24);
          laptop(838, 800, 0.84, -0.26, true);
          const pop = spring(t, 5.56, 10, 0.4);
          at(420, 480, () => mia(0, Math.sin(t * 6) * 5, 1), pop);
          at(420, 756, () => { bowl(0, 0, 0.6, false); for (const s of [-1, 1]) oval(s * 196, 52, 40, 32, SKIN, 9, s * 0.5); }, pop);
          for (const i of [0, 1, 2, 3, 5]) { const a = i * 1.05 + 0.3, r = 340 + (i % 2) * 40, k = spring(t, 5.75 + i * 0.05, 12, 0.4) * (0.85 + Math.sin(t * 7 + i) * 0.15); at(420 + Math.cos(a) * r, 430 + Math.sin(a) * r * 0.86, () => poly([[0, -38], [9, -9], [38, 0], [9, 9], [0, 38], [-9, 9], [-38, 0], [-9, -9]], i % 2 ? YELLOW : "#fff", 7), k); }
          tell("OH. HI, MIA.", 34, 92, 5.7);
          const b = spring(t, 6.15, 11, 0.32);
          at(748, 300, () => {
            path(() => { ctx.ellipse(0, 0, 212, 118, 0, 2.5, 2.2 + 6.283); ctx.lineTo(-190, 150); ctx.closePath(); }, "#fff", 9);
            ctx.fillStyle = K; ctx.textAlign = "center"; ctx.font = "800 54px Geist"; ctx.letterSpacing = "-1px"; ctx.fillText("Sorry about", 0, -8); ctx.fillText("the desk.", 0, 52);
          }, b);
        },
      ];

      const s = tall ? 1.02 : 1.07, mid = tall ? 880 : 540;
      const spot = (i) => ({ x: (i % 2) * (PW + GAP) + PW / 2, y: Math.floor(i / 2) * (PH + GAP) + PH / 2, s });
      let cam = spot(0);
      const to = (next, k) => { cam = { x: mix(cam.x, next.x, k), y: mix(cam.y, next.y, k), s: mix(cam.s, next.s, k) }; };
      for (const i of [1, 2, 3]) to(spot(i), move(t, SHOW[i][0] - 0.13, SHOW[i][0] + 0.2, ease.inOut));
      cam.s *= 1 + 0.03 * ((t - (SHOW.findLast(([a]) => t >= a)?.[0] ?? 0)) / 1.8) * (t < 7.3 ? 1 : 0);
      to({ x: PW + GAP / 2, y: PH + GAP / 2, s: tall ? 0.485 : 0.495 }, move(t, 7.3, 7.75, ease.inOut));
      const angry = t > 1.95 && t < 3.55 ? 9 : 0, end = move(t, 8.35, 8.75, ease.inOut);

      // The end card waits behind the page.
      ctx.fillStyle = YELLOW;
      ctx.fillRect(0, 0, W, H);
      if (end > 0) {
        const by = tall ? 1060 : 700;
        rays(cx, by, "#ffe06a", 18, t * 0.14, 2400);
        screen("warm", 0, 0, W, H);
        const k = spring(t, 8.6, 8, 0.34);
        steam(cx, by - 40, tall ? 1.1 : 0.72);
        bowl(cx, by, (tall ? 1.12 : 0.76) * k);
        loud("Grumble", cx, tall ? 480 : 220, tall ? 206 : 270, RED, { n: Math.floor((t - 8.6) * 22), turn: -0.045, edge: 0.15 });
        const w = tall ? 800 : 690;
        at(cx, tall ? 700 : 424, () => { ctx.fillStyle = K; ctx.fillRect(-w / 2, -52, w, 104); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = `800 ${tall ? 76 : 64}px Geist`; ctx.letterSpacing = "-2px"; ctx.fillText("Noodles till 3 a.m.", 0, tall ? 26 : 22); }, spring(t, 9.15, 10, 0.3), -0.02);
      }
      if (end < 1) {
        ctx.save();
        ctx.translate(0, -end * H * 1.5);
        ctx.rotate(-end * 0.12);
        ctx.fillStyle = RED;
        ctx.fillRect(-W, -H, W * 3, H * 2.12);
        ctx.translate(cx + (rand(jig) - 0.5) * angry, mid + (rand(jig + 9) - 0.5) * angry);
        ctx.scale(cam.s, cam.s);
        ctx.translate(-cam.x, -cam.y);
        screen("red", -1600, -1600, 5400, 5400);
        ctx.fillStyle = K;
        ctx.fillRect(-44, -44, PW * 2 + GAP + 120, PH * 2 + GAP + 120);
        slab(-64, -64, PW * 2 + GAP + 128, PH * 2 + GAP + 128, 0, PAPER, 10);
        PANELS.forEach((draw, i) => {
          const x = (i % 2) * (PW + GAP), y = Math.floor(i / 2) * (PH + GAP);
          // A drawing is empty until the camera comes, and it stays still after the camera leaves.
          const open = move(t, SHOW[i][0] - 0.16, SHOW[i][0] + 0.1);
          ctx.save();
          ctx.translate(x, y);
          ctx.beginPath();
          ctx.rect(0, 0, PW, PH);
          ctx.fillStyle = "#fffdf6";
          ctx.fill();
          ctx.clip();
          if (i === 0 || open > 0) { const keep = t; t = clamp(t, SHOW[i][0], i === 3 ? 99 : SHOW[i][1] + 0.1); ctx.globalAlpha = i ? open : 1; draw(); ctx.globalAlpha = 1; t = keep; }
          ctx.restore();
          ctx.strokeStyle = K;
          ctx.lineWidth = 14;
          ctx.strokeRect(x, y, PW, PH);
        });
        ctx.restore();
      }
      signoff(ctx, env, t, 9.8, K);
    };
  },
  music: (m) => {
    // A walking bass and brushes, then a monster, then a very happy slurp.
    const sec = (s) => (s * 130) / 60;
    m.every(0, sec(1.7), 1, (b, i) => { m.bass(b, [40, 43, 45, 46][i % 4], 0.5, 0.9); m.brush(b + 0.5, 0.9); });
    m.every(0.5, sec(1.7), 1, (b) => m.snap(b, 0.6));
    [0.75, 1.05, 1.35].forEach((s, i) => { m.bass(sec(s), 27 + i, 0.5, 1); m.bass(sec(s) + 0.12, 26 + i, 0.5, 0.9); });
    m.whoosh(sec(1.75), 0.9, 0.3);
    m.boom(sec(1.88), 1);
    m.every(sec(1.9), sec(3.5), 0.5, (b, i) => { m.kick(b, 1); m.bass(b, [28, 29, 28, 34][i % 4], 0.4, 1); if (i % 2) m.clap(b, 1); m.hat(b + 0.25, 0.9); });
    m.pad(sec(1.9), [40, 46, 52, 55], 3.4, 0.9, 2200);
    m.every(sec(2), sec(3.5), 0.25, (b, i) => m.click(b, 0.3 + rand(i) * 0.6));
    m.whoosh(sec(3.6), 0.9, 0.3);
    m.wood(sec(3.84), 48, 1.2);
    m.every(sec(3.9), sec(7.3), 1, (b, i) => { m.kick(b, 0.7); m.bass(b, [45, 50, 43, 48][i % 4], 0.5, 0.9); m.snap(b + 0.5, 0.8); m.brush(b, 0.7); });
    m.every(sec(3.9), sec(7.3), 0.5, (b, i) => m.pluck(b, [69, 72, 76, 74, 72, 69, 67, 72][i % 8], i % 2 ? 0.5 : 0.9, 0.18));
    for (let i = 0; i < 9; i++) m.pop(sec(4.3) + i * 0.17, 0.5 + i * 0.05, 62 + i * 2);
    m.whoosh(sec(5.45), 0.7, 0.3);
    m.roll(sec(5.62), [72, 76, 79, 84], "bell", 0.9, 0.12);
    m.pop(sec(6.17), 1, 76);
    m.paper(sec(7.4), 1, 0.3);
    m.every(sec(7.45), sec(8.4), 0.25, (b, i) => m.snap(b, 0.25 + i * 0.07));
    m.whoosh(sec(8.5), 1, 0.4);
    m.boom(sec(8.7), 0.8);
    m.every(sec(8.7), 24.5, 1, (b, i) => { m.kick(b, 0.9); m.bass(b, [45, 50, 43, 48][i % 4], 0.5, 1); m.brush(b + 0.5, 0.8); if (i % 2) m.clap(b, 0.7); });
    m.every(sec(8.7), 24.5, 0.5, (b, i) => m.pluck(b, [69, 72, 76, 81, 79, 76, 72, 74][i % 8], i % 2 ? 0.55 : 1, 0.2));
    m.pad(sec(8.7), [57, 60, 64, 69], 6, 0.5, 1500);
    m.roll(24.6, [57, 64, 69, 72, 76], "pluck", 1, 0.03);
    m.bass(24.6, 45, 1);
  },
};
