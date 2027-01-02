// 3D People: round little people with real feelings. Sample: Sixish, a made-up app that does the boring office work.
import { clamp, ease, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, picture, slab, stage } from "../../kit/stage3d.js";
import { ball, person, soft, V } from "../../kit/people.js";

const INK = "#33203f";

export default {
  seconds: 15,
  bpm: 96,
  poster: 10.1,
  grain: 0.007,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const s = stage(env, { fov: 22, fill: "#a59aa8", panels: [[0, 8, 3, 9, 7, "#fff3e4", 2.1], [-8, 3, 4, 5, 8, "#ffe6d6", 1.6], [8, 2, 3, 3, 7, "#dcdcff", 1.5]], light: { from: [-4.5, 8, 6], strength: 2.5, color: "#fff0de", reach: 6, size: 1.3 }, exposure: 0.98 });
    const add = (parent, mesh, x = 0, y = 0, z = 0, ry = 0) => { mesh.position.set(x, y, z); mesh.rotation.y = ry; parent.add(mesh); return mesh; };
    const C = { wood: soft("#d79a68"), cream: soft("#fff1dd"), white: soft("#ffffff"), teal: soft("#3aa39a"), coral: soft("#ff7458"), yellow: soft("#ffc64a"), leaf: soft("#4fae7e"), leaf2: soft("#78c795"), dark: soft("#3a3348"), paper: soft("#fffdf6", { roughness: 0.9 }) };

    // ---- The office ----
    const office = new THREE.Group();
    s.scene.add(office);
    const floorMat = soft("#f2c4a4", { roughness: 0.95 }), wallMat = soft("#ffd9bd", { roughness: 0.95 });
    const floor = add(office, slab(14, 0.2, 9, 0.02, floorMat), 0, -0.1, 0), wall = add(office, slab(14, 9, 0.2, 0.02, wallMat), 0, 4, -1.7);
    floor.castShadow = wall.castShadow = false;
    // The window shows what time it is.
    const sky = picture(512, 512, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 512, 512); });
    const pane = (time) => {
      const x = sky.image.getContext("2d"), day = clamp(1 - time / 0.5), eve = clamp(1 - Math.abs(time - 0.55) / 0.35), lerp = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k).getStyle();
      const top = lerp(lerp("#1a1d4f", "#6a5fc0", eve), "#9fd8f5", day), low = lerp(lerp("#3a2f78", "#ff9a6b", eve), "#dff3fb", day), g = x.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, top); g.addColorStop(1, low);
      x.fillStyle = g; x.fillRect(0, 0, 512, 512);
      const a = time * 3.4 + 0.5, put = (o, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(256 - Math.cos(a + o) * 250, 470 - Math.sin(a + o) * 380, r, 0, 7); x.fill(); };
      put(0, 52, "#fff0b0"); put(-Math.PI, 42, "#fff7e0");
      x.fillStyle = lerp("#14143a", "#e9b7a0", clamp(1 - time * 1.1)); 
      for (let i = 0; i < 9; i++) { const h = 90 + rand(i * 3) * 140; x.fillRect(i * 60 - 10, 512 - h, 54, h); }
      if (time > 0.45) for (let i = 0; i < 46; i++) { if (rand(i * 7) > 0.35) { x.fillStyle = `rgba(255,214,120,${clamp((time - 0.45) * 3)})`; x.fillRect(2 + Math.floor(rand(i) * 27) * 19, 512 - 12 - Math.floor(rand(i * 2.1) * 9) * 22, 8, 11); } }
      sky.needsUpdate = true;
    };
    const glass = add(office, new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1), new THREE.MeshBasicMaterial({ map: sky })), tall ? 0.95 : 1.9, 2.75, -1.57);
    for (const [w, h, x, y] of [[2.4, 0.14, 0, 1.1], [2.4, 0.14, 0, -1.1], [0.14, 2.3, 1.12, 0], [0.14, 2.3, -1.12, 0], [0.08, 2.2, 0, 0], [2.2, 0.08, 0, 0]]) add(office, slab(w, h, 0.16, 0.04, C.white), glass.position.x + x, 2.75 + y, -1.55);
    const clock = add(office, new THREE.Group(), tall ? -0.95 : -1.7, 3.15, -1.5), rim = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.1, 48), C.white);
    rim.rotation.x = Math.PI / 2; rim.castShadow = true;
    clock.add(rim);
    const hand = (l, w) => { const o = new THREE.Group(), m = slab(w, l, 0.03, 0.012, C.dark); m.position.set(0, l / 2, 0.07); o.add(m); clock.add(o); return o; };
    const hour = hand(0.2, 0.05), minute = hand(0.31, 0.035);
    for (let i = 0; i < 12; i++) { const d = ball(0.02, C.coral); d.position.set(Math.sin(i * 0.5236) * 0.36, Math.cos(i * 0.5236) * 0.36, 0.055); clock.add(d); }
    // The desk, seen from the front and a little from the side.
    add(office, slab(2.9, 0.1, 1.15, 0.05, C.wood), 0, 1.06, 0.55);
    for (const x of [-1.3, 1.3]) for (const z of [0.1, 1.0]) add(office, slab(0.1, 1.02, 0.1, 0.04, C.wood), x, 0.52, z);
    const laptop = add(office, new THREE.Group(), 0, 1.12, 0.66);
    add(laptop, slab(0.78, 0.035, 0.5, 0.016, soft("#c9cbd8", { roughness: 0.35 })), 0, 0.012, 0);
    const lid = add(laptop, new THREE.Group(), 0, 0.02, 0.25), back = slab(0.78, 0.52, 0.035, 0.016, soft("#c9cbd8", { roughness: 0.35 }));
    back.position.y = 0.26; lid.add(back);
    const sticker = ball(0.06, C.coral, 1, 1, 0.3); sticker.position.set(0, 0.28, 0.02); lid.add(sticker);
    add(office, slab(0.34, 0.9, 0.1, 0.05, C.teal), 0, 1.35, -0.42);
    const mug = add(office, new THREE.Group(), 1.16, 1.11, 0.85), cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.09, 0.22, 32), C.yellow), ear = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 12, 24), C.yellow);
    cup.position.y = 0.11; ear.position.set(0.12, 0.12, 0); cup.castShadow = true; mug.add(cup, ear);
    const lamp = add(office, new THREE.Group(), -1.2, 1.11, 0.25);
    add(lamp, slab(0.26, 0.04, 0.26, 0.02, C.coral), 0, 0.02, 0); add(lamp, slab(0.04, 0.6, 0.04, 0.018, C.coral), 0, 0.32, 0);
    const shade = add(lamp, new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.24, 36, 1, true), soft("#ff7458", { side: THREE.DoubleSide, emissive: "#ff9a50", emissiveIntensity: 0 })), 0, 0.68, 0);
    shade.castShadow = true;
    const plant = add(office, new THREE.Group(), tall ? -1.7 : -2.9, 0, -0.7);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.21, 0.44, 32), C.coral); pot.position.y = 0.22; pot.castShadow = true; plant.add(pot);
    for (let i = 0; i < 9; i++) { const l = ball(0.2, i % 2 ? C.leaf : C.leaf2, 0.5, 1.9, 0.2), a = i * 0.7; l.position.set(Math.cos(a) * 0.22, 0.85 + (i % 3) * 0.2, Math.sin(a) * 0.18); l.rotation.set(Math.sin(a) * 0.5, -a, -Math.cos(a) * 0.55); plant.add(l); }
    // The paper pile: 36 sheets that arrive, and later leave.
    const sheets = Array.from({ length: 36 }, (_, i) => { const m = slab(0.44, 0.026, 0.56, 0.008, i % 9 === 4 ? C.yellow : C.paper); office.add(m); return m; });

    // ---- The street ----
    const street = new THREE.Group();
    s.scene.add(street);
    const ground = add(street, slab(40, 0.2, 26, 0.02, soft("#ffb98a", { roughness: 1 })), 0, -0.1, -6);
    ground.castShadow = false;
    const walk = add(street, slab(40, 0.06, 2.3, 0.03, soft("#ffe0c0", { roughness: 0.95 })), 0, 0.0, 0);
    walk.castShadow = false;
    const houses = [["#ff8d6e", -6.4, 2.5], ["#ffd06b", -3.7, 2.1], ["#fff0dc", 0.2, 2.9], ["#8fc7b8", 3.5, 2.2], ["#f59bb0", 6.3, 2.6]].map(([c, x, h], i) => {
      const o = add(street, new THREE.Group(), x, 0, -3.2), m = soft(c, { roughness: 0.9 });
      add(o, slab(2.3, h, 1.8, 0.08, m), 0, h / 2, 0);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 1.78, 1.15, 4), soft(i % 2 ? "#5a4a7a" : "#8a4a5c")); r.rotation.y = Math.PI / 4; r.position.y = h + 0.56; r.scale.z = 0.82; r.castShadow = true; o.add(r);
      const light = new THREE.MeshPhysicalMaterial({ color: "#ffe3a0", emissive: "#ffb84a", emissiveIntensity: 1.1 });
      for (const wx of [-0.62, 0.62]) { add(o, slab(0.52, 0.6, 0.06, 0.04, C.white), wx, h - 0.75, 0.91); add(o, slab(0.4, 0.48, 0.06, 0.03, light), wx, h - 0.75, 0.93); }
      add(o, slab(0.62, 1.15, 0.08, 0.06, i === 2 ? C.coral : C.dark), i === 2 ? 0 : 0.5, 0.57, 0.92);
      return o;
    });
    for (const [x, z, k] of [[-5, -1.7, 1], [-2.0, -1.75, 0.85], [2.1, -1.75, 1.05], [5.0, -1.7, 0.9]]) {
      const o = add(street, new THREE.Group(), x, 0, z), tr = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1, 20), C.wood); tr.position.y = 0.5; tr.castShadow = true; o.add(tr);
      for (const [a, b, r] of [[0, 1.45, 0.58], [0.3, 1.85, 0.42], [-0.28, 1.75, 0.38]]) { const l = ball(r, x % 2 ? C.leaf : C.leaf2); l.position.set(a, b, 0); o.add(l); }
      o.scale.setScalar(k);
    }

    const mona = person({ skin: "#c68a62", hair: "#35201d", top: "#ffc247", pants: "#35477d", shoes: "#ff7458", style: { line: 0.36, long: 0.16, puff: 1.12, part: 0.5 }, bun: true, glasses: "#33203f", collar: "#fff1dd" });
    const kid = person({ skin: "#c68a62", hair: "#35201d", top: "#ff6f5e", pants: "#35477d", shoes: "#fff", size: 0.56, head: 1.34, style: { line: 0.4, puff: 1.1, part: -0.2 }, tail: true, skirt: "#62c3b4", collar: "#fff1dd" });
    const dad = person({ skin: "#8d5a3f", hair: "#241615", top: "#4f74d9", pants: "#5d4a63", shoes: "#3a3348", size: 1.06, style: { line: 0.46, puff: 1.08, part: 0 }, collar: "#fff1dd" });
    s.scene.add(mona.group, kid.group, dad.group);
    const hemi = new THREE.HemisphereLight("#fff", "#ffc9a0", 0);
    s.scene.add(hemi);
    const night = new THREE.Color("#8d86d8"), noon = new THREE.Color("#fff0de"), dusk = new THREE.Color("#ffb37a");

    const CUT = 6.875;
    return (ctx, t, sub) => {
      const inside = t < CUT;
      office.visible = inside;
      street.visible = !inside;
      kid.group.visible = dad.group.visible = !inside;
      if (inside) {
        // A whole day passes in four seconds.
        const day = ease.inOut(span(t, 0.5, 4.1)), done = spring(t, 4.72, 8, 0.3);
        // The app gives her the evening back: the clock turns back to six.
        const late = day * (1 - 0.5 * move(t, 4.7, 5.5, ease.inOut)), clockAt = mix(9, 21, day) - 3 * move(t, 4.7, 5.5, ease.inOut);
        pane(late);
        hour.rotation.z = -(clockAt / 12) * Math.PI * 2;
        minute.rotation.z = -clockAt * Math.PI * 2;
        const dark = clamp(late * 1.7 - 0.7);
        s.sun.color.copy(noon).lerp(dusk, clamp(late * 1.6)).lerp(night, dark);
        s.sun.intensity = mix(2.5, 1.15, dark);
        s.scene.environmentIntensity = mix(1, 0.5, dark);
        shade.material.emissiveIntensity = dark * 2.2;
        floorMat.color.set("#f2c4a4").lerp(new THREE.Color("#8d78a8"), dark * 0.7);
        wallMat.color.set("#ffd9bd").lerp(new THREE.Color("#8f7fb5"), dark * 0.75);
        const pile = Math.floor(day * 36);
        sheets.forEach((m, i) => {
          const land = span(day * 36, i, i + 1.6), go = span(t, 4.72 + (35 - i) * 0.02, 5.2 + (35 - i) * 0.02), e = ease.in(go);
          const px = (tall ? -0.84 : -0.86) + (rand(i) - 0.5) * 0.09, py = 1.125 + i * 0.027;
          m.visible = land > 0 && go < 1;
          m.position.set(px + go * 0.92, mix(py, 1.42, go) + (1 - ease.out(land)) * 1.6 + Math.sin(go * 3.14) * (0.62 + rand(i) * 0.35), 0.72 + e * 0.1);
          m.rotation.set(go * 5, (rand(i * 2) - 0.5) * 0.24 + go * 4, (1 - land) * 0.5);
          m.scale.setScalar(Math.max(0.02, 1 - go * 0.93));
        });
        const shut = move(t, 5.5, 5.85, ease.inOut), up = move(t, 5.75, 6.5, ease.inOut);
        lid.rotation.x = mix(0.34, -1.56, shut);
        const tired = clamp(day * 1.3 - 0.35) * (1 - clamp(done)), tap = t < 4.55 ? 1 : 0;
        const type = (i) => Math.max(0, Math.sin(t * 24 + i * 2.1)) * 0.05 * tap, nod = mix(0.16, 0.42, tired) * (1 - clamp(done)) + Math.sin(t * 1.6) * 0.02;
        const click = Math.exp(-(((t - 4.66) / 0.09) ** 2)) * 0.1, cheer = spring(t, 4.95, 9, 0.4) * (1 - move(t, 5.45, 5.75, ease.inOut));
        mona.group.position.set(0, 0, mix(-0.12, -0.12, up));
        mona.group.rotation.y = 0;
        mona.pose({ hip: mix(0.84, 1.1, up), lean: mix(mix(0.1, 0.26, tired), 0, clamp(done)), nod: nod - cheer * 0.1, tilt: tired * 0.08 * Math.sin(t * 0.9), mood: t > 4.8 ? (cheer > 0.3 || up > 0.3 ? 2 : 1) : tired > 0.45 ? 0 : 1, brow: tired > 0.45 ? -tired : 0.4 * clamp(done), blink: [1.2, 2.6, 3.4, 3.9, 5.2, 6.2].some((b) => Math.abs(t - b) < 0.07) ? 1 : tired * 0.4, breathe: Math.sin(t * 2),
          hands: [[mix(-0.17, -0.62, cheer), mix(1.21 + type(0), 2.05, cheer), mix(0.62, 0.15, cheer)], [mix(0.17, 0.62, cheer), mix(1.21 + type(1) + click, 2.05, cheer), mix(0.62, 0.15, cheer)]], feet: [[-0.16, 0, mix(0.5, 0, up)], [0.16, 0, mix(0.5, 0, up)]] });
        const near = mix(1, 0.9, ease.inOut(span(t, 0, 4.6))) * mix(1, 1.05, clamp(done)), a = mix(-0.34, 0.16, ease.inOut(span(t, 0, 6.9))), d = (tall ? 14.2 : 11.6) * near;
        s.look([Math.sin(a) * d, 2.35, Math.cos(a) * d], [0, tall ? 1.5 : 1.52, 0]);
      } else {
        const u = t - CUT;
        s.sun.color.copy(dusk);
        s.sun.intensity = 2.7;
        s.scene.environmentIntensity = 0.9;
        // She walks in from the left, the child runs from the door, and they meet in the middle.
        const MEET = 2.05, sheStops = Math.min(u, MEET - 0.25), her = -3.1 + sheStops * 1.25, kidGo = ease.inOut(clamp((u - 0.55) / (MEET - 0.5)));
        const hug = move(u, MEET - 0.12, MEET + 0.32, ease.soft), lift = spring(u, MEET + 0.02, 6, 0.3), spin = ease.inOut(span(u, MEET + 0.2, MEET + 1.7)), down = 0;
        const turnTo = Math.PI / 2;
        mona.group.position.set(her, 0, 0.1);
        mona.group.rotation.y = mix(turnTo, turnTo - Math.PI * 2 + (Math.PI / 2) * 0 - 0.85, spin);
        const step = Math.min(u, MEET - 0.25) * 1.02;
        if (u < MEET - 0.25) mona.pose(mona.stride(step, 0.1, { mood: u > 0.7 ? 2 : 1, brow: 0.6, hands: u > 1.1 ? [[-0.5, mix(1.1, 1.35, span(u, 1.1, 1.5)), mix(0.1, 0.5, span(u, 1.1, 1.5))], [0.5, mix(1.1, 1.35, span(u, 1.1, 1.5)), mix(0.1, 0.5, span(u, 1.1, 1.5))]] : undefined }));
        else mona.pose({ hip: 1.09 - 0.07 * Math.sin(Math.PI * clamp(hug)) + Math.sin(spin * 12.5) * 0.012, lean: -0.1 * lift, nod: 0.05, turn: -0.3 * hug, tilt: 0.16 * hug, mood: 2, blink: hug > 0.7 ? 1 : 0, brow: 1, hands: [[mix(-0.5, -0.12, hug), mix(1.35, 1.3, hug), mix(0.5, 0.52, hug)], [mix(0.5, 0.12, hug), mix(1.35, 1.52, hug), mix(0.5, 0.52, hug)]], feet: [[-0.15, Math.max(0, Math.sin(spin * 12.5)) * 0.06, 0], [0.15, Math.max(0, -Math.sin(spin * 12.5)) * 0.06, 0]] });
        // The child: first running, then up in her mother's arms.
        const q = mona.group.rotation.y, held = clamp(hug), kx = mix(2.35, her + 0.52, kidGo), kz = mix(-1.2, 0.1, kidGo);
        kid.group.position.set(mix(kx, her + Math.sin(q) * 0.37, held), lift * 0.66, mix(kz, 0.1 + Math.cos(q) * 0.37, held));
        kid.group.rotation.y = mix(-Math.PI / 2 - 0.35 * (1 - kidGo), q + Math.PI, held > 0.02 ? held : 0);
        if (held < 0.4) kid.pose(kid.stride(Math.max(0, u - 0.5) * 2.5, 1, { mood: 2, brow: 1, hands: u > 1.35 ? [[-0.6, 1.75, 0.55], [0.6, 1.75, 0.55]] : undefined }));
        else kid.pose({ hip: 1.05, lean: 0.06, nod: 0.02, turn: 0.42, tilt: -0.24, mood: 2, blink: 1, brow: 1, hands: [[-0.28, 1.78, 0.66], [0.28, 1.78, 0.66]], feet: [[-0.2, 0.22 + Math.sin(u * 9) * 0.05, -0.18], [0.2, 0.18 - Math.sin(u * 9) * 0.05, -0.28]], toes: [0.7, 0.7] });
        // And somebody waits at the door with a wooden spoon and waves.
        dad.group.position.set(tall ? 1.05 : 1.35, 0, -1.55);
        dad.group.rotation.y = -0.5;
        const wave = spring(u, 1.0, 8, 0.3);
        dad.pose({ mood: u > 1 ? 2 : 1, brow: 0.5, tilt: 0.08, breathe: Math.sin(t * 2), sway: 0.04 * Math.sin(t * 2), hands: [[-0.42, 0.95, 0.1], [mix(0.42, 0.55, wave), mix(0.95, 1.95, wave), 0.2 + Math.sin(t * 11) * 0.02]], feet: undefined, twist: Math.sin(t * 11) * 0.02 * wave });
        const close = ease.inOut(span(u, 0.3, 2.9)), endK = ease.inOut(span(u, 3.5, 4.9)), a = mix(0.26, -0.1, ease.inOut(span(u, 0, 5))), d = mix(tall ? 17.5 : 12.5, tall ? 11.5 : 8.2, close) * mix(1, tall ? 1.45 : 1.3, endK);
        const tx = mix(tall ? -0.9 : -0.6, her + 0.05, close) + endK * (tall ? 0.95 : -1.05);
        s.look([tx + Math.sin(a) * d, mix(2.2, 2.0, close), Math.cos(a) * d], [tx, mix(tall ? 1.5 : 1.35, tall ? 1.4 : 1.25, close) + endK * (tall ? 0.15 : 0.12), 0]);
      }
      const g = ctx.createLinearGradient(0, 0, 0, H * 0.8);
      g.addColorStop(0, "#7f6fc9");
      g.addColorStop(0.55, "#ff9f8a");
      g.addColorStop(1, "#ffd39a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      s.paint(ctx, sub);

      const o = { x: cx, y: tall ? 1420 : 990, size: tall ? 104 : 88, color: inside ? "#fff" : "#fff", weight: 740, track: -0.045, lead: 1.08 };
      const low = tall ? H * 0.5 : H * 0.62, q = ctx.createLinearGradient(0, low, 0, H), last = span(t, 10.4, 11.2);
      q.addColorStop(0, "rgba(70,24,74,0)");
      q.addColorStop(tall ? 0.45 : 0.8, `rgba(70,24,74,${0.62 - last * 0.3})`);
      q.addColorStop(1, `rgba(70,24,74,${0.72 - last * 0.3})`);
      ctx.fillStyle = q;
      ctx.fillRect(0, low, W, H - low);
      if (!tall && last > 0) { const e = ctx.createLinearGradient(0, 0, W * 0.62, 0); e.addColorStop(0, `rgba(70,24,84,${0.78 * last})`); e.addColorStop(1, "rgba(70,24,84,0)"); ctx.fillStyle = e; ctx.fillRect(0, 0, W, H); }
      words(ctx, t, tall ? "Mona always\nstayed late." : "Mona always stayed late.", { ...o, at: 0.3, out: 4.3 });
      words(ctx, t, tall ? "Then the boring part\ndid itself." : "Then the boring part did itself.", { ...o, at: 4.75, out: 6.7 });
      words(ctx, t, "Guess who noticed.", { ...o, at: 7.9, out: 10.3 });
      const left = tall ? {} : { align: "left", x: 150 };
      words(ctx, t, "Sixish", { ...o, ...left, y: tall ? 440 : 530, size: tall ? 250 : 230, at: 11.1, weight: 800, track: -0.06 });
      words(ctx, t, "Be home for dinner.", { ...o, ...left, y: tall ? 545 : 622, size: tall ? 74 : 62, at: 11.7, weight: 600, track: -0.03 });
      signoff(ctx, env, t, 13.2, "#fff");
    };
  },
  music: (m) => {
    // A clock, a tired piano, and then everybody sings. One beat is 0.625 seconds.
    const hug = 14.2;
    m.every(0, 7, 0.5, (b, i) => m.click(b, i % 2 ? 0.35 : 0.6));
    m.every(0, 7, 1, (b, i) => m.keys(b, [69, 67, 65, 64, 62, 60, 59][i], 0.8 - i * 0.05, 1.5));
    m.pad(0, [45, 57, 60], 3.5, 0.55, 800);
    m.pad(3.5, [41, 53, 57], 3.5, 0.55, 600);
    m.every(0.8, 6.6, 0.16, (b, i) => m.click(b + rand(i) * 0.05, 0.12));
    m.pop(7.45, 1.2, 76);
    m.whoosh(8.2, 1, 0.7);
    for (let i = 0; i < 10; i++) m.paper(7.6 + i * 0.1, 0.45, 0.08);
    m.roll(7.55, [60, 64, 67, 72, 76, 79], "bell", 0.8, 0.13);
    m.every(8, 11, 1, (b, i) => { m.snap(b + 0.5, 0.6); m.bass(b, [48, 43, 45][i], 0.7); });
    m.click(9.3, 1);
    m.every(11, 23, 1, (b, i) => { if (i % 2) m.snap(b, 0.8); else m.kick(b, 0.7); m.brush(b + 0.5, 0.6); });
    m.every(11, 23, 2, (b, i) => m.bass(b, [48, 53, 55, 48, 53, 48][i], 1.1, 0.9));
    const tune = [72, 76, 79, 76, 77, 81, 84, 81, 79, 83, 86, 83, 84, 79, 76, 79, 81, 77, 79, 81, 84, 79, 76, 72];
    m.every(11, 23, 0.5, (b, i) => m.pluck(b, tune[i % 24], i % 2 ? 0.6 : 0.95));
    m.every(11.9, hug, 0.25, (b) => m.click(b, 0.3));
    m.boom(hug, 0.5);
    m.roll(hug, [60, 64, 67, 72, 76, 79, 84], "keys", 1, 0.05);
    m.pad(hug, [48, 55, 60, 64, 67], 4, 1, 1700);
    m.pad(18.4, [48, 55, 60, 64, 71], 5, 1, 1600);
    m.roll(17.8, [64, 67, 72, 76, 79, 84], "bell", 0.9, 0.1);
    m.roll(22, [60, 67, 72, 76, 84], "keys", 1, 0.08);
  },
};
