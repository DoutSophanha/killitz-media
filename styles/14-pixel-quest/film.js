// Pixel Quest: a tiny old video game where you play the customer. Sample: Killitz Media itself.
import { clamp, ease, mark, mix, move, rand, signoff, span } from "../../kit/util.js";

// Sixteen colors, like an old console. Our violet is the hero's color.
const C = { ".": null, k: "#120b26", v: "#6e3ff3", V: "#a98bff", w: "#ffffff", p: "#ff7ab8", o: "#ffb02e", r: "#ff4d5e", g: "#3ddc97", b: "#3fb8ff", d: "#2a1a5e", m: "#4a2fb0", s: "#f3b58b", h: "#3b1f2b", l: "#e9e4ff", y: "#ffe66b", t: "#8b5a3c" };

const HERO = [
  ["...hhhhh....", "..hhhhhhh...", "..hhhssss...", "..hhskssk...", "..hsssssss..", "...sssss....", "..vvvvvv....", ".Vvvvvvvs...", "VVsvvvvss...", "VV.vvvvv....", "V..kkkkk....", "...kk.kk....", "..kk...kk...", "..ww...ww..."],
  ["...hhhhh....", "..hhhhhhh...", "..hhhssss...", "..hhskssk...", "..hsssssss..", "...sssss....", "..vvvvvv....", "VVvvvvvs....", "VVvsvvvs....", ".V.vvvvv....", "...kkkkk....", "....kkk.....", "....kkk.....", "....www....."],
  // Jumping, and holding something up.
  ["...hhhhh..s.", "..hhhhhhh.s.", "..hhhssss.v.", "..hhskssk.v.", "..hsssssssv.", "...sssss.vv.", "..vvvvvvvv..", ".VvvvvvvV...", "VVsvvvvv....", "VV.vvvvv....", "V..kkkkkk...", "..kkk..kkk..", ".ww.....ww..", "............"],
];
const ITEMS = {
  idea: ["..yyyy..", ".yywwyy.", "yywwyyyy", "yywyyyyy", "yyyyyyyy", ".yyyyyy.", "..yyyy..", "..oooo..", "..kkkk..", "...oo..."],
  story: ["bbbb.bbbb", "bwwwbwwwb", "bwkwbwkwb", "bwwwbwwwb", "bwkkbkkwb", "bwwwbwwwb", "bwwwbwwwb", "bbbbbbbbb", "...bbb..."],
  sound: ["...ppppp", "...ppppp", "...p...p", "...p...p", "...p...p", ".ppp.ppp", "pppppppp", "pppp.ppp", ".pp...p."],
};
const CUP = [".l.l.l..", "l.l.l...", "........", "wwwwww..", "wwwwwwww", "wwwwww.w", "wwwwwwww", ".wwww..."];

/** A 5 x 7 alphabet, one number for each row. */
const LETTERS = {
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30], C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30], E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16], G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17], I: [14, 4, 4, 4, 4, 4, 14], K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31], M: [17, 27, 21, 21, 17, 17, 17], N: [17, 25, 21, 19, 17, 17, 17], O: [14, 17, 17, 17, 17, 17, 14], P: [30, 17, 17, 30, 16, 16, 16], R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4], U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4], W: [17, 17, 17, 21, 21, 27, 17], Y: [17, 17, 10, 4, 4, 4, 4], ".": [0, 0, 0, 0, 0, 0, 4], "!": [4, 4, 4, 4, 4, 0, 4], "1": [4, 12, 4, 4, 4, 4, 14], "+": [0, 4, 4, 31, 4, 4, 0], "'": [4, 4, 0, 0, 0, 0, 0],
};

export default {
  seconds: 12,
  bpm: 140,
  poster: 7.7,
  grain: 0,
  make: (env) => {
    const { W, H, tall } = env, P = 5, w = W / P, h = H / P;
    const small = Object.assign(document.createElement("canvas"), { width: w, height: h }), g = small.getContext("2d");
    const ground = tall ? 262 : 166, heroX = tall ? 62 : 118;
    const px = (x, y, a, b, c) => { g.fillStyle = C[c] ?? c; g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); };
    const sprite = (rows, x, y, k = 1, only) => rows.forEach((row, j) => [...row].forEach((c, i) => c !== "." && px(x + i * k, y + j * k, k, k, only ?? c)));
    const wide = (text, k) => text.length * 6 * k - k;
    /** Text from the alphabet above. `n` is how many letters are on the screen so far. */
    const type = (text, cxx, y, k, color, back, n = 99) => text.split("\n").forEach((line, row) => {
      const x0 = Math.round(cxx - wide(line, k) / 2), before = text.split("\n").slice(0, row).join("").length;
      [...line].slice(0, Math.max(0, n - before)).forEach((ch, i) => LETTERS[ch]?.forEach((bits, j) => { for (let b = 0; b < 5; b++) if (bits & (16 >> b)) { const x = x0 + (i * 6 + b) * k, yy = y + row * 10 * k + j * k; if (back) px(x + k, yy + k, k, k, back); px(x, yy, k, k, color); } }));
    });
    // The Killitz logo, turned into large pixels once.
    const logo = (n) => {
      const c = Object.assign(document.createElement("canvas"), { width: n, height: n }), x = c.getContext("2d");
      mark(x, n / 2, n / 2, n, "#fff", true);
      const d = x.getImageData(0, 0, n, n).data;
      return Array.from({ length: n }, (_, j) => Array.from({ length: n }, (_, i) => d[(j * n + i) * 4 + 3] > 118));
    };
    const STAR = logo(13), BIG = logo(tall ? 92 : 84);
    const putLogo = (map, x, y, k, color) => map.forEach((row, j) => row.forEach((on, i) => on && px(x + i * k, y + j * k, k, k, color)));

    // Seconds when the hero takes each item, and when the clock arrives.
    const TAKE = [1.75, 3.0, 4.25], BOSS = 5.0, GIVE = 6.35, WIN = 7.45;
    const speed = 92, walked = (t) => speed * Math.min(t, 5.45);

    return (ctx, time) => {
      // The game runs at 30 pictures per second, so it never looks too smooth.
      const t = Math.floor(time * 30 + 0.001) / 30, far = walked(t), got = TAKE.map((a) => t >= a);
      const wash = TAKE.map((a) => span(t, a, a + 0.45));
      g.clearRect(0, 0, w, h);
      px(0, 0, w, h, "w");

      // 1. The idea brings the sky. Color spreads from the hero in big blocks.
      const spread = (k, draw) => {
        if (k <= 0) return;
        g.save();
        if (k < 1) {
          g.beginPath();
          const r = ease.soft(k) * Math.hypot(w, h);
          for (let y = 0; y < h; y += 8) { const q = r * r - (y - ground + 20) ** 2; if (q > 0) { const a = Math.round(Math.sqrt(q) / 8) * 8; g.rect(heroX - a, y, a * 2, 8); } }
          g.clip();
        }
        draw();
        g.restore();
      };
      spread(wash[0], () => {
        ["#1b1147", "#2a1a5e", "#3f2590", "#5b36c9", "#8557ea", "#c07af0", "#ff9ecb", "#ffc7a8"].forEach((c, i, all) => {
          const y = (ground * i) / all.length, a = ground / all.length;
          px(0, y, w, a + 1, c);
          // Checkered rows between two colors.
          if (i) for (let x = 0; x < w; x += 2) { px(x, y - 1, 1, 1, c); px(x + 1, y - 2, 1, 1, c); }
        });
        for (let i = 0; i < 46; i++) { const on = Math.sin(t * 5 + i * 2) > -0.4; if (on) px((rand(i) * w * 1.4 - far * 0.04 + w * 2) % (w * 1.4), rand(i + 0.4) * ground * 0.55, 1, 1, i % 4 ? "l" : "y"); }
        const mx = w * 0.76, my = tall ? 70 : 34;
        for (let y = -13; y <= 13; y++) { const a = Math.floor(Math.sqrt(182 - y * y)); px(mx - a, my + y, a * 2 + 1, 1, "y"); }
        px(mx - 5, my - 5, 4, 4, "o"); px(mx + 4, my + 3, 3, 3, "o"); px(mx - 2, my + 7, 2, 2, "o");
      });
      // 2. The story brings a place.
      spread(wash[1], () => {
        for (let x = 0; x < w; x += 2) { const q = x + far * 0.18, y = 44 + Math.sin(q * 0.021) * 15 + Math.sin(q * 0.05) * 7; px(x, ground - y, 2, y, "m"); }
        for (let i = Math.floor((far * 0.42) / 34) - 1; i < (far * 0.42 + w) / 34 + 1; i++) {
          const x = i * 34 - far * 0.42, a = 26 + rand(i + 3) * 46;
          px(x, ground - a, 29, a, "d");
          px(x, ground - a, 29, 2, "v");
          for (let yy = 6; yy < a - 5; yy += 8) for (let xx = 4; xx < 25; xx += 7) if (rand(i * 9 + xx + yy) > 0.42) px(x + xx, ground - a + yy, 3, 4, rand(i + xx * yy) > 0.5 ? "y" : "o");
        }
      });
      // The ground. It is only a line until there is a story.
      if (wash[1] > 0) spread(wash[1], () => {
        px(0, ground, w, h - ground, "k");
        for (let x = -((far) % 16); x < w; x += 16) { px(x, ground, 15, 5, "g"); px(x, ground + 5, 15, 2, "#1d8f6a"); for (let y = ground + 9; y < h; y += 9) px(x + ((y - ground) % 2 ? 0 : 8), y, 14, 7, "#22164d"); }
      });
      if (wash[1] < 1) { const c = got[0] ? "k" : "#b9b1d6"; if (wash[1] <= 0) { px(0, ground, w, 2, c); for (let x = -(far % 24); x < w; x += 24) px(x, ground + 7, 11, 1, c); } }
      // 3. Sound makes the ground dance.
      if (got[2] && t < 9) for (let i = 0; i < w / 12; i++) { const a = Math.max(0, Math.sin(t * 14.66 + i * 0.9)) * 12 * clamp((t - TAKE[2]) * 3) * (1 - span(t, 7.2, 7.8)); for (let y = 0; y < a; y += 4) px(i * 12 + 2, ground - 4 - y, 8, 3, ["p", "o", "y"][Math.min(2, Math.floor(y / 4))]); }

      // The items float, and turn into a small shower when the hero takes them.
      Object.entries(ITEMS).forEach(([name, rows], i) => {
        const x = heroX + 2 + (TAKE[i] - t) * speed, y = ground - 47 + Math.round(Math.sin(t * 6 + i) * 2);
        if (!got[i] && x < w + 20) { sprite(rows, x, y, 2); }
        const k = span(t, TAKE[i], TAKE[i] + 0.55);
        if (k > 0 && k < 1) {
          for (let n = 0; n < 16; n++) { const a = (n / 16) * 6.283, r = ease.soft(k) * (26 + (n % 3) * 12); px(heroX + 9 + Math.cos(a) * r, ground - 38 + Math.sin(a) * r + k * k * 14, k < 0.6 ? 3 : 2, k < 0.6 ? 3 : 2, ["y", "p", "b", "w"][n % 4]); }
        }
        if (t >= TAKE[i] && t < TAKE[i] + 1.0) type(`+${name === "idea" ? "IDEA" : name.toUpperCase()}`, heroX + 12, ground - 80 - ease.soft(span(t, TAKE[i], TAKE[i] + 0.5)) * 18, 2, "w", "k");
      });

      // The deadline: a big angry clock. The hero does not fight it.
      const calm = span(t, GIVE + 0.35, GIVE + 0.6), bx = mix(w + 60, tall ? w - 52 : w - 104, ease.soft(span(t, BOSS, BOSS + 0.5))), R = tall ? 42 : 44;
      if (t > BOSS && t < WIN + 0.5) {
        const shake = calm < 1 ? Math.round(Math.sin(t * 50) * 1.4) : 0, by = ground - R - 8 + (calm < 1 ? -Math.abs(Math.sin(t * 9)) * 7 : 0);
        const disk = (r, c, dx = 0, dy = 0) => { for (let y = -r; y <= r; y++) { const a = Math.floor(Math.sqrt(r * r - y * y)); px(bx + shake + dx - a, by + dy + y, a * 2 + 1, 1, c); } };
        for (const s of [-1, 1]) { disk(11, "k", s * 27, -R + 3); disk(9, calm >= 1 ? "g" : "r", s * 27, -R + 3); px(bx + shake + s * 20 - 4, by + R - 3, 9, 11, "k"); }
        disk(R, "k"); disk(R - 2, calm >= 1 ? "g" : "r"); disk(R - 7, "w");
        for (let i = 0; i < 12; i++) px(bx + shake + Math.cos(i * 0.5236) * (R - 12) - 1, by + Math.sin(i * 0.5236) * (R - 12) - 1, 3, 3, "k");
        // Eyes, brows and mouth.
        for (const s of [-1, 1]) {
          if (calm >= 1) { px(bx + s * 12 - 5, by - 7, 2, 3, "k"); px(bx + s * 12 - 3, by - 9, 5, 2, "k"); px(bx + s * 12 + 2, by - 7, 2, 3, "k"); px(bx + s * 20 - 3, by + 3, 6, 3, "p"); }
          else { px(bx + shake + s * 12 - 3, by - 8, 7, 8, "k"); px(bx + shake + s * 12 - 3 - (s > 0 ? 0 : -3), by - 7, 3, 3, "w"); for (let i = 0; i < 5; i++) px(bx + shake + s * (6 + i * 3) - 1, by - 13 - i * 1.4, 4, 3, "k"); }
        }
        if (calm >= 1) { px(bx - 9, by + 8, 3, 3, "k"); px(bx - 6, by + 11, 13, 3, "k"); px(bx + 7, by + 8, 3, 3, "k"); }
        else { px(bx + shake - 11, by + 8, 23, 10, "k"); for (let i = 0; i < 4; i++) px(bx + shake - 9 + i * 5, by + 8, 3, 3, "w"); }
      }

      // The hero.
      const running = t < 5.45, hit = TAKE.find((a) => Math.abs(t - a) < 0.34), up = hit ? Math.sin(((t - hit + 0.34) / 0.68) * 3.14) * 30 : 0;
      const win = t > WIN - 0.55, hop = win ? Math.abs(Math.sin((t - WIN + 0.55) * 5.6)) * 20 : 0;
      const pose = up > 2 || win || (t > GIVE - 0.3 && t < GIVE + 0.3) ? 2 : running ? Math.floor(t * 10) % 2 : 1, hk = 3;
      if (t < 8.1) {
        sprite(HERO[pose], heroX - 9, ground - 14 * hk + (pose === 2 ? 2 : 0) - up - hop, hk);
        if (running && !up && Math.floor(t * 10) % 2) { px(heroX - 15, ground - 4, 3, 3, got[1] ? "l" : "#b9b1d6"); px(heroX - 21, ground - 7, 2, 2, got[1] ? "l" : "#b9b1d6"); }
      }
      // A cup of coffee flies to the clock.
      const fly = span(t, GIVE, GIVE + 0.4);
      if (t > GIVE - 0.55 && t < WIN - 0.1) sprite(CUP, mix(heroX + 18, bx - R - 4, fly), ground - 58 - Math.sin(fly * 3.14) * 26 + fly * 24, 2);
      // Words, in a box at the top.
      const say = (text, from, to) => {
        if (t < from || t > to) return;
        const k = 2, lines = text.split("\n"), bw = Math.max(...lines.map((l) => wide(l, k))) + 20, bh = lines.length * 10 * k + 12, y = tall ? 92 : 14;
        px(w / 2 - bw / 2 - 2, y - 2, bw + 4, bh + 4, "k"); px(w / 2 - bw / 2, y, bw, bh, "w"); px(w / 2 - bw / 2 + 2, y + 2, bw - 4, bh - 4, "k");
        type(text, w / 2, y + 9, k, "w", null, Math.floor((t - from) * 42));
      };
      say(tall ? "EVERY AD STARTS\nEMPTY." : "EVERY AD STARTS EMPTY.", 0.2, 1.95);
      say(tall ? "THEN YOU\nPICK THINGS UP." : "THEN YOU PICK THINGS UP.", 2.2, 4.75);
      say(tall ? "OH NO.\nTHE DEADLINE!" : "OH NO. THE DEADLINE!", 5.1, 6.45);
      say(tall ? "IT ONLY WANTED\nCOFFEE." : "IT ONLY WANTED COFFEE.", 6.6, 8.3);

      // The clock says thank you with a star: our logo.
      const star = span(t, WIN - 0.45, WIN), zoom = ease.in(span(t, WIN + 0.1, WIN + 0.75));
      if (t > WIN - 0.45 && t < WIN + 0.8) {
        const k = 2 + Math.round(zoom * 70), x = mix(bx, w / 2, ease.soft(star)), y = mix(ground - 80, tall ? 160 : 72, ease.soft(star)) - Math.sin(star * 3.14) * 20;
        if (zoom < 0.4) for (let i = 0; i < 8; i++) { const a = i * 0.785 + t * 2, r = 24 + Math.sin(t * 20) * 3; px(x + Math.cos(a) * r, y + Math.sin(a) * r, 2, 2, "y"); }
        putLogo(STAR, x - 6.5 * k, y - 6.5 * k, k, zoom > 0.05 ? "v" : "y");
      }

      // The end: violet fills the screen, and the logo builds itself from pixels.
      const end = span(t, WIN + 0.55, WIN + 0.85);
      if (end > 0) {
        for (let y = 0; y < h; y += 12) for (let x = 0; x < w; x += 12) if (rand(x * 1.7 + y * 3.1) < end * 1.01) px(x, y, 12, 12, "#5a2ee0");
        if (end >= 1) {
          px(0, 0, w, h, "#5a2ee0");
          for (let i = 0; i < 60; i++) { const y = (rand(i) * h - t * (8 + rand(i + 2) * 22) + h * 9) % h; px(rand(i + 0.3) * w, y, i % 5 ? 1 : 2, i % 5 ? 1 : 2, i % 3 ? "#7b55f5" : "V"); }
          const n = BIG.length, x0 = Math.round(w / 2 - n / 2), y0 = tall ? 72 : 12;
          BIG.forEach((row, j) => row.forEach((on, i) => {
            if (!on) return;
            const cellAt = WIN + 0.85 + rand(Math.floor(i / 6) * 7 + Math.floor(j / 6) * 31) * 0.5, k = span(t, cellAt, cellAt + 0.2);
            if (k > 0) px(x0 + i, y0 + j - (1 - ease.soft(k)) * 40, 1, 1, k < 1 ? "y" : "w");
          }));
          type(tall ? "MAKE YOUR\nAD" : "MAKE YOUR AD", w / 2, tall ? 184 : 112, tall ? 3 : 4, "w", "#35139c", Math.floor((t - 9.0) * 20));
          if (t > 9.8 && Math.floor((t - 9.8) * 2.3) % 2 === 0) type("PRESS START", w / 2, tall ? 250 : 155, 2, "y", "#35139c");
        }
      }
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, W, H);
      signoff(ctx, env, time, 9.9, "#ffffff");
    };
  },
  music: (m) => {
    // A small game console: short notes, a jumping bass, and a prize sound for every item.
    const sec = (s) => (s * 140) / 60, roots = [45, 41, 48, 43];
    const arp = [[69, 72, 76, 81], [65, 69, 72, 77], [67, 72, 76, 79], [67, 71, 74, 79]];
    m.every(0, sec(5), 0.5, (b, i) => m.pluck(b, arp[Math.floor(b / 3) % 4][i % 4], b < sec(1.75) ? 0.45 : 0.75, 0.1));
    m.every(sec(1.75), sec(5), 1, (b) => { m.kick(b, 0.8); m.hat(b + 0.5, 0.6); });
    m.every(sec(1.75), sec(5), 0.5, (b, i) => m.bass(b, roots[Math.floor(b / 3) % 4] - 12 + (i % 2) * 12, 0.25, 0.8));
    m.every(sec(3), sec(5), 2, (b) => m.clap(b + 1, 0.6));
    [1.75, 3, 4.25].forEach((s, i) => { m.pop(sec(s) - 0.7, 0.7, 66); m.roll(sec(s), [76, 81, 88].map((n) => n + i * 2), "pluck", 1.1, 0.14); m.bell(sec(s), 88 + i * 2, 0.5, 0.5); });
    // The clock arrives.
    m.boom(sec(5.05), 0.8);
    m.every(sec(5.1), sec(6.35), 0.5, (b, i) => { m.click(b, i % 2 ? 0.6 : 1); m.bass(b, i % 2 ? 34 : 33, 0.3, 1); });
    m.whoosh(sec(6.5), 0.6, 0.4);
    m.pop(sec(6.72), 1, 79);
    m.roll(sec(6.75), [72, 76, 79, 84], "pluck", 0.9, 0.16);
    m.rise(sec(7.2), sec(8.2), 0.8);
    // The end.
    const e = sec(8.25);
    m.boom(e, 0.9);
    m.every(e, 26.5, 1, (b, i) => { m.kick(b, 0.9); m.hat(b + 0.5, 0.6); if (i % 2) m.clap(b, 0.6); });
    m.every(e, 27, 0.5, (b, i) => { m.bass(b, [41, 43, 48][Math.floor((b - e) / 3) % 3] - 12 + (i % 2) * 12, 0.25, 0.8); m.pluck(b, [[69, 72, 77, 81], [71, 74, 79, 83], [72, 76, 79, 84]][Math.floor((b - e) / 3) % 3][i % 4], 0.8, 0.12); });
    m.pad(e, [53, 60, 65, 69], 3, 0.6, 1800);
    m.pad(e + 3, [55, 62, 67, 71], 3, 0.6, 1800);
    m.pad(e + 6, [48, 60, 64, 67], 2.5, 0.7, 1800);
    m.roll(sec(9.9), [84, 88, 91, 96], "bell", 0.7, 0.16);
    m.roll(26.9, [60, 64, 67, 72], "pluck", 1, 0.02);
  },
};
