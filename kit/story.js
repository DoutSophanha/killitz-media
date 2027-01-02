// The small stage for the 6 second story clips in stories/. Every clip has the same frame: a scene, one line, our logo.
// Flat helpers draw on the canvas. 3D helpers make things for a scene from stage3d.js. Nothing remembers anything between two frames.
import { THREE, slab, stage } from "./stage3d.js";
import { clamp, dot, ease, font, mix, move, rand, signoff, span, words } from "./util.js";

export const SECONDS = 6;
const wrap = (ctx, text, size, width) => {
  font(ctx, size);
  const rows = [""];
  for (const w of text.split(" ")) {
    const longer = `${rows.at(-1)} ${w}`.trim();
    if (rows.at(-1) && ctx.measureText(longer.replaceAll("*", "")).width > width) rows.push(w);
    else rows[rows.length - 1] = longer;
  }
  return rows.join("\n");
};
/** `ink` is the color of the line. `logo` is the color of the logo, if it needs another one. `scene(env)` returns `draw(ctx, t, sub)`. The top of the picture must stay calm after 3.9 seconds. `shade` is [top, bottom]: a soft dark fade behind white words on a bright picture, such as [0.5, 0.4]. `tall` moves a 3D camera further back on a tall picture: 1.2 is 20 percent. */
export const story = ({ line, ink = "#fff", accent = ink, logo = ink, poster = 3.4, at = 3.9, bpm = 100, scene, music, grain = 0.014, glowing = ink === "#fff", shade = [0, 0], tall = 1 }) => ({
  seconds: SECONDS, fps: 30, small: true, rate: 3, bpm, poster, grain, music: (m) => music(m, (s) => (s * bpm) / 60),
  async make(env) {
    env.step = tall;
    const draw = await scene(env), size = env.tall ? 92 : 80;
    let text;
    return (ctx, t, sub) => {
      ctx.save();
      draw(ctx, t, sub);
      ctx.restore();
      const dim = move(t, at - 0.3, at + 0.4);
      if (dim > 0) [[0, env.H * 0.34, shade[0]], [env.H, env.H * (env.tall ? 0.62 : 0.8), shade[1]]].forEach(([from, to, a]) => {
        if (!a) return;
        const g = ctx.createLinearGradient(0, from, 0, to);
        g.addColorStop(0, `rgba(22,16,44,${a * dim})`);
        g.addColorStop(0.5, `rgba(22,16,44,${a * dim * (env.tall ? 0.95 : 0.7)})`);
        g.addColorStop(1, "rgba(22,16,44,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, Math.min(from, to), env.W, Math.abs(to - from));
      });
      ctx.save();
      text ??= wrap(ctx, line, size, env.tall ? 880 : 1500);
      if (glowing) Object.assign(ctx, { shadowColor: "rgba(0,0,0,.45)", shadowBlur: 34 });
      words(ctx, t, text, { x: env.W / 2, y: env.tall ? 360 : 168, size, at, color: ink, accent });
      signoff(ctx, env, t, at + 0.35, logo);
      ctx.restore();
    };
  },
});

// ---------------------------------------------------------------- music
const CHORDS = { major: [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17]], minor: [[0, 3, 7, 10], [8, 12, 15, 19], [3, 7, 10, 14], [10, 14, 17, 20]], dream: [[0, 7, 11, 16], [5, 12, 16, 21], [0, 7, 14, 16], [7, 14, 17, 23]] };
/** A short tune. `mood` is calm, play, epic, night, groove or tense. `key` is the lowest note of the song. */
export const tune = (m, { mood = "calm", key = 48, scale = "major", turn = 0, from = 0 } = {}) => {
  const end = m.beats, bar = end / 4, list = CHORDS[scale];
  for (let c = 0; c < 4; c++) {
    const b = c * bar, chord = list[(c + turn) % 4].map((n) => n + key), low = chord[0] - 12 - (chord[0] - key > 7 ? 12 : 0);
    if (b + bar <= from) continue;
    if (mood === "calm") {
      m.pad(b, chord.map((n) => n + 12), bar, 0.9, 900);
      m.every(b, b + bar, 0.5, (x, i) => m.keys(x, chord[[0, 2, 1, 3, 2, 1][i % 6]] + 12, i ? 0.5 : 0.8));
      m.bass(b, low, bar * 0.8, 0.6);
      m.bell(b + bar * 0.5, chord[(c * 2 + 1) % 4] + 24, 0.5);
    } else if (mood === "play") {
      m.every(b, b + bar, 0.5, (x, i) => { m.wood(x, chord[[0, 2, 3, 1, 2, 3][i % 6]] + 24, i % 2 ? 0.5 : 0.85); i % 2 && m.hat(x, 0.5); });
      m.every(b, b + bar, 1, (x, i) => { m.bass(x, i % 2 ? low + 7 : low, 0.35, 0.8); i % 2 ? m.snap(x, 0.6) : m.kick(x, 0.55); });
      m.roll(b, chord.map((n) => n + 12), "pluck", 0.5);
    } else if (mood === "epic") {
      m.pad(b, [low, ...chord, chord[2] + 12], bar, 1.3, 700 + c * 500);
      m.boom(b, 0.7 + c * 0.08);
      m.every(b, b + bar, 0.5, (x, i) => { m.pluck(x, chord[i % 4] + 12, 0.35 + c * 0.08); i % 2 === 0 && m.kick(x, 0.35 + c * 0.1); });
      m.bass(b, low, bar * 0.9, 0.9);
    } else if (mood === "night") {
      m.pad(b, chord, bar, 1.2, 620);
      m.bass(b, low, bar * 0.9, 0.6);
      m.every(b, b + bar, 1, (x, i) => { m.bell(x + 0.5, chord[(i * 2 + c) % 4] + 24, 0.45); m.brush(x, 0.5); });
    } else if (mood === "groove") {
      m.every(b, b + bar, 1, (x, i) => { m.kick(x, 0.95); m.hat(x + 0.5, 0.8); (Math.round(x) % 2) && m.clap(x, 0.7); m.bass(x + 0.5, low, 0.3, 0.9); i % 2 && m.hat(x + 0.75, 0.4); });
      m.roll(b, chord.map((n) => n + 12), "keys", 0.6, 0.02);
      m.roll(b + bar * 0.5 + 0.25, chord.map((n) => n + 12), "pluck", 0.45, 0.02);
    } else {
      m.pad(b, [low, low + 7, chord[1]], bar, 1.1, 420 + c * 260);
      m.every(b, b + bar, 0.5, (x, i) => m.bass(x, low + (i % 4 === 3 ? 1 : 0), 0.2, 0.5 + c * 0.1));
      m.every(b, b + bar, 1, (x) => m.click(x, 0.35));
    }
  }
  m.roll(end * 0.72, list[turn % 4].map((n) => n + key + 24), "bell", 0.5, 0.06);
};

// ---------------------------------------------------------------- flat
export const sky = (ctx, W, H, ...colors) => {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  colors.forEach((c, i) => g.addColorStop(i / Math.max(1, colors.length - 1), c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
};
/** Soft light. `rgb` is a text such as "255,220,150". */
export const glow = (ctx, x, y, r, rgb, a = 1, how = "screen") => {
  if (a <= 0 || r <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = how;
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(0.35, `rgba(${rgb},${a * 0.42})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.restore();
};
export const poly = (ctx, points, color) => {
  ctx.beginPath();
  points.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](x, y));
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
};
export const line = (ctx, points, color, width, { dash, k = 1, cap = "round" } = {}) => {
  const all = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
  let left = all.reduce((a, b) => a + b, 0) * clamp(k);
  ctx.save();
  Object.assign(ctx, { strokeStyle: color, lineWidth: width, lineCap: cap, lineJoin: "round" });
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  let end = points[0];
  for (let i = 0; i < all.length && left > 0; left -= all[i], i++) { const u = Math.min(1, left / (all[i] || 1)); end = [mix(points[i][0], points[i + 1][0], u), mix(points[i][1], points[i + 1][1], u)]; ctx.lineTo(...end); }
  ctx.stroke();
  ctx.restore();
  return end;
};
/** The height of soft hills at x. */
export const rise = (x, amp, n = 1, long = 520) => (Math.sin(x / long + n * 2.1) * 0.6 + Math.sin(x / (long * 0.43) + n * 5.7) * 0.28 + Math.sin(x / (long * 0.19) + n * 9.1) * 0.12) * amp;
export const ridge = (ctx, W, H, y, amp, color, n = 1, shift = 0, long = 520) => {
  ctx.beginPath();
  ctx.moveTo(-10, H + 10);
  for (let x = -10; x <= W + 20; x += 12) ctx.lineTo(x, y - rise(x + shift, amp, n, long));
  ctx.lineTo(W + 20, H + 10);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
};
export const puff = (ctx, x, y, s, color) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const [a, b, r] of [[-0.62, 0.06, 0.26], [-0.26, -0.12, 0.38], [0.2, -0.05, 0.33], [0.58, 0.08, 0.24]]) { ctx.moveTo(x + a * s + r * s, y + b * s); ctx.arc(x + a * s, y + b * s, r * s, 0, 7); }
  ctx.roundRect(x - s * 0.84, y + s * 0.02, s * 1.64, s * 0.3, s * 0.15);
  ctx.fill();
};
export const tree = (ctx, x, y, h, leaf, trunk = "#5a4038", kind = "round") => {
  ctx.fillStyle = trunk;
  ctx.fillRect(x - h * 0.035, y - h * 0.45, h * 0.07, h * 0.46);
  if (kind === "pine") for (let i = 0; i < 3; i++) poly(ctx, [[x, y - h * (1 - i * 0.2)], [x + h * (0.16 + i * 0.05), y - h * (0.62 - i * 0.2)], [x - h * (0.16 + i * 0.05), y - h * (0.62 - i * 0.2)]], leaf);
  else for (const [a, b, r] of [[0, -0.72, 0.27], [-0.17, -0.55, 0.2], [0.18, -0.56, 0.2], [0, -0.5, 0.2]]) dot(ctx, x + a * h, y + b * h, r * h, leaf);
};
export const home = (ctx, x, y, w, h, { wall = "#e8d5bd", roof = "#b5523b", glass = "#2c3550", lit = 0, door = "#5c3a2c", light = "#ffd98a" } = {}) => {
  ctx.fillStyle = wall;
  ctx.fillRect(x - w / 2, y - h, w, h);
  poly(ctx, [[x - w * 0.6, y - h], [x, y - h - w * 0.46], [x + w * 0.6, y - h]], roof);
  ctx.fillStyle = door;
  ctx.fillRect(x - w * 0.09, y - h * 0.5, w * 0.18, h * 0.5);
  for (const s of [-1, 1]) { ctx.fillStyle = glass; const a = [x + s * w * 0.29 - w * 0.1, y - h * 0.72, w * 0.2, h * 0.32]; ctx.fillRect(...a); if (lit) { ctx.save(); ctx.globalAlpha *= clamp(lit); ctx.fillStyle = light; ctx.fillRect(...a); ctx.restore(); } }
};
/** A row of tall buildings with windows. */
export const towers = (ctx, W, base, { color, n = 1, min = 200, max = 600, wide = 130, shift = 0, light = "#ffd98a", on = 0.35, gap = 0, cell = 30 } = {}) => {
  for (let i = Math.floor(shift / wide) - 1; i < (shift + W) / wide + 1; i++) {
    const h = mix(min, max, rand(i * 7.3 + n * 31)), w = wide * (0.82 + rand(i + n * 9) * 0.3) - gap, x = i * wide - shift;
    ctx.fillStyle = color;
    ctx.fillRect(x, base - h, w, h + 4);
    if (rand(i * 3.7 + n) > 0.6) ctx.fillRect(x + w * 0.45, base - h - 46, 5, 48);
    if (!on) continue;
    ctx.fillStyle = light;
    for (let a = cell * 0.6; a < w - cell * 0.6; a += cell) for (let b = cell * 0.7; b < h - cell; b += cell * 1.3) if (rand(i * 91 + a * 1.7 + b * 3.1 + n) < on) ctx.fillRect(x + a, base - h + b, cell * 0.38, cell * 0.55);
  }
};
/** A person from the side, `h` pixels high, feet at x, y. `k` counts steps of two. */
export const walker = (ctx, x, y, h, { k = 0, dir = 1, coat = "#3a3f55", pants = "#23263a", skin = "#d9a07a", hair = "#2a1d1a", shoes = "#15131a", run = 0, stand = false, lean = 0, hand, hand2, hat, long = false } = {}) => {
  const a = k * Math.PI * 2, s = h / 100;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s * dir, s);
  ctx.translate(0, stand ? 0 : -Math.abs(Math.cos(a)) * 2 * (1 + run * 1.4));
  Object.assign(ctx, { lineCap: "round", lineJoin: "round" });
  const limb = (from, p, l1, l2, swing, bend, color, width, end) => {
    const knee = [from[0] + Math.sin(swing) * l1, from[1] + Math.cos(swing) * l1], tip = [knee[0] + Math.sin(swing - bend) * l2, knee[1] + Math.cos(swing - bend) * l2];
    Object.assign(ctx, { strokeStyle: color, lineWidth: width });
    ctx.beginPath();
    ctx.moveTo(...from);
    ctx.lineTo(...knee);
    ctx.lineTo(...tip);
    ctx.stroke();
    end?.(tip, swing - bend);
  };
  const leg = (p) => limb([-1, -46], p, 21, 21, stand ? 0 : Math.sin(p) * (0.5 + run * 0.35), stand ? 0 : Math.max(0, Math.cos(p)) * (0.75 + run * 0.9), pants, 9.5, ([fx, fy], turn) => { ctx.save(); ctx.translate(fx, fy); ctx.rotate(-turn * 0.7); ctx.fillStyle = shoes; ctx.beginPath(); ctx.ellipse(3, 2, 7.5, 3.8, 0, 0, 7); ctx.fill(); ctx.restore(); });
  const arm = (p, to, dark) => {
    const fist = ([fx, fy]) => dot(ctx, fx, fy, 4, skin);
    if (to) { const from = [0, -74], d = Math.min(35, Math.hypot(to[0] - from[0], to[1] - from[1])), ang = Math.atan2(to[0] - from[0], to[1] - from[1]), q = Math.acos(clamp(d / 36, 0, 1)); limb(from, 0, 18, 18, ang - q, -2 * q, coat, 8, fist); }
    else limb([0, -74], p, 17, 16, stand ? -0.05 : -Math.sin(p) * (0.5 + run * 0.4), stand ? -0.15 : -0.3 - run * 1.2, coat, 8, fist);
    if (dark) { }
  };
  const turn = lean + run * 0.16;
  ctx.rotate(turn * 0.4);
  ctx.save(); ctx.rotate(turn * 0.6); arm(a + Math.PI, hand2, true); ctx.restore();
  leg(a + Math.PI);
  leg(a);
  ctx.rotate(turn * 0.6);
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(-9, -78);
  ctx.quadraticCurveTo(0, -86, 9, -78);
  ctx.lineTo(long ? 15 : 11, long ? -24 : -42);
  ctx.quadraticCurveTo(0, long ? -20 : -38, long ? -15 : -11, long ? -24 : -42);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = skin;
  ctx.fillRect(-3.5, -86, 7, 8);
  dot(ctx, 1, -92, 9, skin);
  ctx.beginPath();
  ctx.fillStyle = hair;
  ctx.arc(-0.5, -93.5, 9.6, 2.5, 6.15);
  ctx.quadraticCurveTo(2, -95, -4, -86);
  ctx.fill();
  hat?.(ctx);
  arm(a, hand);
  ctx.restore();
};
export const stars = (ctx, W, H, t, n = 140, color = "255,255,255", seed = 1) => {
  for (let i = 0; i < n; i++) dot(ctx, rand(i + seed) * W, rand(i * 3.3 + seed) * H, 1 + rand(i * 7.1) * 2.1, `rgba(${color},${0.3 + 0.6 * rand(i * 5) * (0.7 + 0.3 * Math.sin(t * 3 + i))})`);
};
export const rain = (ctx, W, H, t, { n = 220, color = "rgba(210,220,240,.35)", slant = 0.12, fast = 2100, long = 70, width = 2.2 } = {}) => {
  ctx.save();
  Object.assign(ctx, { strokeStyle: color, lineWidth: width, lineCap: "round" });
  ctx.beginPath();
  for (let i = 0; i < n; i++) { const v = 0.75 + rand(i * 1.9) * 0.5, l = long * v, y = ((rand(i) * (H + 300) + t * fast * v) % (H + 300)) - 150, x = rand(i * 4.7) * (W + 300) - 150 - y * slant; ctx.moveTo(x + 60, y); ctx.lineTo(x + 60 - l * slant, y + l); }
  ctx.stroke();
  ctx.restore();
};
export const snow = (ctx, W, H, t, { n = 160, color = "#fff", size = 5, fast = 130, side = 30 } = {}) => {
  for (let i = 0; i < n; i++) { const z = 0.4 + rand(i * 2.3) * 0.8, y = ((rand(i) * (H + 60) + t * fast * z) % (H + 60)) - 30, x = (((rand(i * 5.1) * (W + 80) + Math.sin(t * 1.2 + i) * side * z - t * side) % (W + 80)) + W + 80) % (W + 80) - 40; ctx.globalAlpha = 0.45 + z * 0.45; dot(ctx, x, y, size * z, color); }
  ctx.globalAlpha = 1;
};
/** Darker corners. */
export const corners = (ctx, W, H, a = 0.4, rgb = "0,0,0") => {
  const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.hypot(W, H) * 0.56);
  g.addColorStop(0, `rgba(${rgb},0)`);
  g.addColorStop(1, `rgba(${rgb},${a})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
};
/** Takes the color out of what is already drawn. */
export const gray = (ctx, W, H, k = 1) => {
  if (k <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "saturation";
  ctx.globalAlpha = k;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
};
/** Everything but a middle band goes soft, so the scene looks like a tiny model. */
export const tilt = (ctx, W, H, mid = 0.55, band = 0.2, blur = 11) => {
  const c = (tilt.c ??= {})[W] ??= Object.assign(document.createElement("canvas"), { width: W / 2, height: H / 2 }), x = c.getContext("2d");
  x.reset();
  x.filter = `blur(${blur / 2}px)`;
  x.drawImage(ctx.canvas, 0, 0, W / 2, H / 2);
  x.filter = "none";
  x.globalCompositeOperation = "destination-in";
  const g = x.createLinearGradient(0, 0, 0, H / 2), u = (v) => clamp(v);
  g.addColorStop(0, "#000"); g.addColorStop(u(mid - band * 1.7), "#000"); g.addColorStop(u(mid - band * 0.6), "transparent"); g.addColorStop(u(mid + band * 0.6), "transparent"); g.addColorStop(u(mid + band * 1.7), "#000"); g.addColorStop(1, "#000");
  x.fillStyle = g;
  x.fillRect(0, 0, W / 2, H / 2);
  ctx.drawImage(c, 0, 0, W, H);
};
/** Runs the pictures 12 times a second, like a film made by hand. */
export const twelve = (t) => Math.floor(t * 12 + 1e-6) / 12;

// ---------------------------------------------------------------- 3D
export const clay = (color, more = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.66, sheen: 0.4, sheenRoughness: 0.5, sheenColor: new THREE.Color("#fff"), envMapIntensity: 0.8, ...more });
export const lamp = (color, power = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power) });
const cast = (m) => { m.castShadow = m.receiveShadow = true; return m; };
export const orb = (r, m, x = 1, y = 1, z = 1) => { const b = cast(new THREE.Mesh(new THREE.SphereGeometry(r, 36, 26), m)); b.scale.set(x, y, z); return b; };
export const tube = (top, low, h, m, sides = 36) => cast(new THREE.Mesh(new THREE.CylinderGeometry(top, low, h, sides), m));
export const pill = (r, l, m) => cast(new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 10, 24), m));
export const put = (o, x = 0, y = 0, z = 0, parent) => { o.position.set(x, y, z); parent?.add(o); return o; };
export const bunch = (...list) => { const g = new THREE.Group(); g.add(...list); return g; };
/** A stage whose camera steps back on a tall picture, with a floor if you give it a color. */
export const world = (env, { floor, back = 1.62, ...more } = {}) => {
  const s = stage(env, { fov: 30, ...more });
  if (floor) { const f = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), typeof floor === "string" ? clay(floor) : floor); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; s.scene.add(f); s.floor = f; }
  s.add = (...o) => { s.scene.add(...o); return o[0]; };
  s.view = (from, to, { roll = 0, far = back } = {}) => s.look(env.tall ? from.map((v, i) => to[i] + (v - to[i]) * far * (env.step ?? 1)) : from, to, roll);
  return s;
};
export const house3 = (w, h, d, wall, roof, { windows = "#3a4160", lit = false } = {}) => {
  const g = new THREE.Group(), s = new THREE.Shape(), body = put(slab(w, h, d, 0.03, clay(wall)), 0, h / 2, 0, g);
  s.moveTo(-w * 0.6, 0).lineTo(w * 0.6, 0).lineTo(0, w * 0.5).closePath();
  const r = cast(new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d * 1.14, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }), clay(roof)));
  put(r, 0, h, -d * 0.57, g);
  const pane = lit ? lamp("#ffcf7a", 1.3) : clay(windows, { roughness: 0.2 });
  for (const x of [-1, 1]) put(slab(w * 0.2, h * 0.28, 0.03, 0.01, pane), x * w * 0.27, h * 0.58, d / 2 + 0.01, g);
  put(slab(w * 0.18, h * 0.46, 0.04, 0.01, clay("#6a4030")), 0, h * 0.23, d / 2 + 0.01, g);
  return Object.assign(g, { body });
};
export const tree3 = (h, leaf = "#5aa267", trunk = "#7a5240", kind = "round") => {
  const g = new THREE.Group(), m = clay(leaf);
  put(tube(h * 0.045, h * 0.06, h * 0.5, clay(trunk), 16), 0, h * 0.25, 0, g);
  if (kind === "pine") for (let i = 0; i < 3; i++) put(cast(new THREE.Mesh(new THREE.ConeGeometry(h * (0.3 - i * 0.06), h * 0.38, 24), m)), 0, h * (0.48 + i * 0.2), 0, g);
  else for (const [x, y, z, r] of [[0, 0.72, 0, 0.27], [0.15, 0.56, 0.06, 0.19], [-0.16, 0.58, -0.04, 0.19]]) put(orb(h * r, m), x * h, y * h, z * h, g);
  return g;
};
export const cloud3 = (s = 1, color = "#fff") => { const m = clay(color, { roughness: 1 }); return bunch(...[[-0.62, 0, 0, 0.3], [-0.2, 0.14, 0.05, 0.42], [0.28, 0.08, -0.05, 0.36], [0.66, -0.02, 0.03, 0.25]].map(([x, y, z, r]) => put(orb(r * s, m, 1, 0.86, 1), x * s, y * s, z * s))); };
export const car3 = (color = "#e8503a", s = 1) => {
  const g = new THREE.Group(), dark = clay("#22222c", { roughness: 0.5 });
  put(slab(1.3, 0.3, 0.62, 0.1, clay(color, { roughness: 0.3, clearcoat: 1 })), 0, 0.3, 0, g);
  put(slab(0.7, 0.28, 0.54, 0.1, clay("#cfe3ef", { roughness: 0.15 })), -0.06, 0.55, 0, g);
  g.wheels = [[-0.4, 0.31], [0.4, 0.31], [-0.4, -0.31], [0.4, -0.31]].map(([x, z]) => { const w = tube(0.15, 0.15, 0.1, dark, 24); w.rotation.x = Math.PI / 2; return put(w, x, 0.16, z, g); });
  g.scale.setScalar(s);
  return g;
};
/**
 * A small round friend, 1 unit high, looking toward +z. `shape` adds parts on top, such as ears or a hat.
 * pose: hop (up), squash (-1 to 1), walk (steps), lean, turn, arms [left, right] from 0 (down) to 1 (up), blink, mood -1 to 1.
 */
export const buddy = ({ color = "#ff8a5c", face = null, limbs = color, wide = 1, high = 1, eyes = "#1d1517", cheeks = "#ff6f6f", shape } = {}) => {
  const group = new THREE.Group(), body = put(new THREE.Group(), 0, 0.2, 0, group), M = clay(color), L = clay(limbs), dark = clay(eyes, { roughness: 0.2 }), W = 0.31 * wide, H = 0.38 * high;
  const belly = put(pill(W, H, M), 0, W + H / 2, 0, body), mid = H + W;
  const front = (x, y) => Math.sqrt(Math.max(0.01, W * W - x * x - Math.max(0, y - H - W) ** 2));
  if (face) put(orb(W * 0.8, clay(face), 1, 0.92, 0.5), 0, mid - 0.03, W * 0.58, body);
  const look = [-1, 1].map((s) => { const e = put(bunch(orb(0.042, dark, 0.85, 1.25, 0.6), put(orb(0.014, lamp("#fff"), 1, 1, 0.6), 0.012, 0.022, 0.022)), s * W * 0.36, mid, front(W * 0.36, mid) + (face ? 0.03 : 0), body); return e; });
  if (cheeks) for (const s of [-1, 1]) { const c = put(orb(0.045, clay(cheeks, { transparent: true, opacity: 0.55 }), 1, 0.7, 0.3), s * W * 0.64, mid - 0.085, front(W * 0.64, mid) + (face ? 0.01 : 0), body); c.rotation.y = s * 0.7; c.castShadow = false; }
  const mouth = (bend) => { const p = (x, y) => new THREE.Vector3(x, y, front(x, mid) + (face ? 0.035 : 0.005)); return cast(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(p(-0.055, 0), p(0, -bend), p(0.055, 0)), 16, 0.0115, 8), dark)); };
  const smile = put(mouth(0.075), 0, mid - 0.075, 0, body), sad = put(mouth(-0.06), 0, mid - 0.1, 0, body), open = put(orb(0.045, clay("#6e1f28"), 1, 1.15, 0.5), 0, mid - 0.1, front(0, mid) + (face ? 0.03 : 0), body);
  const arms = [-1, 1].map((s) => { const a = put(new THREE.Group(), s * W * 0.92, mid - 0.17, 0, body); put(pill(0.062, 0.17, L), 0, -0.13, 0, a); return a; });
  const legs = [-1, 1].map((s) => { const l = put(new THREE.Group(), s * W * 0.45, 0.24, 0, group); put(pill(0.075, 0.08, L), 0, -0.1, 0, l); put(orb(0.088, L, 1, 0.65, 1.35), 0, -0.19, 0.035, l); return l; });
  shape?.({ body, mid, top: mid + W, W, M });
  const pose = ({ hop = 0, squash = 0, walk = null, lean = 0, tip = 0, turn = 0, arms: A = [0, 0], swing = 0, blink = 0, mood = 1, reach = 0 } = {}) => {
    const a = (walk ?? 0) * Math.PI * 2, go = walk === null ? 0 : 1;
    body.position.y = 0.2 + hop + go * Math.abs(Math.sin(a)) * 0.05;
    body.scale.set(1 + squash * 0.16, 1 - squash * 0.2, 1 + squash * 0.16);
    body.rotation.set(lean, turn, tip + go * Math.sin(a) * 0.05);
    legs.forEach((l, i) => { const q = Math.sin(a + i * Math.PI) * go; l.rotation.x = q * 0.75; l.position.y = 0.24 + hop + Math.max(0, Math.cos(a + i * Math.PI)) * go * 0.06; });
    arms.forEach((m, i) => { const s = i ? 1 : -1; m.rotation.set(-reach * 1.5 + go * Math.sin(a + (1 - i) * Math.PI) * 0.7, 0, s * (0.28 + clamp(A[i], -0.2, 1.1) * 2.3) + swing * (i ? 1 : -1)); });
    look.forEach((e) => (e.scale.y = mix(1, 0.1, clamp(blink))));
    smile.visible = mood === 1; sad.visible = mood < 0.5; open.visible = mood > 1;
  };
  pose();
  return { group, body, pose, arms, materials: { body: M, limbs: L } };
};
/** Many copies of one thing. `f(i, o)` places copy i on a helper object. */
export const many = (shape, material, n) => {
  const m = cast(new THREE.InstancedMesh(shape, material, n)), o = new THREE.Object3D();
  m.frustumCulled = false;
  return Object.assign(m, { place(f) { for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); f(i, o); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.instanceMatrix.needsUpdate = true; } });
};
export const paintMany = (m, n, f) => { const c = new THREE.Color(); for (let i = 0; i < n; i++) m.setColorAt(i, c.set(f(i))); m.instanceColor.needsUpdate = true; };
/** Blink now and then. */
export const blink = (t, n = 0) => { const x = (t + n * 1.37) % 2.9; return x < 0.14 ? Math.sin((x / 0.14) * Math.PI) : 0; };
export { THREE, slab, clamp, dot, ease, mix, move, rand, span };
