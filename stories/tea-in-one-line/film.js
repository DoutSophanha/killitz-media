// One line without a break: a teapot, a cup, the steam, and a happy face.
import { dot, ease, line, mix, span, story, tune } from "../../kit/story.js";

const D = "M-1500 260 L-330 260 L-520 260 C-600 250 -640 200 -648 140 C-830 180 -830 -90 -612 -20 C-580 -70 -530 -100 -485 -105 C-480 -150 -440 -165 -410 -165 C-460 -222 -360 -222 -410 -165 C-375 -165 -335 -150 -332 -105 C-290 -95 -250 -60 -235 -15 C-175 -20 -175 -115 -105 -135 L-72 -112 C-130 -60 -125 90 -213 125 C-235 200 -290 255 -330 260 L100 260 C140 272 340 272 380 260 L190 250 C120 230 95 150 95 60 C95 92 385 92 385 60 C385 80 382 100 376 120 C480 70 495 205 350 192 C330 225 310 245 290 250 L190 250 L290 250 C360 230 385 150 385 60 C385 34 300 32 250 34 C170 -40 310 -80 250 -150 C205 -210 280 -285 360 -250 C430 -215 400 -140 350 -170 C310 -200 400 -330 600 -330 C540 -310 518 -250 522 -190 C518 -165 495 -140 468 -98 C462 -82 486 -76 508 -78 C502 -60 486 -56 487 -44 C500 -34 530 -34 556 -56 C530 -30 500 -22 498 -6 C500 10 516 12 514 28 C508 66 544 92 600 80 C650 68 690 40 704 -10 C750 -20 780 -120 730 -130 C700 -132 696 -90 712 -64 L640 -130 C640 -190 545 -190 545 -130 C545 -70 640 -70 640 -130 L712 -100 C690 20 680 150 740 260 L1600 260";
export default story({
  line: "Tea, in one line.", ink: "#fff3dd", glowing: false, bpm: 84, poster: 5,
  music: (m, s) => { tune(m, { mood: "calm", key: 53 }); m.whoosh(s(0.1), 3.4, 0.25); m.bell(s(3.9), 89, 0.8); },
  scene: ({ W, H, tall }) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path"); el.setAttribute("d", D); const all = el.getTotalLength(), pts = Array.from({ length: 1400 }, (_, i) => { const p = el.getPointAtLength((i / 1399) * all); return [p.x, p.y]; });
    const shape = (d) => new Path2D(d), pot = shape("M-520 262 C-640 240 -690 60 -590 -50 C-530 -115 -310 -115 -250 -40 C-180 60 -230 240 -330 262 Z"), cup = shape("M95 62 C95 92 385 92 385 62 C385 150 360 230 290 252 L190 252 C120 230 95 150 95 62 Z"), tea = shape("M95 60 C95 30 385 30 385 60 C385 92 95 92 95 60 Z"), face = shape("M600 -330 C540 -310 518 -250 522 -190 C518 -165 495 -140 468 -98 C462 -82 486 -76 508 -78 C502 -60 486 -56 487 -44 L556 -56 L498 -6 C500 10 516 12 514 28 C508 66 544 92 600 80 C630 74 660 60 680 36 C672 120 690 200 740 262 L880 262 C860 100 860 -40 850 -160 C820 -300 720 -350 600 -330 Z"), hair = shape("M560 -312 C620 -400 800 -390 862 -270 C930 -180 890 -60 930 40 C960 130 930 200 960 262 L740 262 C690 180 690 60 722 -50 C760 -60 760 -130 724 -130 C680 -180 600 -230 560 -312 Z");
    return (ctx, t) => {
      const k = mix(0.2, 1, ease.inOut(span(t, 0, 3.9)) * 0.35 + span(t, 0, 3.9) * 0.65), i = Math.min(1399, Math.floor(k * 1399)), pull = ease.inOut(span(t, 3, 4.1)), head = pts[i];
      ctx.fillStyle = "#0f5f4c"; ctx.fillRect(0, 0, W, H); dot(ctx, W * 0.5, tall ? 930 : 610, tall ? 760 : 940, "#126b56");
      const z = mix(tall ? 0.98 : 1.28, tall ? 1.04 : 0.97, pull), fx = mix(mix(tall ? -450 : -330, tall ? 280 : 250, ease.inOut(span(t, 1, 2.5))), tall ? 500 : 62, pull), fy = mix(40, -20, pull); ctx.translate(W / 2, tall ? 930 : 620); ctx.scale(z, z); ctx.translate(-fx, -fy);
      const fill = (p, c, a, dx = 14, dy = 12) => { const q = ease.out(span(t, a, a + 0.9)); if (!q) return; ctx.save(); ctx.globalAlpha = q; ctx.translate(dx, dy + (1 - q) * 30); ctx.fillStyle = c; ctx.fill(p); ctx.restore(); };
      const sun = ease.back(span(t, 0.1, 0.8)); dot(ctx, -430, 40, 300 * sun, "#1a8068"); dot(ctx, 560, -40, 330 * ease.back(span(t, 3.1, 3.9)), "#1a8068"); fill(pot, "#ff7a4f", 0); fill(tea, "#ffb93e", 1.9, 6, 4); fill(cup, "#ffc9b0", 2); fill(face, "#f09a72", 3.1, 8, 4); fill(hair, "#3a1d2b", 3.2, 4, 2);
      const fog = span(t, 3.5, 4.1); if (fog) { ctx.globalAlpha = fog * 0.85; dot(ctx, 592, -130, 44, "#e8fff6"); ctx.globalAlpha = fog * 0.5; dot(ctx, 596, 2, 24, "#ff6a4d"); ctx.globalAlpha = 1; }
      line(ctx, pts, "#fff3dd", 13, { k }); if (k < 1) { dot(ctx, ...head, 17, "#fff3dd"); dot(ctx, ...head, 30, "rgba(255,243,221,.25)"); }
    };
  },
});
