// Split Screen: two people get the same job at the same time, and have two very different days. Sample: Billow, a made-up app for invoices.
import { box, clamp, dot, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { at, label } from "../../kit/ui.js";

const OLD = { back: "#b9c0cf", wall: "#a8b0c2", desk: "#6d7589", shirt: "#4f586e", ink: "#232838" }, NEW = { back: "#ffc93d", wall: "#ffb91f", desk: "#ff6a3c", shirt: "#2c5bff", ink: "#2a1606" };
const SKIN = "#b87650", HAIR = "#2a1a1c", WHITE = "#ffffff", START = 1.7;
const clock = (t) => { const m = t < START ? 0 : mix(0, 560, ease.inOut(span(t, START, 7.0))); const all = Math.floor((540 + m) / 5) * 5; return `${Math.floor(all / 60)}:${String(all % 60).padStart(2, "0")}`; };

/** One half of the picture. 0, 0 is the middle, and the desk starts at y = 190. */
const half = (ctx, c, t, w, h, fresh) => {
  ctx.fillStyle = c.back; ctx.fillRect(-w / 2, -h / 2, w, h);
  const day = span(t, START, 7.0);
  // The window shows how late it is.
  at(ctx, -235, -250, 1, () => {
    const sky = fresh ? ["#8fd8ff", "#ffe9a8", "#ff9f7a"] : ["#d5dbe6", "#aab3c6", "#3a4259"], u = day * 2, i = Math.min(1, Math.floor(u));
    box(ctx, -115, -120, 230, 240, 26, sky[i]); ctx.globalAlpha = u - i; box(ctx, -115, -120, 230, 240, 26, sky[i + 1]); ctx.globalAlpha = 1;
    ctx.save(); ctx.beginPath(); ctx.roundRect(-115, -120, 230, 240, 26); ctx.clip();
    dot(ctx, mix(-60, 60, day), 90 - Math.sin(0.35 + day * 2.5) * 150, 32, fresh ? "#fff6c9" : "#eef1f6"); ctx.restore();
    ctx.strokeStyle = WHITE; ctx.lineWidth = 13; ctx.beginPath(); ctx.roundRect(-115, -120, 230, 240, 26); ctx.moveTo(0, -120); ctx.lineTo(0, 120); ctx.stroke();
  });
  // The person.
  const tired = fresh ? 0 : ease.inOut(span(t, 2.4, 6.4)), sun = fresh ? spring(t, 5.35, 9, 0.35) : 0, lean = fresh ? move(t, 2.9, 3.5, ease.inOut) * 16 : 0, work = !fresh && t > START ? Math.sin(t * 22) : 0;
  const hy = -96 + tired * 84 - lean * 0.6, hx = tired * 26 + lean * 0.3;
  ctx.fillStyle = c.shirt; ctx.beginPath(); ctx.moveTo(-150, 200); ctx.bezierCurveTo(-155, 30 + tired * 46, -70, 10 + tired * 50, 0, 10 + tired * 50); ctx.bezierCurveTo(70, 10 + tired * 50, 155, 30 + tired * 46, 150, 200); ctx.fill();
  box(ctx, hx - 28, hy + 50, 56, 80, 20, "#a4653f");
  at(ctx, hx, hy, 1, () => {
    box(ctx, -98, -92, 196, 210, 80, HAIR);
    box(ctx, -76, -72, 152, 166, 70, SKIN);
    ctx.fillStyle = HAIR; ctx.beginPath(); ctx.moveTo(-82, -18); ctx.bezierCurveTo(-60, -66, 20, -72, 82, -14); ctx.lineTo(84, -70); ctx.bezierCurveTo(50, -112, -50, -112, -84, -70); ctx.fill();
    const blink = Math.abs((t % 2.3) - 1.9) < 0.06 ? 0.1 : 1, lid = mix(1, 0.28, tired);
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(s * 31, 12, 8, 11 * blink * lid, 0, 0, 7); ctx.fillStyle = "#1d1214"; ctx.fill(); if (tired > 0.3) { ctx.strokeStyle = `rgba(80,40,50,${tired * 0.5})`; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(s * 31, 16, 17, 0.4, Math.PI - 0.4); ctx.stroke(); } }
    ctx.strokeStyle = "#6e3226"; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath();
    if (fresh && t > 2.6) ctx.arc(0, 38, 22, 0.3, Math.PI - 0.3); else if (tired > 0.25) ctx.arc(0, 66, 18, Math.PI + 0.5, -0.5); else { ctx.moveTo(-14, 52); ctx.lineTo(14, 52); } ctx.stroke();
    if (sun > 0) { ctx.globalAlpha = clamp(sun * 2); const y = mix(-90, 10, Math.min(1.05, sun)); box(ctx, -62, y - 20, 54, 42, 17, "#1d1214"); box(ctx, 8, y - 20, 54, 42, 17, "#1d1214"); ctx.fillStyle = "#1d1214"; ctx.fillRect(-78, y - 18, 156, 9); box(ctx, -54, y - 13, 18, 9, 4, "rgba(255,255,255,.6)"); box(ctx, 16, y - 13, 18, 9, 4, "rgba(255,255,255,.6)"); ctx.globalAlpha = 1; }
  });
  // The desk, and everything that lands on it.
  ctx.fillStyle = c.desk; ctx.fillRect(-w / 2, 190, w, h);
  ctx.fillStyle = "rgba(0,0,0,.10)"; ctx.fillRect(-w / 2, 190, w, 14);
  const sheet = (x, y, turn, s = 1) => at(ctx, x, y, s, () => { ctx.fillStyle = "rgba(0,0,0,.13)"; ctx.fillRect(-83, -17, 176, 50); box(ctx, -88, -25, 176, 50, 6, WHITE); ctx.fillStyle = "#b9bfcc"; ctx.fillRect(-66, -10, 72, 7); ctx.fillRect(-66, 5, 110, 7); }, { turn });
  if (fresh) {
    // Done after one tap: the bill becomes a paper plane.
    const fold = span(t, 2.15, 2.45), fly = ease.inOut(span(t, 2.45, 3.5));
    if (fold < 1) sheet(0, 232, 0, 1 - fold * 0.7);
    if (fold > 0 && fly < 1) at(ctx, mix(0, w * 0.62, fly), 225 - Math.sin(fly * 2.4) * 420, 1.25 * fold, () => { ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(95, -20); ctx.lineTo(-70, -60); ctx.lineTo(-35, -10); ctx.fill(); ctx.fillStyle = "#dfe6ff"; ctx.beginPath(); ctx.moveTo(95, -20); ctx.lineTo(-35, -10); ctx.lineTo(-40, 32); ctx.lineTo(-12, 2); ctx.fill(); }, { turn: -0.5 + fly * 0.3 });
    const cup = spring(t, 3.3, 9, 0.4), bowl = spring(t, 4.35, 9, 0.4), plant = spring(t, 5.0, 7, 0.35);
    if (cup > 0) at(ctx, -190, 222, cup, () => { box(ctx, -38, -66, 76, 84, 18, WHITE); ctx.strokeStyle = WHITE; ctx.lineWidth = 13; ctx.beginPath(); ctx.arc(42, -28, 19, -1.3, 1.3); ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = "rgba(255,255,255,.75)"; for (const x of [-14, 14]) { ctx.beginPath(); for (let y = 0; y < 60; y += 6) ctx.lineTo(x + Math.sin(y * 0.12 + t * 5) * 7, -84 - y); ctx.stroke(); } });
    if (bowl > 0) at(ctx, 20, 236, bowl, () => { for (let i = 0; i < 5; i++) dot(ctx, -44 + i * 22, -34 - (i % 2) * 8, 20, ["#ffe08a", "#58b96f", "#ffe08a", "#ff8a7a", "#ffe08a"][i]); ctx.fillStyle = "#2c5bff"; ctx.beginPath(); ctx.arc(0, -30, 78, 0, Math.PI); ctx.fill(); box(ctx, -84, -38, 168, 14, 7, "#2148d6"); });
    if (plant > 0) at(ctx, 200, 226, plant, () => { for (let i = -2; i <= 2; i++) at(ctx, 0, -50, 1, () => { ctx.fillStyle = i % 2 ? "#2fa35f" : "#48c47b"; ctx.beginPath(); ctx.ellipse(0, -62, 21, 66, 0, 0, 7); ctx.fill(); }, { turn: i * 0.46 + Math.sin(t * 2 + i) * 0.03 }); box(ctx, -42, -56, 84, 76, 16, WHITE); });
  } else {
    // One bill, then another, then a wall of them.
    sheet(0, 236, 0);
    for (let i = 0; i < 34; i++) { const at0 = START + 0.5 + 4.4 * (i / 34) ** 0.7, k = move(t, at0, at0 + 0.22), side = i % 2 ? 1 : -1, n = Math.floor(i / 2); if (k) sheet(side * (196 + (rand(i) - 0.5) * 34), 226 - n * 25 - (1 - k) * 420, (rand(i + 5) - 0.5) * 0.14); }
    if (t > START) at(ctx, 62 + work * 15, 214, 1, () => { ctx.strokeStyle = "#a4653f"; ctx.lineWidth = 42; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(72, 30); ctx.lineTo(8, 4); ctx.stroke(); dot(ctx, 0, 0, 25, SKIN); ctx.strokeStyle = "#232838"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-26, 22); ctx.lineTo(16, -44); ctx.stroke(); });
  }
};

export default {
  seconds: 12,
  bpm: 110,
  poster: 6.3,
  grain: 0.006,
  make: (env) => {
    const { W, H, tall, cx } = env;
    return (ctx, t) => {
      // At the end the good day takes the whole picture.
      const win = move(t, 7.25, 7.95, ease.inOut), open = move(t, -0.2, 0.5), cut = tall ? mix(H / 2, 0, win) : mix(W / 2, 0, win), z = tall ? 1.55 : 1.55;
      const draw = (c, fresh, x, y, w, h) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x + w / 2, y + h / 2 + (tall ? (fresh ? mix(-8, 60, win) : 40) : 90)); const k = z * (tall ? 0.98 : 1) * mix(1.06, 1, open) * (fresh ? mix(1, tall ? 1.15 : 1.1, win) : 1); ctx.scale(k, k); half(ctx, c, t, w / k + 4, (h / k) * 1.4, fresh); ctx.restore(); };
      const hide = move(t, 8.15, 8.55, ease.inOut);
      if (cut > 0) tall ? draw(OLD, false, 0, cut - H / 2, W, H / 2) : draw(OLD, false, cut - W / 2, 0, W / 2, H);
      tall ? draw(NEW, true, 0, cut, W, H - cut) : draw(NEW, true, cut, 0, W - cut, H);
      // The line between them, and one clock for both.
      if (cut > 1) { ctx.fillStyle = WHITE; tall ? ctx.fillRect(0, cut - 9, W, 18) : ctx.fillRect(cut - 9, 0, 18, H); }
      const ck = spring(t, 0.15, 9, 0.3) * (1 - move(t, 7.2, 7.5, ease.in));
      if (ck > 0.01) at(ctx, cx, tall ? H / 2 : 130, ck, () => { ctx.shadowColor = "rgba(20,10,30,.25)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; box(ctx, -165, -68, 330, 136, 68, WHITE); ctx.shadowColor = "transparent"; label(ctx, clock(t), 0, 32, 92, "#1d1a22", { align: "center", weight: 700 }); });
      // Words sit on a dark bar, because there is a lot going on behind them.
      const say = (text, from, to, y, accent) => { const k = move(t, from, from + 0.35) * (1 - move(t, to, to + 0.25, ease.in)); if (k > 0.01) { ctx.globalAlpha = k; box(ctx, cx - (tall ? 430 : 470) * mix(0.9, 1, k), y - 104, (tall ? 860 : 940) * mix(0.9, 1, k), 148, 74, "#1d1a22"); ctx.globalAlpha = 1; } words(ctx, t, text, { x: cx, y, size: tall ? 88 : 92, at: from + 0.05, out: to, color: WHITE, accent }); };
      say("Same job.", 0.55, 2.0, tall ? 1556 : 980, "#ffc93d");
      say("*Very* different day.", 4.9, 6.95, tall ? 1556 : 980, "#ffc93d");
      if (hide > 0) {
        ctx.fillStyle = NEW.back; ctx.fillRect(0, mix(H, 0, hide), W, H);
        const o = { x: cx, color: NEW.ink, accent: "#2c5bff" };
        // The plane comes back with the name.
        const f = ease.inOut(span(t, 8.45, 10.1)), fx = mix(-140, W + 200, f), fy = (tall ? 560 : 260) - Math.sin(f * Math.PI) * 130;
        ctx.setLineDash([4, 30]); ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.strokeStyle = "rgba(42,22,6,.4)"; ctx.beginPath(); for (let u = 0; u <= f; u += 0.01) ctx.lineTo(mix(-140, W + 200, u), (tall ? 560 : 260) - Math.sin(u * Math.PI) * 130); ctx.stroke(); ctx.setLineDash([]);
        at(ctx, fx, fy, 1.5, () => { ctx.fillStyle = WHITE; ctx.beginPath(); ctx.moveTo(95, -20); ctx.lineTo(-70, -60); ctx.lineTo(-35, -10); ctx.fill(); ctx.fillStyle = "#dfe6ff"; ctx.beginPath(); ctx.moveTo(95, -20); ctx.lineTo(-35, -10); ctx.lineTo(-40, 32); ctx.lineTo(-12, 2); ctx.fill(); }, { turn: mix(-0.25, 0.4, f) });
        words(ctx, t, "Billow", { ...o, y: tall ? 950 : 640, size: tall ? 330 : 360, weight: 760, track: -0.055, at: 8.55 });
        words(ctx, t, tall ? "Send the invoice.\n*Keep* *the* *day.*" : "Send the invoice. *Keep* *the* *day.*", { ...o, y: tall ? 1110 : 810, size: tall ? 88 : 80, weight: 560, at: 9.15, lead: 1.15 });
        signoff(ctx, env, t, 10.1, NEW.ink);
      }
    };
  },
  music: (m) => {
    // Two songs at once: a tired machine and a sunny guitar. In the end only the sun is left.
    const s = (x) => (x * 110) / 60, sun = [64, 67, 71, 72, 71, 67, 69, 67];
    m.pop(s(0.15), 1, 72); m.every(0, 3, 0.5, (b, i) => m.click(b, i % 2 ? 0.5 : 0.9));
    m.every(s(1.7), 13, 0.25, (b) => m.click(b, 0.45));
    m.every(3.2, 13, 1, (b, i) => { m.bass(b, 31 - (i % 2), 0.4, 0.5); m.paper(b + 0.5, 0.8); m.paper(b, 0.5); });
    m.whoosh(s(2.6), 1); m.bell(s(2.2), 84, 0.9, 0.8);
    m.every(5, 15, 1, (b, i) => { m.kick(b, 0.75); m.snap(b + 0.5, 0.7); m.bass(b, [36, 33, 41, 43][i % 4], 0.7, 0.8); });
    m.every(5, 15, 0.5, (b, i) => m.pluck(b, sun[i % 8], 0.9, 0.3));
    [3.3, 4.35, 5, 5.35].forEach((x, i) => m.pop(s(x), 1, 72 + i * 4));
    m.rise(s(6.2), s(7.6), 0.7); m.whoosh(s(7.6), 1, 0.6); m.boom(s(7.7), 0.8);
    m.every(14, 16, 0.5, (b) => m.hat(b + 0.25, 0.8));
    m.whoosh(s(8.4), 0.8); m.boom(s(8.55), 0.8);
    m.pad(s(8.55), [48, 60, 64, 67, 71], 6, 1.1, 2000);
    m.roll(s(8.6), [60, 64, 67, 72, 76, 79], "pluck", 1.1, 0.09);
    m.every(17, 21.5, 1, (b, i) => { m.kick(b, 0.5); m.snap(b + 0.5, 0.6); m.pluck(b, sun[i], 0.7); m.pluck(b + 0.5, sun[i + 3] + 12, 0.5); });
    m.bass(s(8.55), 36, 3, 1);
  },
};
