// 2.5D: a tired runner, a dusty road, and a much better idea.
import { blink, clay, cloud3, ease, mix, orb, put, puff, rand, sky, slab, span, story, tilt, tree3, tube, tune, world } from "../../kit/story.js";
import { inked, person } from "../../kit/flat.js";
import { spoken } from "../../kit/doc.js";
import { firstCar } from "../../kit/old.js";

const A = [["In", 0.3], ["1904,", 0.45], ["a", 0.85], ["runner", 0.95], ["got", 1.25], ["tired.", 1.45]], B = [["So", 2.1], ["he", 2.25], ["took", 2.4], ["a", 2.65], ["car.", 2.75]];
export default story({
  line: "Nice try, runner.", shade: [0.3, 0.5], bpm: 120, poster: 3,
  music: (m, s) => { tune(m, { mood: "play", key: 48 }); m.every(s(0), s(1.5), 0.5, (b) => m.wood(b, 60, 0.5)); m.whoosh(s(1.7), 0.8); [1.9, 2.1].forEach((a) => m.keys(s(a), 62, 1)); m.every(s(2.1), s(4.2), 0.5, (b) => m.kick(b, 0.35)); },
  scene: (env) => {
    const s = world(env, { floor: "#d9a766", back: 1.5, fov: 30, light: { from: [-5, 8, 7], strength: 2.7, reach: 9, color: "#fff0cf" }, fill: "#a9bddb" }), road = put(slab(80, 0.04, 2.9, 0.02, clay("#ecc992")), 0, 0, 0.1, s.scene);
    const far = [...Array(9)].map((_, i) => put(orb(2.6 + rand(i) * 1.6, clay(["#b9b85c", "#9fae54", "#c9a75a"][i % 3]), 1.5, 0.62, 1), -16 + i * 4.4, -0.5, -9 - rand(i * 3) * 4, s.scene)), side = [...Array(16)].map((_, i) => put(i % 3 ? tree3(1.3 + rand(i) * 1.2, ["#7f9f4a", "#94ab50"][i % 2]) : tube(0.06, 0.08, 1, clay("#8a5a3a"), 10), -12 + i * 1.9, i % 3 ? 0 : 0.5, i % 2 ? -2.6 - rand(i) * 2 : -2.1, s.scene)), rocks = [...Array(30)].map((_, i) => put(orb(0.05 + rand(i) * 0.09, clay("#c08a55")), -12 + rand(i * 5) * 28, 0.03, 1.8 + rand(i * 7) * 2.6, s.scene)), clouds = [[-6, 3.5, -14], [3.2, 3.9, -16], [10, 3.3, -15]].map((p) => put(cloud3(1.5), ...p, s.scene)); void [far, side, rocks, clouds, road];
    const vest = (x) => { x.fillStyle = "#fff"; x.beginPath(); x.roundRect(-50, -410, 100, 78, 8); x.fill(); x.fillStyle = "#2b1b24"; x.font = "800 64px Geist"; x.textAlign = "center"; x.fillText("31", 0, -348); }, band = (x) => inked(x, "#fff", (p) => { p.moveTo(-97, -46); p.quadraticCurveTo(0, -78, 97, -46); p.lineTo(97, -20); p.quadraticCurveTo(0, -52, -97, -20); p.closePath(); }, 6);
    const runner = put(person({ top: "#e8564a", pants: "#e9b48c", shoes: "#fff", chest: vest, hat: band }), 0, 0, 0.35, s.scene), car = put(firstCar("#2f7f8f"), -9, 0, 0.1, s.scene), goggles = (x) => { inked(x, "#7a4a30", (p) => { p.moveTo(-104, -34); p.bezierCurveTo(-116, -150, 112, -156, 104, -36); p.quadraticCurveTo(0, -66, -104, -34); }, 9); }, driver = person({ top: "#6b5a48", hat: goggles, beard: (x) => inked(x, "#4a2c22", (p) => { p.moveTo(-28, 46); p.quadraticCurveTo(10, 22, 48, 46); p.quadraticCurveTo(10, 50, -28, 46); }, 5) }); s.add(driver);
    return (ctx, t, sub) => {
      const run = mix(-1.9, 0.6, span(t, 0, 1.7)), cx = t < 2.1 ? mix(-9, 0.1, ease.out(span(t, 1.15, 2))) : mix(0.1, 7.5, span(t, 2.1, 6)), inside = ease.inOut(span(t, 1.95, 2.3)), bump = Math.sin(t * 24) * 0.018; car.position.set(cx, bump, 0.1); car.wheels.forEach((w) => (w.rotation.z = -cx / 0.46));
      const jump = Math.sin(inside * Math.PI) * 0.6, puffing = Math.sin(t * 9); runner.position.set(mix(run, cx - 0.92, inside), mix(0, 0.34 + bump, inside) + jump, mix(0.35, 0.12, inside)); runner.scale.setScalar(mix(1, 0.94, inside));
      runner.redraw(inside < 0.4 ? { walk: t * 1.55, tip: 0.13 + puffing * 0.03, hands: [[-110 + puffing * 50, -310], [110 + puffing * 50, -330]], mouth: t > 1.55 ? "wow" : "open", eyes: t > 1.5 ? [-1, 0] : [0.3, 0.7], brow: -0.8, open: t > 1.5 ? 1 : 0.62 } : { hands: [[-150, -620 - Math.sin(t * 11) * 34], [96, -300]], mouth: "open", eyes: [Math.sin(t * 2), 0], tip: -0.05 + puffing * 0.02, open: 1 - blink(t, 1) });
      driver.position.set(cx + 0.04, 0.36 + bump, 0.06); driver.scale.setScalar(0.94); driver.redraw({ hands: [[40, -330], [118, -338]], mouth: t > 2.3 && t < 3 ? "open" : "smile", eyes: [t < 2.4 ? 0.2 : -0.9, 0], open: 1 - blink(t, 4) });
      const q = ease.inOut(span(t, 1.4, 2.4)), fx = mix(run * 0.8, cx, q); s.view([fx + mix(1.5, 1.9, q) - span(t, 2.4, 6) * 1.6, mix(1.25, 1.7, q), mix(5.4, 7.2, q)], [fx + (env.tall ? 0.15 : 0.2), mix(1.05, env.tall ? 1.3 : 1.6, q), 0], { far: mix(1.45, 1.68, q) }); runner.meet(s.camera); driver.meet(s.camera);
      sky(ctx, env.W, env.H, "#3f97dd", "#9fd3f3", "#fbe9bf"); s.paint(ctx, sub); if (t > 1.3) for (let i = 0; i < 7; i++) { const u = (t * 1.6 + i / 7) % 1; ctx.globalAlpha = (1 - u) * 0.55; puff(ctx, env.W * (env.tall ? 0.2 : 0.3) - u * 330, env.H * (env.tall ? 0.64 : 0.8) - u * 80 - i * 4, 40 + u * 90, "#f0d3a0"); } ctx.globalAlpha = 1; tilt(ctx, env.W, env.H, 0.58, 0.38, 7);
      spoken(ctx, env, t, [A, B], { shade: "rgba(40,20,10,.8)" });
    };
  },
});
