// Dark Studio: solid glossy things in a dark room with one colored light. Sample: Killitz, a real product.
import { box, clamp, dot, ease, font, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, card, picture, sheet, solid, stage } from "../../kit/stage3d.js";

const NIGHT = "#0b0714", VIOLET = "#7540fa", SOFT = "#b09bff", ORANGE = "#ff5a36";
const CW = 3.2, CH = 2;

// Six small designs for the wall, drawn at 960 x 600.
const text = (c, s, x, y, size, color, weight = 650) => { font(c, size, weight); c.fillStyle = color; c.fillText(s, x, y); };
const disc = (c, x, y, r) => {
  dot(c, x, y, r, "#16110f");
  c.strokeStyle = "rgba(255,255,255,.1)";
  c.lineWidth = 2;
  for (let i = 0.42; i < 1; i += 0.07) { c.beginPath(); c.arc(x, y, r * i, 0, 7); c.stroke(); }
  dot(c, x, y, r * 0.34, "#ffc53d");
  dot(c, x, y, r * 0.06, "#16110f");
};
const bars = (c, x, y, n, color) => { for (let i = 0; i < n; i++) { const h = 30 + rand(i + 3) * 130; box(c, x + i * 34, y - h, 20, h, 6, color); } };
const DESIGNS = [
  (c, w, h) => { c.fillStyle = ORANGE; c.fillRect(0, 0, w, h); disc(c, 260, 290, 190); text(c, "Night Drive", 510, 190, 68, "#fff"); bars(c, 514, 440, 11, "#ffd0c2"); },
  (c, w, h) => {
    c.fillStyle = "#ffcf9e"; c.fillRect(0, 0, w, h); dot(c, 640, 280, 130, "#fff0c4");
    ["#f49a6c", "#e5605a", "#8c2f52"].forEach((f, i) => { c.fillStyle = f; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 20) c.lineTo(x, 350 + i * 75 + Math.sin(x * 0.007 + i * 2) * 38); c.lineTo(w, h); c.fill(); });
    text(c, "Slow", 60, 130, 84, "#3a1230"); text(c, "mornings", 60, 212, 84, "#3a1230");
  },
  (c, w, h) => {
    c.fillStyle = "#06281f"; c.fillRect(0, 0, w, h); text(c, "Visitors", 64, 110, 40, "#7fc9a8", 500); text(c, "57,168", 60, 220, 110, "#eafff5");
    c.strokeStyle = "#2ee6a0"; c.lineWidth = 9; c.lineJoin = "round"; c.beginPath(); for (let i = 0; i <= 12; i++) c.lineTo(60 + i * 70, 500 - i * 15 - Math.sin(i * 1.4) * 46); c.stroke();
  },
  (c, w, h) => { c.fillStyle = "#d6ff3f"; c.fillRect(0, 0, w, h); box(c, 150, 200, 660, 200, 100, "#12200a"); text(c, "Get started", 214, 324, 74, "#d6ff3f"); dot(c, 712, 300, 54, "#d6ff3f"); c.strokeStyle = "#12200a"; c.lineWidth = 9; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(690, 300); c.lineTo(734, 300); c.moveTo(716, 282); c.lineTo(734, 300); c.lineTo(716, 318); c.stroke(); },
  (c, w, h) => { c.fillStyle = "#ffd3e2"; c.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) dot(c, 700, 310, 220 - i * 52, ["#ffaac8", "#ff7fae", "#f5417f", "#8d0f43"][i]); text(c, "Noon", 60, 190, 104, "#5c0a2c"); text(c, "Club", 60, 292, 104, "#5c0a2c"); box(c, 62, 400, 230, 84, 42, "#f5417f"); text(c, "Join", 128, 457, 44, "#fff"); },
  (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#2f7bff"); g.addColorStop(1, "#8fd0ff"); c.fillStyle = g; c.fillRect(0, 0, w, h); dot(c, 690, 220, 110, "#ffe27a"); c.fillStyle = "#fff"; for (const [x, y, r] of [[600, 340, 80], [700, 320, 104], [800, 350, 74]]) dot(c, x, y, r, "#fff"); text(c, "21°", 56, 260, 200, "#fff", 600); text(c, "Clear by noon", 64, 350, 48, "#e8f4ff", 500); },
];
// The hero card again, as the separate pieces it is made of.
const PIECES = [
  (c, w, h) => { c.fillStyle = ORANGE; c.fillRect(0, 0, w, h); },
  (c) => disc(c, 260, 290, 190),
  (c) => text(c, "Night Drive", 510, 190, 68, "#fff"),
  (c) => bars(c, 514, 440, 11, "#ffd0c2"),
];

export default {
  seconds: 12,
  bpm: 120,
  poster: 7.3,
  make: (env) => {
    const { W, H, tall, cx, brand } = env;
    const s = stage(env, { panels: [[0, 7, 3, 9, 4, "#ffffff", 5], [-8, 1, 3, 3, 8, VIOLET, 7], [8, 2, 2, 2, 8, "#c9b8ff", 4], [0, -6, 4, 10, 3, VIOLET, 2]], fill: "#0d0820", light: { from: [3, 8, 9], strength: 1.9, reach: 11, size: 1.1 }, exposure: 1.02 });
    const gloss = (map) => new THREE.MeshPhysicalMaterial({ map, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.28, envMapIntensity: 0.55, transparent: false });
    const edge = new THREE.MeshPhysicalMaterial({ color: "#2a2040", roughness: 0.35, clearcoat: 0.6 });

    const wall = new THREE.Group(), cards = [], cols = 7, rows = 6;
    const faces = DESIGNS.map((d) => gloss(picture(960, 600, d)));
    for (let i = 0; i < cols * rows; i++) {
      const col = (i % cols) - 3, row = Math.floor(i / cols) - 2.5 + 0.5, hero = col === 0 && row === 0;
      const m = hero ? new THREE.Group() : card(CW, CH, 0.14, 0.16, faces[1 + (((i % cols) * 2 + Math.floor(i / cols)) % 5)], edge);
      if (hero) {
        const back = card(CW, CH, 0.14, 0.16, gloss(picture(960, 600, PIECES[0])), edge);
        m.add(back);
        PIECES.slice(1).forEach((p, n) => {
          const g = sheet(CW, CH, 0.16, new THREE.MeshPhysicalMaterial({ map: picture(960, 600, p), transparent: true, alphaTest: 0.02, roughness: 0.4, envMapIntensity: 0.5 }));
          g.castShadow = true;
          g.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: g.material.map, alphaTest: 0.5 });
          g.position.z = 0.02 + n * 0.004;
          m.add(g);
        });
      }
      m.userData = { col, row, hero, home: [col * (CW + 0.3) + (row % 2 ? 0.9 : 0), row * (CH + 0.3)], n: i };
      wall.add(m);
      cards.push(m);
    }
    s.scene.add(wall);
    const hero = cards.find((c) => c.userData.hero);

    // The four corners that grab the card.
    const grip = new THREE.Group(), neon = new THREE.MeshBasicMaterial({ color: new THREE.Color(SOFT).multiplyScalar(1.15) });
    for (const [x, y] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) {
      const corner = new THREE.Group();
      const a = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.045), neon), b = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.46, 0.045), neon);
      a.position.x = -x * 0.2;
      b.position.y = -y * 0.2;
      corner.add(a, b);
      corner.userData = { x, y };
      grip.add(corner);
    }
    s.scene.add(grip);

    const end = new THREE.Group();
    const logo = solid(brand.small, 2.5, 0.34, new THREE.MeshPhysicalMaterial({ color: VIOLET, roughness: 0.24, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.12 }), 0.025);
    const side = new THREE.MeshPhysicalMaterial({ color: VIOLET, roughness: 0.3, clearcoat: 1 }), front = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.55, envMapIntensity: 0.45 });
    const name = solid(brand.killitz.d, 0.98, 0.24, [front, side], 0.014);
    end.add(logo, name);
    s.scene.add(end);
    const at = (p) => { const v = p.clone().project(s.camera); return [(v.x * 0.5 + 0.5) * W, (0.5 - v.y * 0.5) * H]; };
    const tags = [["#ff5a36", 0, [-1.5, -0.86]], ["190 px", 1, [-0.75, 0.72]], ["Geist 650", 2, [0.85, 0.66]], ["0.4 s ease-out", 3, [0.9, -0.62]]];

    return (ctx, t, sub) => {
      const dim = tall ? 2.25 : 1;
      // The room: nearly black, with one violet light behind everything.
      ctx.fillStyle = NIGHT;
      ctx.fillRect(0, 0, W, H);
      const hit = move(t, 8, 8.1) * (1 - move(t, 8.1, 9.4, ease.soft)), y = tall ? 820 : 470;
      const g = ctx.createRadialGradient(cx, y, 0, cx, y, tall ? 1000 : 1050);
      g.addColorStop(0, `rgba(117,64,250,${0.42 + hit * 0.5})`);
      g.addColorStop(0.45, `rgba(70,30,170,${0.17 + hit * 0.25})`);
      g.addColorStop(1, "rgba(11,7,20,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      const pick = move(t, 2.9, 3.6, ease.inOut), split = move(t, 5.4, 6.4) * (1 - move(t, 7.5, 7.98, ease.in)), logoOn = t >= 8;
      wall.visible = !logoOn;
      grip.visible = t > 3.3 && t < 5.9;
      end.visible = logoOn;
      if (!logoOn) {
        const suck = move(t, 7.55, 8, ease.in);
        for (const m of cards) {
          const { col, row, home, n } = m.userData, arrive = spring(t, -0.55 + (Math.abs(col) + Math.abs(row)) * 0.07, 8, 0.15);
          const drift = Math.sin(t * 0.9 + n) * 0.05;
          if (m === hero) {
            m.position.set(home[0], home[1], mix(0, 3.4, pick));
            m.rotation.set(0.0, 0, 0);
            m.scale.setScalar(1 - suck * 0.985);
            m.children.slice(1).forEach((p, i) => { p.position.z = 0.02 + i * 0.004 + split * (i + 1) * 0.72; });
          } else {
            m.position.set(home[0] + col * pick * 0.9, home[1] + row * pick * 0.7, mix(-5, drift * 2, arrive) - pick * 5.5);
            m.scale.setScalar(Math.max(0.001, 1 - move(t, 5.3, 5.9, ease.in)));
          }
        }
        // First along the wall, then straight at the card, then around to its side.
        const a = span(t, 0, 3.2), swing = move(t, 5.2, 6.5, ease.inOut) * (1 - move(t, 7.5, 8, ease.in)), slow = (t - 5.4) * 0.02;
        const start = [mix(-4.2, -1.6, a), mix(-2.6, -1.1, a), mix(11, 9.6, a) * (tall ? 1.25 : 1)];
        const close = [0, -0.1, 3.4 + 7.2 * dim];
        const around = [-(5.4 + slow * 9) * (tall ? 1.75 : 1), 2.1 * (tall ? 1.7 : 1), 4.1 + 6.6 * dim];
        const down = tall ? 0.15 : 0.5;
        const pos = start.map((v, i) => mix(mix(v, close[i], pick), around[i], swing));
        s.look(pos, [mix(mix(mix(0.4, 0.9, a), 0, pick), 0.1, swing), mix(mix(0.3, 0, pick), 0, swing) - down * Math.max(pick, 0.6) * 0.5, mix(mix(0, 3.4, pick), 4.3, swing)], (1 - pick) * 0.11);
        const snap = spring(t, 3.45, 12, 0.3);
        for (const c of grip.children) c.position.set(c.userData.x * (CW / 2 + mix(1.1, 0.16, snap)), c.userData.y * (CH / 2 + mix(0.9, 0.16, snap)), 3.45);
        grip.scale.setScalar(Math.max(0.001, 1 - move(t, 5.3, 5.6, ease.in)));
      } else {
        const k = move(t, 8, 8.55), turn = (1 - move(t, 8, 9.8)) * -2.4 + Math.sin((t - 8) * 0.7) * 0.14;
        logo.position.set(0, 1.28, mix(7, 0, k));
        logo.rotation.y = turn;
        name.position.set(0, -0.85, mix(-9, 0, move(t, 8.05, 8.7)));
        name.rotation.x = (1 - move(t, 8.05, 8.9)) * -0.9;
        const d = (tall ? 20.8 : 15.2) - (t - 8) * 0.16;
        s.look([Math.sin((t - 8) * 0.25 - 0.4) * 1.4, 0.5, d], [0, tall ? -0.25 : -0.36, 0]);
      }
      s.paint(ctx, sub);

      // Light spills a little from bright things.
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = 0.24 + hit * 0.4;
      ctx.filter = "blur(26px)";
      ctx.drawImage(ctx.canvas, 0, 0);
      ctx.filter = "none";
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      // A dark fade, so the words never fight with the picture.
      const shade = ctx.createLinearGradient(0, H * (tall ? 0.58 : 0.66), 0, H * (tall ? 0.76 : 0.92));
      shade.addColorStop(0, "rgba(11,7,20,0)");
      shade.addColorStop(1, `rgba(11,7,20,${logoOn ? 0 : 0.94})`);
      ctx.fillStyle = shade;
      ctx.fillRect(0, 0, W, H);

      // What each piece really is.
      tags.forEach(([label, piece, [x, y]], i) => {
        const k = move(t, 6.15 + i * 0.13, 6.55 + i * 0.13) * (1 - move(t, 7.4, 7.6));
        if (!k) return;
        const [px, py] = at(new THREE.Vector3(hero.position.x + x, hero.position.y + y, hero.position.z + (piece ? hero.children[piece].position.z : 0.02)));
        const size = tall ? 36 : 32;
        ctx.save();
        ctx.globalAlpha = k;
        ctx.font = `500 ${size}px "Geist Mono"`;
        const w = ctx.measureText(label).width + 44, up = y > 0 ? -1 : 1, ty = py + up * (tall ? 84 : 74) * k;
        dot(ctx, px, py, 7, SOFT);
        ctx.fillStyle = SOFT;
        ctx.fillRect(px - 1.5, Math.min(py, ty), 3, Math.abs(ty - py));
        box(ctx, px - w / 2, ty - 32, w, 64, 14, "#f5f2fd");
        ctx.fillStyle = "#0b0714";
        ctx.fillText(label, px - w / 2 + 22, ty + size * 0.34);
        ctx.restore();
      });

      const o = { x: cx, y: tall ? 1400 : 960, size: tall ? 96 : 88, accent: SOFT };
      words(ctx, t, tall ? "You see a design\nyou *love.*" : "You see a design you *love.*", { ...o, y: tall ? 1350 : 960, at: 0.25, out: 2.75 });
      words(ctx, t, "Pick it.", { ...o, at: 3.5, out: 5.2 });
      words(ctx, t, "Get the *real* values.", { ...o, at: 5.6, out: 7.6 });
      words(ctx, t, tall ? "Copy any design.\n*Build* *it* *in* *code.*" : "Copy any design. *Build* *it* *in* *code.*", { ...o, y: tall ? 1285 : 835, size: tall ? 88 : 68, at: 9, lead: 1.15 });
      signoff(ctx, env, t, 10.3, "#d3c8f5");
    };
  },
  music: (m) => {
    const ch = [[50, 57, 60, 65], [46, 53, 57, 62], [41, 53, 57, 60], [48, 55, 60, 64]];
    m.pad(0, ch[0], 4, 0.9, 900);
    m.pad(4, ch[1], 4, 0.9, 1000);
    m.pad(8, ch[2], 4, 0.9, 1200);
    m.pad(12, ch[3], 3.4, 0.9, 1500);
    m.every(0, 15, 1, (b) => m.kick(b, b < 6 ? 0.35 : 0.55));
    m.every(0, 15, 0.5, (b, i) => m.pluck(b, [62, 65, 69, 72, 69, 65, 74, 72][i % 8], 0.5 + b * 0.02, 0.2));
    m.whoosh(6.4, 0.9);
    m.click(7.1, 1.2);
    m.boom(7.1, 0.5);
    m.whoosh(11.2, 0.9);
    m.every(12.3, 13.1, 0.26, (b, i) => m.pop(b, 0.8, 76 + i * 3));
    m.rise(12, 15.6, 1);
    // The drop. The silence just before it is on purpose.
    m.boom(16, 1.3);
    m.whoosh(16, 1);
    m.every(16, 22, 1, (b, i) => { m.kick(b); if (i % 2) m.clap(b); m.hat(b + 0.5, 1, 0.06); m.bass(b + 0.5, [38, 38, 34, 34, 41, 41][i], 0.45); });
    m.every(16, 22, 0.5, (b, i) => m.pluck(b, [74, 77, 81, 77, 74, 77, 82, 81, 77, 81, 84, 81][i], 0.75, 0.24));
    m.pad(16, [50, 57, 62, 65, 69], 4, 1, 1900);
    m.pad(20, [53, 57, 60, 67, 72], 4, 1.1, 2100);
    m.roll(22, [65, 69, 72, 79, 84], "bell", 1, 0.08);
    m.bass(22, 29, 2);
  },
};
