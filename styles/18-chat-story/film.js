// Chat Story: the whole ad is one chat, as large as the screen. Sample: Pico, a made-up helper that answers customers.
import { box, clamp, dot, ease, font, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, label } from "../../kit/ui.js";

const BLUE = "#1f35ff", NIGHT = "#0b1040", WHITE = "#ffffff", LIME = "#d4ff3f", INK = "#10142e";
// Who, words, when it comes, and a second when somebody is still typing.
const CHAT = [["a", "Hi! Is the blue one\nstill there?", -0.12], ["a", "Hello?", 1.35], ["a", "Anyone??", 2.0], ["b", "Hi Lina! Yes, 3 left.", 4.55, 3.75], ["b", "Shall I keep one\nfor you?", 5.25], ["a", "YES please", 6.1], ["b", "Done. Sleep well!", 6.8]];
const CROWD = ["Price?", "Do you ship?", "Hello", "Is it open?", "Size M?", "Any red?", "Hi!!", "???", "Still there?", "How much?", "Tomorrow?", "Hey"];

export default {
  seconds: 12,
  bpm: 104,
  poster: 6.55,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env, S = tall ? 78 : 76, PAD = tall ? 44 : 42, LEAD = 1.14, edge = tall ? 60 : 330;
    const c0 = document.createElement("canvas").getContext("2d");
    const measure = (s, size) => { font(c0, size, 580); return Math.max(...s.split("\n").map((l) => c0.measureText(l).width)); };
    let y = 0;
    const list = CHAT.map(([who, text, when, typing], i) => {
      const lines = text.split("\n").length, h = lines * S * LEAD + PAD * 1.25, top = y + (i && CHAT[i - 1][0] !== who ? 46 : 16);
      y = top + h;
      return { who, text, when, typing, w: measure(text, S) + PAD * 2.1, h, top };
    });
    const bubble = (ctx, x, y, w, h, color, mine) => { ctx.beginPath(); const r = Math.min(64, h / 2); ctx.roundRect(x, y, w, h, mine ? [r, r, 16, r] : [r, r, r, 16]); ctx.fillStyle = color; ctx.fill(); };
    const write = (ctx, text, x, y, color) => { font(ctx, S, 580); ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillStyle = color; text.split("\n").forEach((l, i) => ctx.fillText(l, x, y + PAD * 0.5 + S * 0.86 + i * S * LEAD)); };
    return (ctx, t) => {
      // Night, until Pico answers. Then the blue comes back from its bubble.
      const wake = move(t, 4.5, 5.3, ease.inOut);
      ctx.fillStyle = NIGHT;
      ctx.fillRect(0, 0, W, H);
      const floor = tall ? 1360 : 830;
      if (wake > 0) dot(ctx, W - edge - 200, floor - 200, wake * Math.hypot(W, H) * 1.05, BLUE);

      const gone = move(t, 8.0, 8.45, ease.in);
      if (gone < 1) {
        // The chat scrolls up so that the newest bubble sits at the bottom.
        let bottom = 0;
        for (const m of list) bottom = mix(bottom, m.top + m.h, spring(t, m.typing ?? m.when, 8, 0.15));
        const shift = floor - bottom - gone * 300;
        ctx.save();
        ctx.globalAlpha = 1 - gone;
        for (const m of list) {
          const mine = m.who === "b", k = spring(t, m.when, 10, 0.32), y0 = m.top + shift;
          if (y0 > H || y0 + m.h < -60) continue;
          if (m.typing && t > m.typing && t < m.when + 0.06) {
            // Three dots, thinking.
            const p = spring(t, m.typing, 10, 0.3);
            at(ctx, W - edge, y0 + m.h, p, () => { bubble(ctx, -230, -m.h, 230, m.h, LIME, true); for (let i = 0; i < 3; i++) dot(ctx, -160 + i * 46, -m.h / 2 - Math.max(0, Math.sin(t * 9 - i * 0.9)) * 18, 14, INK); });
          }
          if (k <= 0) continue;
          at(ctx, mine ? W - edge : edge, y0 + m.h, mix(0.5, 1, k), () => { const x = mine ? -m.w : 0; bubble(ctx, x, -m.h, m.w, m.h, mine ? LIME : WHITE, mine); write(ctx, m.text, x + PAD, -m.h, INK); }, { alpha: k * 2 });
        }
        ctx.restore();
        // A heart on the last "Yes".
        const yes = list[5], hk = spring(t, 6.5, 11, 0.5);
        if (hk > 0) at(ctx, edge + yes.w - 6, yes.top + shift + 6, hk * (1 - gone), () => { dot(ctx, 0, 0, 44, WHITE); ctx.fillStyle = "#ff2f55"; ctx.scale(2, 2); ctx.fill(new Path2D("M0 13C-16 2-13-11-5-11C-2-11 0-8 0-7C0-8 2-11 5-11C13-11 16 2 0 13Z")); });
      }
      // At the worst moment all the other customers arrive.
      CROWD.forEach((s, i) => {
        const from = 2.5 + i * 0.085, k = spring(t, from, 11, 0.35), off = move(t, 3.95 + rand(i) * 0.25, 4.5 + rand(i) * 0.25, ease.in);
        if (k <= 0 || off >= 1) return;
        const size = tall ? 66 : 70, cols = tall ? 2 : 4, w = measure(s, size) + 76, x = tall ? 285 + (i % cols) * 510 : 290 + (i % cols) * 450, y = (tall ? 330 : 190) + Math.floor(i / cols) * (tall ? 185 : 300) + (rand(i + 9) - 0.5) * 60;
        at(ctx, x + (rand(i) - 0.5) * 70, y - off * 900, k, () => { ctx.shadowColor = "rgba(0,0,20,.45)"; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18; bubble(ctx, -w / 2, -64, w, 128, "#e6e9ff", false); ctx.shadowColor = "transparent"; label(ctx, s, 0, 23, size, INK, { weight: 580, align: "center" }); }, { turn: (rand(i + 4) - 0.5) * 0.16, alpha: 1 - off });
      });
      // The clock: everybody knows what time it is.
      const ck = move(t, -0.3, 0.1) * (1 - move(t, 7.9, 8.2));
      if (ck > 0) { ctx.globalAlpha = ck; ctx.fillStyle = wake > 0.5 ? BLUE : NIGHT; ctx.fillRect(0, 0, W, tall ? 235 : 112); const under = tall ? 235 : 112, soft = ctx.createLinearGradient(0, under, 0, under + 90); soft.addColorStop(0, wake > 0.5 ? BLUE : NIGHT); soft.addColorStop(1, wake > 0.5 ? "rgba(31,53,255,0)" : "rgba(11,16,64,0)"); ctx.fillStyle = soft; ctx.fillRect(0, under - 1, W, 91); label(ctx, `23:${47 + Math.min(4, Math.floor(t / 1.7))}`, cx, tall ? 225 : 104, tall ? 76 : 64, "#aab4ff", { align: "center", weight: 600 }); ctx.globalAlpha = 1; }

      const o = { x: cx, color: WHITE, accent: LIME };
      if (t > 8.1) {
        // Pico is a bubble with two eyes.
        const k = spring(t, 8.3, 9, 0.4), blink = Math.abs(t - 9.9) < 0.07 ? 0.15 : 1, lookX = Math.sin(clamp(t - 9, 0, 2) * 3) * 8;
        at(ctx, cx, tall ? 600 : 275, k * (tall ? 1.35 : 1.05), () => { bubble(ctx, -130, -95, 260, 190, LIME, true); for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 44 + lookX, -6, 17, 30 * blink, 0, 0, 7); ctx.fillStyle = INK; ctx.fill(); } });
        words(ctx, t, "Pico", { ...o, y: tall ? 1040 : 690, size: tall ? 340 : 320, weight: 720, track: -0.055, at: 8.5 });
        words(ctx, t, tall ? "You sleep.\n*Pico* *answers.*" : "You sleep. *Pico* *answers.*", { ...o, y: tall ? 1180 : 840, size: tall ? 92 : 80, weight: 560, at: 9.1, lead: 1.15 });
        signoff(ctx, env, t, 10.1, LIME);
      }
    };
  },
  music: (m) => {
    // Night: one soft note for every message. Then a warm beat.
    const s = (x) => (x * 104) / 60;
    m.pad(0, [45, 57, 60, 64], 6.5, 0.7, 700);
    [0.02, 1.35, 2.0].forEach((x, i) => { m.pop(s(x), 1, 76 + i * 2); m.bell(s(x), 76 + i * 3, 0.6, 0.8); });
    for (let i = 0; i < 12; i++) m.pop(s(2.5 + i * 0.085), 0.8, 70 + ((i * 5) % 12));
    m.rise(s(2.4), s(3.7), 0.8);
    m.whoosh(s(4.2), 0.9);
    for (let i = 0; i < 4; i++) m.click(s(3.85 + i * 0.16), 0.5);
    m.boom(s(4.55), 0.9);
    [4.55, 5.25, 6.8].forEach((x, i) => { m.pop(s(x), 1, 79 + i); m.roll(s(x), [72, 76, 79], "bell", 0.7, 0.08); });
    m.pop(s(6.1), 1, 74); m.bell(s(6.5), 88, 1, 1);
    m.every(8, 14, 1, (b, i) => { m.kick(b, 0.85); if (i % 2) m.clap(b, 0.7); });
    m.every(8, 14, 0.5, (b, i) => { m.hat(b + 0.25, 0.6); m.pluck(b, [60, 64, 67, 72, 65, 69, 72, 77][i % 8], 0.6, 0.25); });
    m.every(8, 14, 2, (b, i) => m.bass(b, [36, 41, 43][i % 3], 1.4, 0.9));
    m.pad(8, [60, 64, 67, 71], 6, 0.9, 1600);
    m.whoosh(s(8.3), 0.8); m.boom(s(8.4), 0.9);
    m.pad(s(8.4), [48, 60, 64, 67, 74], 6, 1.1, 1900);
    m.roll(s(8.5), [60, 67, 72, 76, 79, 84], "keys", 1, 0.07);
    m.every(16, 20, 1, (b, i) => { m.kick(b, 0.5); m.snap(b + 0.5, 0.5); m.pluck(b + 0.5, [79, 84, 76, 79][i], 0.5); });
    m.bass(s(8.4), 36, 3, 1);
  },
};
