// A dark screen full of falling signs. Then the signs find a shape.
import { clamp, corners, ease, glow, mix, rand, sky, span, story, tune } from "../../kit/story.js";

export default story({
  line: "Find the shape in it.", accent: "#ffb56b", bpm: 110, poster: 5,
  music: (m, s) => { tune(m, { mood: "tense", key: 42, scale: "minor" }); m.every(0, s(3.4), 0.25, (b, i) => m.click(b, 0.2 + rand(i) * 0.3)); m.roll(s(3.4), [74, 77, 81, 86, 89], "bell", 0.9, 0.08); },
  scene: ({ W, H, tall }) => {
    const C = 30, nx = Math.ceil(W / C), ny = Math.ceil(H / C), kinds = 14, tones = ["#27b5c2", "#dcfdff", "#ff6f9c", "#ffa256", "#ffe066", "#b58bff", "#fff3dc"];
    // Our own signs: a few strokes on a small grid, drawn once for every color.
    const signs = tones.map((c) => Array.from({ length: kinds }, (_, k) => { const a = Object.assign(document.createElement("canvas"), { width: 60, height: 60 }), x = a.getContext("2d"); x.scale(2, 2); Object.assign(x, { strokeStyle: c, lineWidth: 3.9, lineCap: "round", lineJoin: "round" }); const p = (n) => [7 + (n % 3) * 8, 5 + Math.floor(n / 3) * 9.5]; x.beginPath(); for (let i = 0; i < 3; i++) { x.moveTo(...p(Math.floor(rand(k * 7 + i) * 9))); x.lineTo(...p(Math.floor(rand(k * 11 + i * 3) * 9))); if (i < 2) x.lineTo(...p(Math.floor(rand(k * 5 + i * 9) * 9))); } if (k % 3 === 0) { const [q, r] = p(4); x.moveTo(q + 5, r); x.arc(q, r, 5, 0, 7); } x.stroke(); return a; }));
    const M = 400, mask = (() => { const a = Object.assign(document.createElement("canvas"), { width: M, height: M }), x = a.getContext("2d", { willReadFrequently: true }); x.translate(M / 2, M / 2); x.scale(M / 2, M / 2);
      for (const q of [-1, 1]) { x.save(); x.scale(q, 1); const shape = (c, f) => { x.fillStyle = c; x.beginPath(); f(); x.fill(); };
        shape("rgb(40,0,0)", () => { x.moveTo(0.04, -0.08); x.bezierCurveTo(0.2, -0.75, 0.75, -0.95, 0.95, -0.72); x.bezierCurveTo(1.04, -0.4, 0.75, 0.02, 0.05, 0.1); }); shape("rgb(80,0,0)", () => { x.moveTo(0.05, 0.04); x.bezierCurveTo(0.5, 0, 0.86, 0.2, 0.74, 0.5); x.bezierCurveTo(0.62, 0.9, 0.22, 0.72, 0.03, 0.18); });
        shape("rgb(120,0,0)", () => x.ellipse(0.62, -0.5, 0.17, 0.15, 0, 0, 7)); shape("rgb(120,0,0)", () => x.ellipse(0.44, 0.38, 0.13, 0.12, 0, 0, 7)); shape("rgb(160,0,0)", () => { x.moveTo(0.12, -0.16); x.quadraticCurveTo(0.3, -0.36, 0.46, -0.28); x.quadraticCurveTo(0.3, -0.06, 0.12, -0.02); }); x.restore(); }
      x.fillStyle = "rgb(200,0,0)"; x.beginPath(); x.ellipse(0, 0.06, 0.05, 0.44, 0, 0, 7); x.ellipse(0, -0.4, 0.075, 0.08, 0, 0, 7); x.fill(); x.strokeStyle = "rgb(200,0,0)"; x.lineWidth = 0.035; for (const q of [-1, 1]) { x.beginPath(); x.moveTo(0, -0.42); x.quadraticCurveTo(q * 0.08, -0.7, q * 0.24, -0.82); x.stroke(); } return x.getImageData(0, 0, M, M).data; })();
    const zone = (u, v) => (Math.abs(u) >= 1 || Math.abs(v) >= 1 ? 0 : mask[(Math.floor((v + 1) * M / 2) * M + Math.floor((u + 1) * M / 2)) * 4]);
    return (ctx, t) => {
      sky(ctx, W, H, "#04121c", "#06202c", "#030d16"); const form = span(t, 1.5, 3.4), full = ease.inOut(span(t, 3, 3.8)), R = tall ? 500 : 470, cx = W / 2, cy = tall ? 940 : 610, flap = 1 - 0.16 * full * (0.5 + 0.5 * Math.sin(t * 5)), line = mix(cy - R * 1.1, cy + R * 1.1, form);
      glow(ctx, cx, cy, R * 1.9, "255,110,130", 0.34 * form); glow(ctx, cx, cy, R * 1.1, "255,170,90", 0.22 * full);
      for (let i = 0; i < nx; i++) {
        const speed = 7 + rand(i * 3) * 10, long = 9 + rand(i * 5) * 16, loop = ny + long + 6;
        for (let j = 0; j < ny; j++) {
          const x = i * C + C / 2, y = j * C + C / 2, u = (x - cx) / (R * flap), v = (y - cy) / R, z = form > 0 ? zone(u, v) : 0, on = z && y < line + (rand(i * 7 + j * 3) - 0.5) * 120, k = Math.floor(rand(i * 13 + j * 7 + Math.floor(t * (on ? 1.5 : 5) + rand(i + j * 31) * 9)) * kinds);
          if (on) { const fresh = clamp(1 - (line - y) / 160) * (1 - full); const hue = { 40: 2, 80: 3, 120: 4, 160: 5, 200: 6 }[z] ?? 2; ctx.globalAlpha = 0.34 + 0.12 * full; ctx.fillStyle = tones[hue]; ctx.fillRect(x - C / 2, y - C / 2, C, C); ctx.globalAlpha = 0.9 + 0.1 * Math.sin(t * 6 + i + j); ctx.drawImage(signs[fresh > 0.5 ? 1 : hue][k], x - C / 2 - 2, y - C / 2 - 2, C + 4, C + 4); continue; }
          for (const q of [0, 0.5]) { const head = (t * speed + rand(i * 9) * loop + q * loop) % loop, d = head - j; if (d < 0 || d > long) continue; const a = d < 1 ? 1 : (1 - d / long) * 0.85; ctx.globalAlpha = a * (1 - full * (y < H * 0.3 ? 0.9 : 0.72)) * (v * v + u * u < 1.3 ? 1 - form * 0.55 : 1); ctx.drawImage(signs[d < 1 ? 1 : 0][k], x - C / 2, y - C / 2, C, C); break; }
        }
      }
      ctx.globalAlpha = 1; for (let i = 0; i < 26; i++) { const q = (t * 0.35 + rand(i)) % 1, a = rand(i * 3) * 6.28, d = R * (0.7 + q * 0.9); ctx.globalAlpha = full * Math.sin(q * 3.14) * 0.9; const s = 16 + rand(i) * 16; ctx.drawImage(signs[2 + (i % 3)][i % kinds], cx + Math.cos(a) * d * 1.2, cy + Math.sin(a) * d * 0.6 - q * 40, s, s); } ctx.globalAlpha = 1;
      corners(ctx, W, H, 0.5, "0,6,12");
    };
  },
});
