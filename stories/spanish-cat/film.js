// A Spanish lesson in one rhyme: a cat, a shoe, a duck and a plate.
import { animal, at, beat, lesson, oval, shape, thick } from "../../kit/lesson.js";
import { box, clamp, dot, mix, rand, spring } from "../../kit/util.js";

const CAT = { kind: "cat", fur: "#ff9d3c", dark: "#c9631a", pale: "#fff1dc", soft: "#ffc9a3", tail: (x, p) => thick(x, [[100, -140], [250, -150 - (p.hop ?? 0)], [236, -300]], 44, "#ff9d3c") }, DUCK = { kind: "duck", fur: "#ffd83d", dark: "#ff9a2e", pale: "#fff", soft: "#fff", shoes: "#ff9a2e" };
const shoe = (x, c = "#e8413c") => { shape(x, c, (p) => { p.moveTo(-230, -300); p.quadraticCurveTo(-130, -330, -40, -300); p.quadraticCurveTo(0, -170, 150, -150); p.quadraticCurveTo(280, -130, 270, -30); p.lineTo(-240, -30); p.closePath(); }); box(x, -250, -52, 530, 52, 24, "#fff"); for (const i of [0, 1, 2]) thick(x, [[-36 + i * 48, -236 + i * 34], [14 + i * 48, -262 + i * 34]], 15, "#fff"); dot(x, -140, -170, 40, "#fff"); };
const plate = (x, px, py, s = 1, c = "#fff") => { oval(x, px, py, 130 * s, 34 * s, c); oval(x, px, py - 3 * s, 84 * s, 19 * s, "#cfe3f5"); };
const detective = { ...CAT, shirt: "#8a6a4a", pants: "#5f4630", on: (x) => { shape(x, "#a98358", (p) => { p.moveTo(-150, -590); p.quadraticCurveTo(0, -770, 150, -590); }); oval(x, 0, -594, 212, 26, "#8a6a4a"); } }, waiter = { ...CAT, shirt: "#25203a", pants: "#25203a", chest: (x) => { shape(x, "#fff", (p) => { p.moveTo(-46, -336); p.lineTo(46, -336); p.lineTo(0, -190); }); for (const s of [-1, 1]) shape(x, "#e8413c", (p) => { p.moveTo(0, -306); p.lineTo(s * 46, -330); p.lineTo(s * 46, -282); }); } }, washer = { ...CAT, shirt: "#4aa8e0", pants: "#3a5f9e", chest: (x) => box(x, -92, -306, 184, 196, 34, "#fff") };
const glasses = (x) => { for (const s of [-1, 1]) box(x, s * 74 - 62, -540, 124, 78, 30, "#25203a"); thick(x, [[-20, -512], [20, -512]], 14, "#25203a"); };
export default lesson({
  line: "Four words. One rhyme.", key: 48, poster: 3.55,
  scenes: [
    { say: [["El", "the"], ["gato", "cat"], ["busca", "looks for"], ["un", "a"], ["zapato.", "shoe"]], back: "#6fc7f2", floor: "#4fb0e2", draw: (x, t) => {
      const sees = t > 1.15, look = sees ? 1 : Math.sin(t * 6); at(x, 290, 0, 0.62 + spring(t, 1.1, 12, 0.4) * 0.1, (q) => shoe(q), Math.sin(t * 12) * 0.03 * (sees ? 1 : 0));
      at(x, -150, 0, 1, (q) => animal(q, detective, { hop: sees ? beat(t) * 60 : beat(t) * 16, look: [look, sees ? 0.5 : 0.2], mouth: sees ? "wow" : "flat", tip: look * 0.05, hands: [[-170, -180], [mix(120, 210, (look + 1) / 2), -330]], front: true, hold: (h) => { const a = mix(120, 210, (look + 1) / 2); thick(h, [[a, -330], [a + 34, -400]], 22, "#5f4630"); dot(h, a + 64, -462, 76, "#5f4630"); dot(h, a + 64, -462, 58, "#dff3ff"); } }));
    } },
    { say: [["En", "in"], ["el", "the"], ["zapato", "shoe"], ["hay", "there is"], ["un", "a"], ["pato.", "duck"]], back: "#b7a6ff", floor: "#9a86f2", draw: (x, t) => {
      const up = spring(t, 0.95, 11, 0.45); at(x, 110, mix(60, -150, up), 0.7, (q) => animal(q, DUCK, { mouth: beat(t) > 0.5 ? "open" : "smile", look: [-0.9, 0.1], hands: [[-190, -360 - beat(t) * 120], [190, -360 - beat(t) * 120]] })); at(x, 185, 0, 1.06, (q) => shoe(q));
      at(x, -300, 0, 0.78, (q) => animal(q, { ...CAT, shirt: "#25b38a", pants: "#177a5e" }, { hop: up > 0 ? beat(t, 1) * 90 : 0, mouth: up > 0 ? "wow" : "flat", look: [1, 0.1], hands: up > 0 ? [[-190, -470], [180, -470]] : undefined }));
    } },
    { say: [["El", "the"], ["pato", "duck"], ["quiere", "wants"], ["un", "a"], ["plato.", "plate"]], back: "#ff8f8a", floor: "#f2706c", draw: (x, t) => {
      const b = beat(t), give = spring(t, 1.0, 11, 0.35); at(x, -270, 0, 0.84, (q) => animal(q, { ...DUCK, chest: (r) => shape(r, "#fff", (p) => { p.moveTo(-96, -336); p.lineTo(96, -336); p.quadraticCurveTo(90, -180, 0, -170); p.quadraticCurveTo(-90, -180, -96, -336); }) }, { hop: b * 20, mouth: b > 0.5 ? "open" : "smile", look: [0.9, 0], hands: [[-170, -300 - b * 90], [170, -300 - b * 90]], hold: (h) => { thick(h, [[-170, -300 - b * 90], [-170, -440 - b * 90]], 16, "#dfe7f0"); for (const s of [-1, 0, 1]) thick(h, [[-170 + s * 20, -450 - b * 90], [-170 + s * 20, -500 - b * 90]], 10, "#dfe7f0"); thick(h, [[170, -300 - b * 90], [170, -500 - b * 90]], 22, "#dfe7f0"); } }));
      at(x, 270, 0, 0.9, (q) => animal(q, waiter, { hop: b * 10, look: [-0.9, 0.2], hands: [[mix(-120, -235, give), mix(-230, -380, give)], [150, -180]], hold: (h) => { const px = mix(-120, -235, give), py = mix(-270, -424, give); plate(h, px, py, 0.8); } }));
    } },
    { say: [["¿Y", "and"], ["el", "the"], ["gato?", "cat"], ["¡Lava", "washes"], ["el", "the"], ["plato!", "plate"]], back: "#7adfc0", floor: "#4fc7a3", draw: (x, t) => {
      at(x, 290, 0, 0.64, (q) => animal(q, { ...DUCK, shirt: "#ff6fa5", on: glasses }, { tip: 0.1 + Math.sin(t * 6.3) * 0.05, hop: beat(t) * 24, hands: [[-150, -200], [210, -330]], hold: (h) => { box(h, 180, -430, 62, 92, 14, "#ffb84d"); thick(h, [[214, -430], [240, -500]], 9, "#fff"); } }));
      const w = Math.sin(t * 15) * 40; at(x, -60, 0, 0.96, (q) => animal(q, washer, { mouth: "flat", look: [0.2, 0.9], tip: Math.sin(t * 6.3) * 0.03, hands: [[-70, -230], [64 + w, -240]], front: true, hold: (h) => { at(h, 0, -210, 1, (r) => { dot(r, 0, 0, 92, "#fff"); dot(r, 0, 0, 60, "#cfe3f5"); }); for (const [a, b] of [[-76, -200], [70 + w, -222]]) dot(h, a, b, 42, "#ff6fa5"); } }));
      box(x, -480, -190, 240, 190, 26, "#dfe7f0"); for (let i = 0; i < 7; i++) plate(x, -360 + (i % 2) * 8, -196 - i * 24, 0.74); for (let i = 0; i < 14; i++) { const u = (t * (0.35 + rand(i) * 0.3) + rand(i + 9)) % 1; dot(x, -240 + rand(i + 3) * 360 + Math.sin(t * 3 + i) * 12, -190 - u * 420, (14 + rand(i + 5) * 22) * clamp((1 - u) * 3), "rgba(255,255,255,.8)"); }
    } },
  ],
  end: { back: "#a5e3f7", floor: "#7dd0ec", words: [["gato", "cat"], ["zapato", "shoe"], ["pato", "duck"], ["plato", "plate"]], draw: (x, t) => {
    const b = beat(t), a = Math.sin(t * 6.3); at(x, -190, 0, 1, (q) => animal(q, { ...CAT, shirt: "#7a5cf0", pants: "#4a36a8" }, { hop: b * 50, mouth: "grin", tip: a * 0.08, hands: [[-200, -430 - a * 60], [190, -430 + a * 60]] })); at(x, 240, 0, 0.84, (q) => animal(q, { ...DUCK, shirt: "#ff6fa5", on: glasses }, { hop: (1 - b) * 50, tip: -a * 0.08, hands: [[-200, -400 + a * 60], [200, -400 - a * 60]] }));
  } },
});
