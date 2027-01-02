// A gray room, one door, and a world of color behind it.
import { dot, ease, glow, mix, move, poly, puff, rand, ridge, sky, span, story, tree, tune, walker } from "../../kit/story.js";

export default story({
  line: "Open something new.", bpm: 100, poster: 2.9,
  music: (m, s) => { tune(m, { mood: "epic", key: 48, scale: "dream" }); m.click(s(0.9), 1); m.whoosh(s(1.8), 1, 0.8); m.roll(s(1.9), [72, 76, 79, 84, 88], "bell", 0.9, 0.12); },
  scene: ({ W, H, tall }) => (ctx, t) => {
    const cx = W / 2, floor = tall ? 1390 : 850, dw = tall ? 430 : 330, dh = tall ? 860 : 620, go = ease.inOut(span(t, 1.8, 4)), zoom = mix(1, tall ? 2.35 : 5.95, go), open = ease.inOut(span(t, 0.9, 2));
    const land = (x, y, w, h) => {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
      sky(ctx, W, H, "#36a9f0", "#9be3f5", "#fff3c4"); const hz = floor - dh * 0.26; dot(ctx, cx + dw * 0.22, hz - dh * 0.42, dw * 0.13, "#fff7c9"); glow(ctx, cx + dw * 0.22, hz - dh * 0.42, dw * 0.9, "255,240,180", 0.7);
      for (let i = 0; i < 3; i++) puff(ctx, cx + (i - 1) * dw * 0.55 + t * 12, hz - dh * (0.33 + (i % 2) * 0.17), dw * 0.16, "rgba(255,255,255,.92)");
      ridge(ctx, W, H, hz, dh * 0.08, "#5bc47a", 2, 0, dw * 0.6); ridge(ctx, W, H, hz + dh * 0.07, dh * 0.05, "#2fa866", 5, 0, dw * 0.45);
      poly(ctx, [[cx - dw * 0.02, hz + dh * 0.06], [cx + dw * 0.04, hz + dh * 0.06], [cx + dw * 0.3, H], [cx - dw * 0.34, H]], "#ffd35c");
      for (let i = 0; i < 46; i++) { const z = rand(i * 3) ** 0.7, fx = cx + (rand(i) - 0.5) * dw * 2.4, fy = hz + dh * (0.1 + z * 0.3), r = dw * (0.012 + z * 0.016); if (Math.abs(fx - cx) < dw * (0.05 + z * 0.2)) continue; ctx.strokeStyle = "#1d8a50"; ctx.lineWidth = r * 0.5; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy + r * 4); ctx.stroke(); for (let p = 0; p < 5; p++) dot(ctx, fx + Math.cos(p * 1.257 + Math.sin(t * 2 + i) * 0.3) * r, fy + Math.sin(p * 1.257) * r, r * 0.7, ["#ff4f6d", "#ff9f1c", "#b15cff", "#fff"][i % 4]); dot(ctx, fx, fy, r * 0.5, "#ffe066"); }
      for (let i = 0; i < 5; i++) { const a = t * 1.3 + i * 1.7, bx = cx + Math.sin(a * 0.7 + i) * dw * 0.5, by = hz - dh * 0.05 + Math.cos(a) * dh * 0.1, f = Math.abs(Math.sin(t * 13 + i)); for (const q of [-1, 1]) { ctx.fillStyle = ["#ff7ac0", "#ffb02e", "#7a6cff"][i % 3]; ctx.beginPath(); ctx.ellipse(bx + q * 7 * f, by, 8 * f + 1, 11, q * 0.5, 0, 7); ctx.fill(); } }
      ctx.restore();
    };
    const fy = floor - dh * mix(0.45, tall ? 0.45 : 0.2, go); ctx.translate(cx, mix(fy, tall ? fy : H / 2, go)); ctx.scale(zoom, zoom); ctx.translate(-cx, -fy);
    sky(ctx, W, floor, "#6d6d6d", "#8c8c8c"); ctx.strokeStyle = "rgba(255,255,255,.09)"; ctx.lineWidth = 3; for (let x = cx % 90; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, floor); ctx.stroke(); }
    ctx.fillStyle = "#4b4b4b"; ctx.fillRect(-W, floor, W * 3, H); ctx.fillStyle = "#3f3f3f"; ctx.fillRect(-W, floor - 46, W * 3, 46);
    for (const [x, c] of [[-1, "#585858"], [1, "#555"]]) { const px = cx + x * dw * (tall ? 0.93 : 1.35); ctx.fillStyle = "#3a3a3a"; ctx.fillRect(px - 70, floor - dh * 0.82, 140, 180); ctx.fillStyle = c; ctx.fillRect(px - 54, floor - dh * 0.82 + 16, 108, 148); tree(ctx, px, floor - dh * 0.82 + 150, 110, "#8d8d8d", "#777"); }
    ctx.fillStyle = "#2f2f2f"; ctx.fillRect(cx - dw / 2 - 26, floor - dh - 26, dw + 52, dh + 26);
    land(cx - dw / 2, floor - dh, dw, dh);
    const e = (1 - open) * dw; ctx.fillStyle = "#5e5e5e"; poly(ctx, [[cx - dw / 2, floor - dh], [cx - dw / 2 + e, floor - dh - open * 30], [cx - dw / 2 + e, floor + open * 34], [cx - dw / 2, floor]], "#616161"); if (e > 40) { for (const q of [0.12, 0.54]) { ctx.fillStyle = "#555"; ctx.fillRect(cx - dw / 2 + e * 0.16, floor - dh * (1 - q), e * 0.68, dh * 0.33); } dot(ctx, cx - dw / 2 + e * 0.88, floor - dh * 0.46, 15, "#c9c9c9"); }
    ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = open * 0.75; const g = ctx.createLinearGradient(0, floor, 0, H); g.addColorStop(0, "#ffe9a6"); g.addColorStop(1, "rgba(120,220,255,0)"); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - dw / 2, floor); ctx.lineTo(cx + dw / 2, floor); ctx.lineTo(cx + dw * 1.1, H); ctx.lineTo(cx - dw * 1.1, H); ctx.fill(); ctx.restore();
    const c = open, mixc = (a, b) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], c))).join(",")})`, wx = cx + mix(dw * 0.1, 0, go), wy = floor + mix(70, tall ? -dh * 0.02 : -48, go), wh = mix(tall ? 480 : 370, tall ? 250 : 92, go);
    walker(ctx, wx, wy, wh, { k: t * 1.1, stand: t < 1.8 || t > 4.1, coat: mixc([120, 120, 120], [232, 64, 80]), pants: mixc([60, 60, 60], [38, 62, 120]), skin: mixc([170, 170, 170], [217, 160, 122]), hair: "#2a2322", long: true, hand: t < 1.5 ? [26 * move(t, 0.3, 0.9) + 4, -62] : undefined });
  },
});
