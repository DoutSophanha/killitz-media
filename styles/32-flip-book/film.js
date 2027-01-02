// Flip Book: a pencil drawing that comes to life page by page, and then runs off the paper. Sample: Strollo, a made-up walking app.
import { clamp, ease, mix, rand, signoff, span, spring, words } from "../../kit/util.js";
import { grain, overlay } from "../../kit/paper.js";

const INK = "#2b2a33", DESK = "#ffc83d", CORAL = "#ff5a45", BLUE = "#9fc9ea", PAGE = "#fffdf7", SPEED = 720;

export default {
  seconds: 15,
  bpm: 120,
  poster: 8.5,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env, paper = grain(W, H, 30, 1500);
    const PW = tall ? 920 : 1240, PHi = tall ? 1000 : 740, py = tall ? 790 : 446, gy = py + PHi / 2 - (tall ? 190 : 130), x0 = tall ? -130 : -160, S = tall ? 1.42 : 1.16;
    let seed = 0;

    /** One pencil line. It is drawn twice, and never in exactly the same place. */
    const pen = (q, pts, w = 7, color = INK, loose = 2.2) => {
      q.strokeStyle = color;
      q.lineCap = q.lineJoin = "round";
      for (let k = 0; k < 2; k++) {
        const p = pts.map(([x, y], i) => [x + (rand(seed + i * 7.1 + k * 31 + pts.length) - 0.5) * loose * 2, y + (rand(seed * 1.7 + i * 3.3 + k * 17) - 0.5) * loose * 2]);
        q.globalAlpha = k ? 0.5 : 0.92;
        q.lineWidth = k ? w * 0.45 : w;
        q.beginPath();
        q.moveTo(...p[0]);
        for (let i = 1; i < p.length - 1; i++) q.quadraticCurveTo(...p[i], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
        q.lineTo(...p.at(-1));
        q.stroke();
      }
      q.globalAlpha = 1;
    };
    /** A shape with color inside that does not quite reach the line, like a child's coloring. */
    const shape = (q, pts, fill, w = 6) => {
      if (fill) { q.fillStyle = fill; q.globalAlpha = 0.9; q.beginPath(); pts.forEach(([x, y], i) => q[i ? "lineTo" : "moveTo"](x + 4 + (rand(seed + i) - 0.5) * 3, y + 3)); q.closePath(); q.fill(); q.globalAlpha = 1; }
      for (let i = 0; i < pts.length; i++) pen(q, [pts[i], pts[(i + 1) % pts.length]], w, INK, 1.6);
    };
    const ring = (q, x, y, r, w = 6, color = INK, from = 0, to = 6.5) => pen(q, Array.from({ length: 16 }, (_, i) => { const a = mix(from, to, i / 15); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; }), w, color, 1.3);
    const joint = (a, b, l1, l2, side) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5) || 1, k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u = [dx / d, dy / d]; return [[a[0] + u[0] * k - u[1] * h * side, a[1] + u[1] * k + u[0] * h * side], [a[0] + u[0] * d, a[1] + u[1] * d]]; };
    const foot = (p, run) => { p = ((p % 1) + 1) % 1; const reach = mix(50, 88, run); return p < 0.5 ? [mix(reach, -reach, p * 2), 0] : [mix(-reach, reach, ease.inOut((p - 0.5) * 2)), -Math.sin((p - 0.5) * 2 * Math.PI) * mix(28, 78, run)]; };

    /** The walker. Everything is measured from the ground under the middle of the body. */
    const walker = (q, x, y, size, { step, run = 0, sit = 0, go = 1, cheer = 0 }) => {
      q.save();
      q.translate(x, y);
      q.scale(size, size);
      const bob = Math.abs(Math.sin(step * Math.PI * 2)) * mix(7, 20, run) * go;
      const hip = [mix(0, -14, sit), mix(-142 - bob, -74, sit)], lean = mix(mix(0.03, 0.26, run) * go, -0.24, sit), neck = [hip[0] + Math.sin(lean) * 96, hip[1] - Math.cos(lean) * 96], head = [neck[0] + Math.sin(lean) * 40 + 3, neck[1] - 42 + sit * 4];
      const swing = Math.sin(step * Math.PI * 2) * go, arm = mix(44, 62, run);
      const feet = [0, 0.5].map((o) => { const f = foot(step + o, run); return [mix(f[0] * go + (o ? 12 : -12) * (1 - go), 86 + o * 30, sit), f[1] * go * (1 - sit)]; });
      const hands = [1, -1].map((d) => { const a = [neck[0] + swing * arm * d + run * 20, neck[1] + mix(92, 52, run) - Math.abs(swing) * 14], b = [neck[0] + 62, neck[1] + 46], c = [neck[0] + d * 56, neck[1] - 82 + Math.sin(step * 12) * 6]; return a.map((v, i) => mix(mix(v, b[i], sit), c[i], cheer)); });
      const leg = (i) => { const [k, f] = joint(hip, feet[i], 76, 76, -1); pen(q, [hip, k, k, f], 15, i ? "#4a4858" : INK, 1.2); q.fillStyle = CORAL; q.beginPath(); q.ellipse(f[0] + 11, f[1] - 6, 21, 10, run * (f[1] < -6 ? 0.5 : 0), 0, 7); q.fill(); pen(q, [[f[0] - 9, f[1] + 2], [f[0] + 31, f[1] + 1]], 4); };
      const limb = (i) => { const [k, f] = joint([neck[0], neck[1] + 14], hands[i], 48, 48, cheer > 0.5 ? (i ? 1 : -1) : 1); pen(q, [[neck[0], neck[1] + 14], k, k, f], 11, i ? "#4a4858" : INK, 1.2); return f; };
      limb(1); leg(1); leg(0);
      // Shirt.
      q.fillStyle = CORAL;
      q.beginPath();
      q.moveTo(neck[0] - 19, neck[1] + 4); q.quadraticCurveTo(neck[0] + 2, neck[1] - 8, neck[0] + 21, neck[1] + 5); q.quadraticCurveTo(hip[0] + 30, mix(neck[1], hip[1], 0.6), hip[0] + 22, hip[1] + 10); q.lineTo(hip[0] - 22, hip[1] + 10); q.quadraticCurveTo(hip[0] - 24, mix(neck[1], hip[1], 0.5), neck[0] - 19, neck[1] + 4);
      q.fill();
      for (let i = 0; i < 6; i++) { const v = mix(neck[1] + 12, hip[1] + 2, i / 5), u = mix(neck[0], hip[0], i / 5); pen(q, [[u - 17, v + 5], [u + 18, v - 6]], 2.4, "#d83c2b", 1.5); }
      const hand = limb(0);
      if (sit > 0.3) { q.save(); q.translate(hand[0] + 8, hand[1] - 12); q.rotate(0.35); q.fillStyle = INK; q.fillRect(-7, -22, 13, 40); q.fillStyle = BLUE; q.fillRect(-10, -18, 4, 32); q.restore(); }
      // Head: a circle, a fringe, a tail that swings, one eye and a smile.
      const tail = Math.sin(step * Math.PI * 4 + 1) * mix(10, 24, run) * go;
      q.fillStyle = PAGE; q.beginPath(); q.arc(...head, 37, 0, 7); q.fill();
      for (let i = 0; i < 4; i++) pen(q, [[head[0] - 29, head[1] - 18], [head[0] - 58 - run * 18, head[1] - 20 + tail * 0.4 + i * 3], [head[0] - 72 - run * 34, head[1] + 16 - run * 28 + tail + i * 5]], 8, INK, 2);
      ring(q, ...head, 37, 6.5);
      for (let i = 0; i < 7; i++) pen(q, [[head[0] - 36 + i * 1, head[1] - 4 - i * 4], [head[0] - 18 + i * 3, head[1] - 31 - i * 1.4], [head[0] + 12 + i * 3, head[1] - 27 + i * 1.5]], 8, INK, 2);
      q.fillStyle = INK; q.beginPath(); q.arc(head[0] + 17, head[1] - 1, 4.4, 0, 7); q.fill();
      const happy = 1 - sit; pen(q, [[head[0] + 8, head[1] + 15 + (1 - happy) * 3], [head[0] + 18, head[1] + 15 + happy * 6], [head[0] + 29, head[1] + 12 + (1 - happy) * 3]], 4.5, INK, 0.8);
      q.restore();
    };
    /** A small dog that comes along. */
    const dog = (q, x, y, size, step, run) => {
      q.save(); q.translate(x, y); q.scale(size, size);
      const up = Math.abs(Math.sin(step * Math.PI * 2)) * (6 + run * 14);
      for (const [lx, o] of [[-34, 0], [-26, 0.5], [30, 0.5], [38, 0]]) { const f = foot(step * 1.0 + o, 0.2 * run); pen(q, [[lx, -36 - up], [lx + f[0] * 0.38, f[1] * 0.4 - 2]], 8); }
      q.fillStyle = "#fff"; q.beginPath(); q.ellipse(2, -48 - up, 48, 22, -0.05, 0, 7); q.fill();
      pen(q, Array.from({ length: 16 }, (_, i) => [2 + Math.cos(i * 0.43) * 48, -48 - up + Math.sin(i * 0.43) * 22]), 6, INK, 1.4);
      for (let i = 0; i < 5; i++) pen(q, [[-16 + i * 7, -64 - up], [-22 + i * 8, -38 - up]], 6, "#8a7f78", 2);
      pen(q, [[-44, -54 - up], [-64, -72 - up], [-62 + Math.sin(step * 25) * 12, -92 - up]], 7);
      q.fillStyle = "#fff"; q.beginPath(); q.arc(58, -74 - up, 21, 0, 7); q.fill();
      ring(q, 58, -74 - up, 21, 6); pen(q, [[72, -72 - up], [88, -68 - up], [70, -60 - up]], 6);
      pen(q, [[48, -92 - up], [34, -84 - up], [38, -62 - up], [48, -72 - up]], 8);
      q.fillStyle = INK; q.beginPath(); q.arc(63, -78 - up, 3.6, 0, 7); q.arc(88, -69 - up, 5, 0, 7); q.fill();
      pen(q, [[40, -58 - up], [56, -50 - up]], 6, CORAL);
      q.restore();
    };
    const house = (q, x, y, w, h, i) => { shape(q, [[x, y], [x, y - h], [x + w, y - h], [x + w, y]], i % 3 === 1 ? "#dcecf8" : null); shape(q, [[x - 14, y - h], [x + w / 2, y - h - w * 0.42], [x + w + 14, y - h]], i % 3 === 0 ? "#ffd9d2" : null); shape(q, [[x + w * 0.58, y], [x + w * 0.58, y - 62], [x + w * 0.82, y - 62], [x + w * 0.82, y]], i % 2 ? CORAL : null, 5); for (const u of [0.16, 0.6]) shape(q, [[x + w * u, y - h + 22], [x + w * (u + 0.22), y - h + 22], [x + w * (u + 0.22), y - h + 58], [x + w * u, y - h + 58]], BLUE, 4); };
    const tree = (q, x, y, r) => { pen(q, [[x, y], [x + 2, y - r * 1.3]], 8); pen(q, Array.from({ length: 22 }, (_, i) => { const a = i * 0.3, k = r * (1 + 0.1 * Math.sin(i * 2.6)); return [x + Math.cos(a) * k, y - r * 1.9 + Math.sin(a) * k]; }), 6); for (let i = 0; i < 4; i++) pen(q, [[x - r * 0.5 + i * 16, y - r * 1.5], [x - r * 0.2 + i * 16, y - r * 2.1]], 3, "#8b8a94"); };

    const pageAt = (t) => { const u = Math.max(0, t - 7.6), v = Math.max(0, t - (tall ? 7.98 : 7.86)), far = (q, a) => 0.5 * (SPEED / a) * Math.min(q, a) ** 2 + SPEED * Math.max(0, q - a); return [x0 + far(u, 0.8), far(v, tall ? 0.7 : 1)]; };
    const LEAP = tall ? 8.78 : 9.06;
    const sheet = Object.assign(document.createElement("canvas"), { width: PW, height: PHi }), sq = sheet.getContext("2d");
    let done = -1;

    return (ctx, time, sub) => {
      // Everything that is drawn by hand changes 12 times a second. Only the camera is smooth.
      const n = Math.floor(time * 12 + 1e-6), t = n / 12;
      seed = (n % 97) * 13.7;
      const [, pan] = pageAt(time), [wx] = pageAt(t);
      ctx.fillStyle = DESK;
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.translate(cx - pan, 0);

      // ---- The pad ----
      if (pan < W + PW) {
        ctx.save();
        ctx.translate(0, py);
        ctx.shadowColor = "rgba(140,80,0,.4)"; ctx.shadowBlur = 50; ctx.shadowOffsetY = 26;
        ctx.fillStyle = "#e9dfc8"; ctx.fillRect(-PW / 2, -PHi / 2, PW, PHi + 26);
        ctx.shadowColor = "transparent";
        for (let i = 8; i >= 0; i--) { ctx.fillStyle = i % 2 ? "#f6eedb" : "#ded2b6"; ctx.fillRect(-PW / 2 + rand(i + n) * 2, -PHi / 2, PW, PHi + i * 3); }
        if (done !== n) {
          done = n;
          const q = sq;
          q.setTransform(1, 0, 0, 1, 0, 0);
          q.fillStyle = PAGE; q.fillRect(0, 0, PW, PHi);
          q.translate(PW / 2, PHi / 2 - py);
          const act = t < 3 ? 0 : t < 6.2 ? 1 : 2, off = act === 1 ? (t - 3) * 250 : 800 + (t - 6.2) * 640;
          pen(q, Array.from({ length: 12 }, (_, i) => [-PW / 2 - 10 + (i * (PW + 20)) / 11, gy + (act === 2 ? Math.sin(i * 1.3 + off * 0.01) * 5 : 0)]), 6);
          if (act === 0) {
            const k = tall ? 1.3 : 1.05, sx = x0 - 20 * k, d = PW / 2 - 130 * k;
            // Sofa, lamp, window and the door that waits.
            shape(q, [[sx - 130 * k, gy - 12], [sx - 130 * k, gy - 185 * k], [sx - 84 * k, gy - 192 * k], [sx - 70 * k, gy - 70 * k], [sx + 92 * k, gy - 70 * k], [sx + 92 * k, gy - 12]], "#dcecf8");
            pen(q, [[sx - 70 * k, gy - 44 * k], [sx + 92 * k, gy - 44 * k]], 5);
            shape(q, [[d - 66 * k, gy], [d - 66 * k, gy - 330 * k], [d + 66 * k, gy - 330 * k], [d + 66 * k, gy]], t > 2.5 ? "#fff0b3" : null);
            const open = ease.out(span(t, 2.35, 2.7));
            shape(q, [[d + 66 * k, gy], [d + 66 * k, gy - 330 * k], [mix(d - 66 * k, d + 104 * k, open), gy - (330 + open * 24) * k], [mix(d - 66 * k, d + 104 * k, open), gy + open * 22 * k]], CORAL);
            q.fillStyle = PAGE; q.beginPath(); q.arc(mix(d - 48 * k, d + 92 * k, open), gy - 158 * k, 7, 0, 7); q.fill();
            const wy = gy - 300 * k; shape(q, [[sx - 50 * k, wy], [sx + 90 * k, wy], [sx + 90 * k, wy - 130 * k], [sx - 50 * k, wy - 130 * k]], BLUE); pen(q, [[sx + 20 * k, wy], [sx + 20 * k, wy - 130 * k]], 5); pen(q, [[sx - 50 * k, wy - 65 * k], [sx + 90 * k, wy - 65 * k]], 5);
            const up = ease.inOut(span(t, 0.95, 1.4)), walk = span(t, 1.35, 2.95);
            walker(q, mix(x0 - 20, x0 + 30, up) + walk * (d - x0 + 20), gy, S, { sit: 1 - up, step: (t - 1.35) * 1.5, go: span(t, 1.35, 1.5) });
          } else {
            // Houses first, then fields. The faster the legs, the less there is to draw.
            const far = act === 1 ? 250 : 330;
            for (let i = 0; i < 40; i++) { const u = -PW / 2 + 60 + i * far - off * (act === 1 ? 0.95 : 0.8); if (u < -PW / 2 - 320 || u > PW / 2 + 60) continue; if (act === 1) { if (i % 4 === 3) tree(q, u + 90, gy, 62); else house(q, u, gy, 168 + (i % 3) * 18, 150 + ((i * 53) % 90), i); } else tree(q, u + rand(i) * 120, gy, 54 + rand(i * 3) * 46); }
            if (act === 2) { pen(q, Array.from({ length: 26 }, (_, i) => { const u = -PW / 2 + (i * PW) / 25; return [u, gy - 210 - Math.sin((u + off * 0.25) * 0.0075) * 70]; }), 4, "#a9a7b2"); for (let i = 0; i < 6; i++) { const u = PW / 2 - ((off * 1.9 + i * 330) % (PW + 300)), v = gy - 120 - rand(i * 3) * 280; pen(q, [[u, v], [u + 90 + rand(i) * 70, v]], 4, "#b9b7c0"); } }
            const sun = [PW / 2 - 130, py - PHi / 2 + 130]; ring(q, ...sun, 44, 6, "#f0a800"); for (let i = 0; i < 9; i++) { const a = i * 0.7 + (n % 4) * 0.1; pen(q, [[sun[0] + Math.cos(a) * 60, sun[1] + Math.sin(a) * 60], [sun[0] + Math.cos(a) * 82, sun[1] + Math.sin(a) * 82]], 5, "#f0a800"); }
          }
          q.setTransform(1, 0, 0, 1, 0, 0);
          q.fillStyle = "#b4b1b9"; q.font = "500 26px Geist"; q.textAlign = "right"; q.fillText(String(n + 1), PW - 30, PHi - 28);
        }
        ctx.drawImage(sheet, -PW / 2, -PHi / 2);
        // The next page is already on its way up.
        const f = (time * 12) % 1, lift = PHi * (0.05 + f * 0.34), fast = time < 9.4 ? 1 : 0;
        if (fast) { const g = ctx.createLinearGradient(0, PHi / 2 - lift, 0, PHi / 2); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.45, `rgba(226,214,190,${0.34 * (1 - f)})`); g.addColorStop(1, `rgba(255,255,255,${0.5 * (1 - f)})`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-PW / 2, PHi / 2 - lift); ctx.quadraticCurveTo(0, PHi / 2 - lift - 26, PW / 2, PHi / 2 - lift); ctx.lineTo(PW / 2, PHi / 2); ctx.lineTo(-PW / 2, PHi / 2); ctx.fill(); }
        // Clip that holds the pad.
        ctx.shadowColor = "rgba(60,40,0,.35)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 8; ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-120, -PHi / 2 - 30, 240, 62, 10); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = "#8f8e99"; ctx.lineWidth = 9; ctx.beginPath(); ctx.roundRect(-52, -PHi / 2 - 78, 104, 62, 26); ctx.stroke();
        ctx.restore();
      }

      // ---- The desk: the road is drawn while they run, and a town grows behind them ----
      const edge = PW / 2;
      if (wx > edge - 40) {
        const last = wx + 40, pts = []; for (let u = Math.max(edge, pan - W / 2 - 100); u <= last; u += 70) pts.push([u, gy + Math.sin(u * 0.011) * 4]);
        if (pts.length > 1) pen(ctx, pts, 7);
        for (let i = 0; i < 30; i++) { const u = edge + 150 + i * 268; if (u > last - 120 || u < pan - W) continue; const k = spring(t, 7.6 + (u - x0 + 520) / SPEED, 10, 0.4); if (k <= 0.02) continue; ctx.save(); ctx.translate(u, gy); ctx.scale(1, k); if (i % 3 === 1) tree(ctx, 70, 0, 56); else house(ctx, 0, 0, 170, 130 + ((i * 41) % 70), i); ctx.restore(); }
      }
      if (t >= 3) {
        const run = ease.inOut(span(t, 5.9, 6.7)), step = t < 6.2 ? (t - 3) * 1.55 : 4.96 + (t - 6.2) * 2.25, hop = Math.sin(Math.PI * span(t, LEAP - 0.3, LEAP + 0.4)) * 150, hop2 = Math.sin(Math.PI * span(t, LEAP - 0.02, LEAP + 0.62)) * 130;
        const come = mix(-PW * 0.62, -170 * S, ease.out(span(t, 3.5, 4.7)));
        ctx.save();
        if (wx < edge - 60) { ctx.beginPath(); ctx.rect(-PW / 2, 0, PW, H); ctx.clip(); }
        if (t > 3.4) dog(ctx, wx + come, gy - hop2, S * 0.95, step + 0.2, run);
        ctx.restore();
        walker(ctx, wx, gy - hop, S, { step, run, cheer: ease.inOut(span(t, LEAP - 0.25, LEAP)) * (1 - span(t, LEAP + 0.5, LEAP + 0.8)) + ease.inOut(span(t, 12.3, 12.6)) });
      }
      ctx.restore();

      const o = { x: cx, y: tall ? 1450 : 980, size: tall ? 104 : 88, color: INK, weight: 740, track: -0.045, lead: 1.06 };
      words(ctx, time, tall ? "Day 1.\nTo the door." : "Day 1. To the door.", { ...o, at: 0.15, out: 2.9 });
      words(ctx, time, tall ? "Day 9.\nAround the block." : "Day 9. Around the block.", { ...o, at: 3.1, out: 6.0 });
      words(ctx, time, tall ? "Day 30.\nOff the page." : "Day 30. Off the page.", { ...o, at: 6.3, out: 9.3 });
      const e = tall ? { ...o, y: 430 } : { ...o, align: "left", x: 110, y: 290 };
      words(ctx, time, "Strollo", { ...e, size: tall ? 250 : 210, at: 10.9, weight: 800, track: -0.06 });
      words(ctx, time, "Start with one street.", { ...e, y: tall ? 535 : 376, size: tall ? 76 : 62, at: 11.5, weight: 600, track: -0.03 });
      overlay(ctx, paper, 0.4);
      signoff(ctx, env, time, 13.2, INK);
    };
  },
  music: (m) => {
    // A pencil, a walk, a run. The drums follow her feet. 30 beats.
    for (let i = 0; i < 36; i++) m.paper(i * 0.25, 0.28 + rand(i) * 0.15, 0.06);
    m.pluck(0.3, 60, 0.7); m.pluck(1.3, 60, 0.7);
    m.every(2.8, 5.8, 0.65, (b, i) => m.wood(b, [60, 64, 67, 64, 69][i], 0.9));
    m.click(4.8, 1); m.bell(5.1, 84, 0.5);
    m.every(6, 12, 0.5, (b, i) => m.pluck(b, [67, 72, 76, 72, 69, 72, 77, 72, 67, 71, 74, 79][i], i % 2 ? 0.6 : 0.95));
    m.every(6, 12, 1, (b, i) => { (i % 2 ? m.snap : m.kick)(b, 0.6); m.bass(b, [48, 48, 53, 53, 55, 55][i], 0.8, 0.8); });
    m.every(12, 17, 0.5, (b, i) => { m.pluck(b, [72, 76, 79, 84, 81, 77, 84, 81, 79, 83][i], 1); m.hat(b + 0.25, 0.7); });
    m.every(12, 17, 1, (b, i) => { m.kick(b, 0.9); m.clap(b + 0.5, 0.55); m.bass(b, [48, 48, 53, 53, 55][i], 0.5); });
    for (let i = 0; i < 20; i++) m.paper(12 + i * 0.25, 0.45, 0.06);
    m.rise(14.5, 17.8, 0.8);
    m.whoosh(18, 0.8, 1);
    m.boom(18.7, 0.9);
    m.pad(18.7, [48, 55, 60, 64, 67], 6, 0.9, 2000);
    m.pad(24.5, [48, 55, 60, 64, 67], 5.5, 0.9, 1600);
    m.every(19, 28, 1, (b, i) => { m.kick(b, 0.9); m.clap(b + 0.5, 0.7); m.bass(b, [48, 48, 53, 53, 55, 55, 48, 53, 48][i], 0.5); });
    m.every(19, 28, 0.5, (b, i) => { m.hat(b + 0.25, 0.7); m.pluck(b, [84, 79, 76, 79, 81, 84, 89, 84, 83, 79, 86, 83, 84, 79, 81, 77, 84, 88][i], i % 2 ? 0.6 : 0.95); });
    m.roll(21.8, [72, 76, 79, 84, 88], "bell", 0.9, 0.1);
    m.roll(28, [60, 67, 72, 76, 84], "keys", 1, 0.06);
  },
};
