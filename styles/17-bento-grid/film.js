// Bento Grid: every feature lives in its own little box, and the camera visits them. Sample: Cubby, a made-up app for small teams.
import { box, clamp, dot, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, face, label, panel, tick } from "../../kit/ui.js";

const BACK = "#f1eee9", INK = "#1b1814", ORANGE = "#ff6430", GREY = "#8d877f", G = 28;
const PEOPLE = [{ back: "#ffd9c2", skin: "#a9673f", shirt: "#ff6430" }, { back: "#cfe2ff", skin: "#7a4a30", shirt: "#2447ff", long: true }, { back: "#dff3cf", skin: "#e2aa84", hair: "#7a3c16", shirt: "#23995a" }];
// Column, row, how wide, how high, for both sizes. Every box is 420 units.
const WIDE = [[0, 0, 1, 1], [1, 0, 2, 1], [3, 0, 1, 2], [0, 1, 1, 1], [1, 1, 1, 1], [2, 1, 1, 1]], TALL = [[0, 0, 1, 1], [0, 1, 2, 1], [1, 2, 1, 2], [1, 0, 1, 1], [0, 2, 1, 1], [0, 3, 1, 1]];
const FILL = ["#ffffff", "#dfe8ff", "#ff6430", "#ffe27a", "#1b1814", "#d8f3d4"];
const STOPS = [[0, 0], [1.75, 1], [3.5, 2], [5.0, 3], [6.1, -1]];

export default {
  seconds: 12,
  bpm: 112,
  poster: 7.3,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx, cy } = env, U = 420, spots = tall ? TALL : WIDE;
    const tiles = spots.map(([c, r, w, h]) => { const ww = w * U + (w - 1) * G, hh = h * U + (h - 1) * G; return { w: ww, h: hh, x: c * (U + G) + ww / 2, y: r * (U + G) + hh / 2 }; });
    const all = { x: ((tall ? 2 : 4) * (U + G) - G) / 2, y: ((tall ? 4 : 2) * (U + G) - G) / 2 };
    const inside = [
      // Tasks that tick themselves off.
      (ctx, t, a) => {
        label(ctx, "Tasks", -165, -128, 44, INK);
        ["Book the room", "Call Dara", "Send the plan"].forEach((s, i) => {
          const y = -42 + i * 82, k = move(t, a + 0.35 + i * 0.36, a + 0.6 + i * 0.36);
          box(ctx, -168, y - 23, 46, 46, 15, "#ece8e1");
          ctx.globalAlpha = k; box(ctx, -168, y - 23, 46, 46, 15, ORANGE); ctx.globalAlpha = 1;
          tick(ctx, -145, y, 30, "#fff", k);
          label(ctx, s, -102, y + 12, 34, k > 0.5 ? "#b5aea4" : INK, { weight: 500 });
          if (k) { ctx.fillStyle = "#b5aea4"; ctx.fillRect(-102, y, 226 * k, 3.5); }
        });
      },
      // A plan: bars that grow over the week.
      (ctx, t, a) => {
        label(ctx, "Plans", -390, -128, 44, INK);
        ["Mon", "Tue", "Wed", "Thu", "Fri"].forEach((d, i) => { label(ctx, d, -300 + i * 150, 168, 26, "#7685b5", { weight: 500, align: "center" }); ctx.fillStyle = "#c9d6fb"; ctx.fillRect(-301 + i * 150, -80, 2.5, 205); });
        [[-370, 330, "#2447ff", "Design"], [-90, 300, "#ff6430", "Build"], [140, 235, "#1b1814", "Launch"]].forEach(([x, w, c, s], i) => {
          const k = spring(t, a + 0.3 + i * 0.28, 9, 0.3);
          if (k > 0.02) { box(ctx, x, -70 + i * 68, Math.max(56, w * k), 56, 28, c); ctx.globalAlpha = clamp(k * 2 - 1); label(ctx, s, x + 28, -70 + i * 68 + 38, 28, "#fff"); ctx.globalAlpha = 1; }
        });
        const k = move(t, a + 0.9, a + 1.5); ctx.globalAlpha = k; face(ctx, 350, 96, 34, PEOPLE[1]); ctx.globalAlpha = 1;
      },
      // Chat, the tall orange one.
      (ctx, t, a) => {
        label(ctx, "Chat", -165, -345, 44, "#fff");
        [["Is it ready?", 0, -215, 270, 0], ["Almost!", 1, -95, 200, 0.35], ["Look:", 1, 5, 150, 0.6], ["Love it", 0, 275, 190, 1.15]].forEach(([s, me, y, w, d]) => {
          const k = spring(t, a + 0.25 + d, 10, 0.3), x = me ? 168 - w : -168;
          if (k > 0) at(ctx, me ? 168 : -168, y, k, () => { box(ctx, me ? -w : 0, -44, w, 88, 38, me ? "#ffffff" : "#ffb295"); label(ctx, s, (me ? -w : 0) + 32, 13, 36, INK, { weight: 550 }); });
        });
        const p = spring(t, a + 1.05, 9, 0.3);
        if (p > 0) at(ctx, 168, 140, p, () => { box(ctx, -250, -78, 250, 170, 34, "#ffffff"); box(ctx, -234, -62, 218, 138, 22, "#dfe8ff"); dot(ctx, -170, -5, 26, "#ffd34d"); ctx.beginPath(); ctx.moveTo(-234, 76); ctx.lineTo(-150, 10); ctx.lineTo(-95, 50); ctx.lineTo(-60, 20); ctx.lineTo(-16, 62); ctx.lineTo(-16, 76); ctx.fillStyle = "#2447ff"; ctx.fill(); });
        const h = spring(t, a + 1.45, 12, 0.5);
        if (h > 0) at(ctx, 20, 315, h * 1.5, () => { ctx.fillStyle = "#fff"; dot(ctx, 0, 0, 24, "#fff"); ctx.fillStyle = "#ff2f55"; ctx.fill(new Path2D("M0 13C-16 2-13-11-5-11C-2-11 0-8 0-7C0-8 2-11 5-11C13-11 16 2 0 13Z")); });
      },
      // Focus: a dial.
      (ctx, t, a) => {
        label(ctx, "Focus", -165, -128, 44, INK);
        const k = move(t, a + 0.1, a + 1.1, ease.inOut);
        ctx.lineWidth = 34; ctx.lineCap = "round"; ctx.strokeStyle = "#f4cc45"; ctx.beginPath(); ctx.arc(30, 45, 105, 0, 7); ctx.stroke();
        ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(30, 45, 105, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.72 * k + 0.001); ctx.stroke();
        label(ctx, `${Math.round(25 * (1 - k) + 18 * k)}`, 30, 68, 74, INK, { align: "center", weight: 650 });
      },
      // Files that fan out.
      (ctx, t, a) => {
        label(ctx, "Files", -165, -128, 44, "#fff");
        ["#ffe27a", "#dfe8ff", "#ff6430"].forEach((c, i) => { const k = spring(t, a + i * 0.12, 8, 0.35); at(ctx, 10 + (i - 1) * 62 * k, 70 + Math.abs(i - 1) * 12 * k, 1, () => { box(ctx, -66, -88, 132, 176, 20, c); ctx.fillStyle = "rgba(27,24,20,.25)"; for (let j = 0; j < 3; j++) box(ctx, -42, -48 + j * 30, j === 2 ? 46 : 84, 12, 6, "rgba(27,24,20,.25)"); }, { turn: (i - 1) * 0.2 * k }); });
      },
      // The team.
      (ctx, t, a) => {
        label(ctx, "Team", -165, -128, 44, INK);
        PEOPLE.forEach((p, i) => { const k = spring(t, a + 0.1 + i * 0.13, 10, 0.4); at(ctx, -78 + i * 88, 60, k, () => { dot(ctx, 0, 0, 74, "#d8f3d4"); face(ctx, 0, 0, 65, p); dot(ctx, 48, 46, 19, "#d8f3d4"); dot(ctx, 48, 46, 13, "#23995a"); }); });
      },
    ];
    const starts = [0, 1.75, 3.5, 5.0, 6.3, 6.4];
    return (ctx, t) => {
      ctx.fillStyle = BACK;
      ctx.fillRect(0, 0, W, H);
      // The camera.
      const view = (i) => (i < 0 ? { ...all, z: tall ? 1.0 : 0.97, sx: cx, sy: tall ? 870 : 540 } : { x: tiles[i].x, y: tiles[i].y, z: Math.min((W * (tall ? 0.86 : 0.8)) / tiles[i].w, (H * (tall ? 0.6 : 0.82)) / tiles[i].h), sx: cx, sy: tall ? 870 : 540 });
      let v = view(0);
      STOPS.slice(1).forEach(([s, i]) => { const k = move(t, s - 0.3, s + 0.4, ease.inOut), n = view(i); if (k) { const dip = 1 - 0.2 * Math.sin(k * Math.PI); v = { x: mix(v.x, n.x, k), y: mix(v.y, n.y, k), z: Math.exp(mix(Math.log(v.z), Math.log(n.z), k)) * (i < 0 ? 1 : dip), sx: cx, sy: n.sy }; } });
      // On a phone the long box is too wide, so the camera rides along it.
      if (tall) { const near = move(t, 1.5, 2.1, ease.inOut) * (1 - move(t, 3.2, 3.85, ease.inOut)); v.z *= 1 + 0.55 * near; v.x += near * mix(-170, 190, move(t, 1.9, 3.2, ease.inOut)); }
      v.z *= 1 + 0.02 * (t % 1.75);
      const end = move(t, 8.1, 8.75, ease.inOut);
      if (end < 1) tiles.forEach((b, i) => {
        // At the end all boxes slide together into one.
        const x = mix(v.sx + (b.x - v.x) * v.z, cx, end), y = mix(v.sy + (b.y - v.y) * v.z, tall ? 640 : 330, end), s = v.z * mix(1, 0.16, end);
        if (x + (b.w / 2) * s < -60 || x - (b.w / 2) * s > W + 60 || y + (b.h / 2) * s < -60 || y - (b.h / 2) * s > H + 60) return;
        at(ctx, x, y, s, () => { panel(ctx, 0, 0, b.w, b.h, 64, FILL[i], { blur: 40, drop: 14, shade: "rgba(60,40,20,.10)" }); ctx.save(); ctx.globalAlpha *= 1 - clamp(end * 2.5); inside[i](ctx, t, starts[i]); ctx.restore(); }, { turn: end * (rand(i) - 0.5) * 0.4 });
      });
      // The sign of Cubby: a box with a corner that is a room.
      const k = spring(t, 8.55, 9, 0.35), o = { x: cx, color: INK, accent: ORANGE };
      if (k > 0) at(ctx, cx, tall ? 640 : 330, k * (tall ? 1.25 : 1), () => { panel(ctx, 0, 0, 220, 220, 62, ORANGE, { shade: "rgba(255,100,48,.35)", blur: 60, drop: 26 }); box(ctx, -52, -52, 104, 104, 26, "#fff"); box(ctx, 6, 6, 104, 104, 26, ORANGE); dot(ctx, 42, 42, 22 * spring(t, 8.9, 10, 0.5), "#ffe27a"); });
      words(ctx, t, "Cubby", { ...o, y: tall ? 1060 : 690, size: tall ? 290 : 270, weight: 700, track: -0.055, at: 8.75 });
      words(ctx, t, tall ? "Your team's work,\nin one place." : "Your team's work, in one place.", { ...o, y: tall ? 1190 : 820, size: tall ? 82 : 68, weight: 500, at: 9.3, lead: 1.15 });
      signoff(ctx, env, t, 10.1, ORANGE);
    };
  },
  music: (m) => {
    // Happy and round: wooden notes, snaps and a bass that walks.
    const c = [[48, 60, 64, 67, 71], [45, 57, 60, 64, 67], [41, 57, 60, 65, 69], [43, 55, 59, 62, 69]];
    m.every(0, 15, 1, (b, i) => { m.kick(b, i % 2 ? 0.4 : 0.8); if (i % 2) m.snap(b, 0.9); });
    m.every(0, 15, 0.5, (b, i) => m.hat(b + 0.25, i % 2 ? 0.4 : 0.6));
    for (let i = 0; i < 4; i++) { m.pad(i * 4, c[i].slice(1), 4, 0.6, 1500); m.every(i * 4, Math.min(15, i * 4 + 4), 0.5, (b, j) => m.wood(b, c[i][1 + ((j * 3) % 4)] + 12, j % 4 === 0 ? 0.9 : 0.55)); m.bass(i * 4, c[i][0] - 12, 1.4, 0.9); m.bass(i * 4 + 2.5, c[i][0] - 5, 0.8, 0.7); }
    [0.65, 1.33, 2].forEach((b, i) => m.pop(b, 0.9, 72 + i * 4));
    [1.75, 3.5, 5, 6.1].forEach((s) => m.whoosh(s * 112 / 60, 0.8, 0.4));
    [3.75, 4.1, 4.6, 5.1].forEach((s, i) => m.pop((s * 112) / 60, 0.8, [67, 72, 74, 79][i]));
    m.rise(13.5, 16, 0.7);
    m.boom(16.2, 0.8); m.pop(16.2, 1, 79);
    m.pad(16.2, [48, 60, 64, 67, 74], 6, 1.1, 2000);
    m.roll(16.3, [60, 64, 67, 72, 76, 79], "wood", 1, 0.12);
    m.every(17, 22, 1, (b, i) => { m.kick(b, 0.55); m.snap(b + 0.5, 0.5); m.keys(b + 0.5, [79, 76, 84, 79, 76][i], 0.6); });
    m.bass(16.2, 36, 3, 1); m.bass(19.5, 36, 2.5, 0.8);
  },
};
