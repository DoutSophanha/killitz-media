// Flow Wires: small blocks, one colored cable, and a light that runs through all of them. Sample: Threadle, a made-up tool that connects your apps.
import { box, clamp, dot, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, cursor, label, panel, tick, wire } from "../../kit/ui.js";

const BACK = "#e9e6df", INK = "#1d1b18", RED = "#ff4b2e", CREAM = "#fffdf8", NW = 430, NH = 190;
const NODES = [["New order", "#ff4b2e", "bag"], ["Invoice", "#2f6bff", "page"], ["Stock", "#f5b81f", "stack"], ["Message", "#17a56b", "talk"], ["Report", "#8b5cf6", "bars"]];
const PLUG = 2.55, RUN = 3.35, BACKUP = 6.1;
const sign = (ctx, kind) => {
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  ctx.lineWidth = 8; ctx.lineCap = ctx.lineJoin = "round";
  if (kind === "bag") { box(ctx, -25, -12, 50, 42, 9, "#fff"); ctx.beginPath(); ctx.arc(0, -12, 14, Math.PI, 0); ctx.stroke(); }
  if (kind === "page") { box(ctx, -22, -30, 44, 60, 8, "#fff"); box(ctx, -12, -14, 24, 7, 3, "#2f6bff"); box(ctx, -12, 0, 24, 7, 3, "#2f6bff"); }
  if (kind === "stack") for (let i = 0; i < 3; i++) box(ctx, -28, -26 + i * 20, 56, 14, 5, "#fff");
  if (kind === "talk") { box(ctx, -30, -26, 60, 42, 18, "#fff"); ctx.beginPath(); ctx.moveTo(-12, 12); ctx.lineTo(-16, 30); ctx.lineTo(8, 14); ctx.fill(); }
  if (kind === "bars") [24, 42, 58].forEach((h, i) => box(ctx, -28 + i * 21, 30 - h, 14, h, 4, "#fff"));
};

export default {
  seconds: 12,
  bpm: 116,
  poster: 7.2,
  grain: 0.008,
  make: (env) => {
    const { W, H, tall, cx } = env;
    // The blocks hang in a zigzag. On a phone the zigzag goes down instead of to the right.
    const spot = tall ? [[-190, 0], [190, 400], [-190, 800], [190, 1200], [-190, 1600]] : [[0, 0], [700, 210], [1400, -60], [2100, 190], [2800, 0]];
    // On a phone the cables leave at the bottom and arrive at the top.
    const ends = (i) => (tall ? [[spot[i][0], spot[i][1] + NH / 2], [spot[i + 1][0], spot[i + 1][1] - NH / 2]] : [[spot[i][0] + NW / 2, spot[i][1]], [spot[i + 1][0] - NW / 2, spot[i + 1][1]]]);
    const path = (i, k, sag = 0) => {
      const [a, b] = ends(i);
      if (!tall) return wire(a, b, k, 190, sag);
      const [y, x] = wire([a[1], a[0]], [b[1], b[0]], k, 150, sag * 0.5);
      return [x, y];
    };
    const cable = (ctx, i, from, to, sag, color, w) => { ctx.beginPath(); for (let j = 0; j <= 40; j++) ctx.lineTo(...path(i, mix(from, to, j / 40), sag)); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.stroke(); };
    return (ctx, t) => {
      // The camera: near the first two blocks, then with the light, then far away.
      const go = clamp((t - RUN) / (BACKUP - RUN - 0.15)) * 4, leg = Math.min(3, Math.floor(go)), part = ease.inOut(clamp((go - leg) * 1.15));
      const light = go >= 4 ? path(3, 1) : path(leg, part), far = move(t, BACKUP, BACKUP + 0.8, ease.inOut), follow = move(t, RUN - 0.35, RUN + 0.35, ease.inOut);
      const mid = [(spot[0][0] + spot[1][0]) / 2, (spot[0][1] + spot[1][1]) / 2], whole = tall ? [0, 800] : [1400, 80];
      let c = [mix(mid[0], tall ? light[0] * 0.25 : light[0], follow), mix(mid[1], light[1] * (tall ? 1 : 0.6), follow)], z = mix(tall ? 1.05 : 1.15, tall ? 1.2 : 1.2, follow);
      c = [mix(c[0], whole[0], far), mix(c[1], whole[1], far)]; z = mix(z, tall ? 0.56 : 0.56, far) * (1 + 0.012 * t * (1 - far));
      const bye = move(t, 8.15, 8.6, ease.in), sy = mix(tall ? 800 : 500, tall ? 735 : 470, far);

      ctx.fillStyle = BACK;
      ctx.fillRect(0, 0, W, H);
      // Paper with dots, a little slower than the blocks.
      const g = 62 * mix(z, 1, 0.3), ox = (((cx - c[0] * z * 0.8) % g) + g) % g, oy = (((sy - c[1] * z * 0.8) % g) + g) % g;
      ctx.fillStyle = "#cbc6bb";
      for (let x = ox - g; x < W + g; x += g) for (let y = oy - g; y < H + g; y += g) ctx.fillRect(x - 2.5, y - 2.5, 5, 5);

      if (bye < 1) {
        ctx.save();
        ctx.globalAlpha = 1 - bye;
        ctx.translate(cx, sy - bye * 120);
        ctx.scale(z, z);
        ctx.translate(-c[0], -c[1]);
        // Many more small flows appear around it when the camera goes back.
        if (far > 0) for (let i = 0; i < 26; i++) {
          const k = spring(t, BACKUP + 0.35 + rand(i) * 0.6, 9, 0.3), x = tall ? (i % 2 ? 1 : -1) * (760 + 0 * i) * (0.9 + rand(i + 2) * 0.5) : -400 + (i % 13) * 300, y = tall ? -500 + Math.floor(i / 2) * 210 : (i < 13 ? -560 : 720) + (rand(i) - 0.5) * 150;
          if (k > 0) at(ctx, x, y, k * 0.62, () => { panel(ctx, 0, 0, 300, 130, 40, CREAM, { blur: 24, drop: 10, shade: "rgba(60,50,30,.10)" }); box(ctx, -125, -40, 80, 80, 24, NODES[i % 5][1]); box(ctx, -25, -22, 130, 16, 8, "#d8d3c8"); box(ctx, -25, 8, 84, 16, 8, "#e6e2d9"); });
        }
        const pull = move(t, 0.95, PLUG, ease.inOut), shake = Math.exp(-Math.max(0, t - PLUG) * 5) * Math.sin(t * 26) * (t > PLUG ? 46 : 0);
        for (let i = 0; i < 4; i++) {
          const k = i ? move(t, RUN - 0.3 + i * 0.16, RUN + 0.15 + i * 0.16) : pull;
          if (!k) continue;
          const sag = i ? 20 : mix(150, 0, pull) + shake;
          cable(ctx, i, 0, k, sag, "rgba(40,30,10,.13)", 24);
          cable(ctx, i, 0, k, sag, INK, 15);
          // The part the light has passed gets the color.
          const done = clamp(go - i) ;
          if (done > 0) cable(ctx, i, 0, i === leg && go < 4 ? part : 1, sag, NODES[i][1], 15);
          if (i === 0 && k < 1) { const p = path(0, k, sag); dot(ctx, ...p, 24, INK); dot(ctx, ...p, 11, CREAM); }
        }
        NODES.forEach(([name, color, kind], i) => {
          const k = i < 2 ? spring(t, -0.3 + i * 0.55, 8, 0.35) : spring(t, RUN - 0.5 + i * 0.12, 8, 0.3), hit = i === 0 ? (t > RUN ? t - RUN : -1) : go >= i - 0.1 ? t - (RUN + ((i - 0.1) * (BACKUP - RUN - 0.15)) / 4) : -1;
          const on = clamp(hit * 6), bump = hit > 0 ? Math.exp(-hit * 7) * 0.1 : 0;
          at(ctx, ...spot[i], k * (1 + bump), () => {
            if (on) panel(ctx, 0, 0, NW + 22, NH + 22, 66, color, { blur: 90 * on, drop: 0, shade: color });
            panel(ctx, 0, 0, NW, NH, 56, CREAM, { blur: 50, drop: 24, shade: "rgba(60,45,20,.18)" });
            for (const s of [-1, 1]) if ((s < 0 && i > 0) || (s > 0 && i < 4)) { const px = tall ? 0 : (s * NW) / 2, py = tall ? (s * NH) / 2 : 0; dot(ctx, px, py, 22, INK); dot(ctx, px, py, 11, on ? color : CREAM); }
            box(ctx, -178, -58, 116, 116, 34, color);
            at(ctx, -120, 0, 1.1, () => sign(ctx, kind));
            label(ctx, name, -36, on ? -4 : 17, 46, INK);
            if (on) { ctx.globalAlpha *= on; tick(ctx, -20, 38, 30, color, span(hit, 0.05, 0.3), 7); label(ctx, "Done", 6, 50, 34, "#8c857a", { weight: 500 }); }
          });
        });
        if (t > RUN && go < 4) { const p = path(leg, part, 20 * (leg > 0)); dot(ctx, ...p, 52, `${NODES[leg][1]}44`); dot(ctx, ...p, 28, "#fff"); dot(ctx, ...p, 18, NODES[leg][1]); }
        if (t < RUN) { const p = path(0, pull, mix(150, 0, pull)), come = move(t, 0.35, 0.95, ease.inOut), off = move(t, PLUG + 0.15, RUN, ease.in); cursor(ctx, mix(p[0] + 500, p[0], come) + off * 300, mix(p[1] + 600, p[1], come) + off * 700, t > 0.95 && t < PLUG + 0.1 ? 1.9 : 2.1, INK); }
        ctx.restore();
      }
      const o = { x: cx, color: INK, accent: RED, size: tall ? 104 : 88 };
      words(ctx, t, "Plug it in *once.*", { ...o, y: tall ? 1400 : 960, at: 0.9, out: 3.0 });
      words(ctx, t, tall ? "It runs\n*by* *itself.*" : "It runs *by* *itself.*", { ...o, y: tall ? 1385 : 975, at: BACKUP + 0.35, out: 8.05 });
      if (t > 8.3) {
        // The name hangs on the cable.
        const k = move(t, 8.3, 9.3, ease.inOut), y = tall ? 1010 : 690, wob = Math.exp(-Math.max(0, t - 9.1) * 2.4) * Math.sin(t * 11) * 26;
        words(ctx, t, "Threadle", { ...o, y: tall ? 890 : 560, size: tall ? 232 : 300, weight: 700, track: -0.055, at: 8.55 });
        ctx.beginPath();
        for (let j = 0; j <= 80; j++) { const u = (j / 80) * k, x = -40 + u * (W + 80); ctx.lineTo(x, y + Math.sin(u * Math.PI * 3) * (34 + wob)); }
        ctx.strokeStyle = RED; ctx.lineWidth = 18; ctx.lineCap = "round"; ctx.stroke();
        words(ctx, t, tall ? "Your apps, on one wire." : "Your apps, on one wire.", { ...o, y: tall ? 1200 : 850, size: tall ? 76 : 70, weight: 500, at: 9.4 });
        signoff(ctx, env, t, 10.2, INK);
      }
    };
  },
  music: (m) => {
    // One plug, then a line of notes that runs with the light.
    const s = (x) => (x * 116) / 60;
    m.pop(s(0.08), 0.9, 67); m.pop(s(0.38), 0.9, 72);
    m.every(0, 4.5, 1, (b) => m.snap(b + 0.5, 0.5));
    m.pad(0, [50, 57, 62, 66], 4.8, 0.6, 900);
    m.rise(s(1), s(2.5), 0.5);
    m.click(s(2.55), 1.5); m.boom(s(2.56), 0.8); m.wood(s(2.56), 50, 1);
    m.every(5, 12, 1, (b, i) => { m.kick(b, 0.85); if (i % 2) m.clap(b, 0.6); });
    m.every(5, 16, 0.5, (b, i) => m.hat(b + 0.25, 0.6));
    m.every(6, 16, 0.25, (b, i) => m.pluck(b, [62, 69, 74, 78, 81, 78, 74, 69][i % 8] + (b > 9 ? 0 : 0), 0.6, 0.18));
    [0, 0.65, 1.3, 1.95, 2.6].forEach((d, i) => m.bell(s(3.35 + d), [74, 78, 81, 86, 90][i], 1, 0.9));
    m.every(5, 16, 2, (b, i) => m.bass(b, [38, 35, 31, 33][i % 4], 1.5, 0.9));
    m.whoosh(s(6.3), 1, 0.7);
    m.every(12, 16, 0.5, (b, i) => m.kick(b, i % 2 ? 0.4 : 0.9));
    m.pad(12, [55, 59, 62, 66, 69], 4, 1, 1900);
    m.whoosh(s(8.4), 0.9); m.boom(s(8.5), 0.9);
    m.pad(s(8.5), [50, 57, 62, 66, 73], 6.5, 1.1, 2000);
    m.roll(s(8.55), [62, 66, 69, 74, 78, 81, 86], "pluck", 1, 0.1);
    m.every(18, 22.5, 1, (b, i) => { m.kick(b, 0.5); m.snap(b + 0.5, 0.5); m.keys(b, [81, 78, 74, 78, 81][i], 0.6); });
    m.bass(s(8.5), 38, 3, 1); m.bass(20, 38, 2.5, 0.8);
  },
};
