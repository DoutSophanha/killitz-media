// Clear Glass: light bends through the product, and the words live behind it. Sample: Vell, a made-up perfume.
import { clamp, ease, font, mix, move, rand, signoff, span, spring, words } from "../../kit/util.js";
import { THREE, picture, slab, stage } from "../../kit/stage3d.js";

const INK = "#1d1a33";

export default {
  seconds: 12,
  bpm: 90,
  poster: 10.9,
  grain: 0.008,
  make: (env) => {
    const { W, H, tall, cx } = env;
    const s = stage(env, { fov: 24, fill: "#a9a2dc", panels: [[0, 7, 3, 7, 4, "#ffffff", 5], [-7, 2, 3, 1.4, 9, "#ffffff", 7], [7, 1, 3, 1.4, 9, "#ffe4d2", 6], [0, -6, 2, 8, 2, "#b9c8ff", 3]], light: { from: [3, 7, 6], strength: 1.4, reach: 6 }, exposure: 1 });

    // The sky behind everything: four soft colors that slowly move around each other.
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShaderMaterial({
      uniforms: { t: { value: 0 }, warm: { value: 0 } },
      toneMapped: false,
      vertexShader: "varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 v;uniform float t;uniform float warm;
        vec3 lin(vec3 c){return pow(c,vec3(2.2));}
        float blob(vec2 c,float r){return exp(-dot(v-c,v-c)/(r*r));}
        void main(){
          vec3 c=lin(mix(vec3(.80,.85,.98),vec3(.96,.88,.90),warm));
          c=mix(c,lin(vec3(.72,.66,.98)),.85*blob(vec2(-3.6+sin(t*.5)*.9,1.9+cos(t*.4)*.6),3.1));
          c=mix(c,lin(vec3(1.,.77,.66)),.9*blob(vec2(3.5+cos(t*.45)*.8,-1.6+sin(t*.55)*.7),3.3));
          c=mix(c,lin(vec3(.62,.84,1.)),.8*blob(vec2(2.9+sin(t*.35),2.8),2.7)*(1.-.5*warm));
          c=mix(c,lin(vec3(1.,.93,.84)),.75*blob(vec2(-2.9,-2.9+sin(t*.6)*.5),2.9));
          gl_FragColor=linearToOutputTexel(vec4(c,1.));}`,
    }));
    sky.position.z = -5;
    sky.renderOrder = -1;
    sky.material.depthWrite = false;
    s.scene.add(sky);

    const glass = (o = {}) => new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.02, transmission: 1, thickness: 1.2, ior: 1.42, dispersion: 2.2, specularIntensity: 1, envMapIntensity: 1.5, attenuationColor: new THREE.Color("#cfc4ff"), attenuationDistance: 5, ...o });
    // Glass only bends what is drawn before it, and that means solid things. So the words mix by hand.
    const seen = { transparent: false, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor };
    const word = (text, size, w = 2048, h = 620) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, h / w), new THREE.MeshBasicMaterial({ ...seen, toneMapped: false, map: picture(w, h, (c) => { font(c, size, 680, "Geist", -0.055); c.textAlign = "center"; c.fillStyle = INK; c.fillText(text, w / 2, h / 2 + size * 0.3); }) }));
      m.renderOrder = 1;
      s.scene.add(m);
      return m;
    };
    const rain = word("rain", 620, 2048, 700), vell = word("Vell", 640, 2048, 700);

    // Drops, from tiny to as large as a hand.
    const ball = new THREE.SphereGeometry(1, 64, 48), drops = Array.from({ length: 26 }, (_, i) => {
      const m = new THREE.Mesh(ball, glass({ thickness: 0.7 }));
      m.userData = { x: (rand(i) - 0.5) * (tall ? 3.6 : 7.2), at: rand(i + 0.4), z: -0.6 + rand(i + 0.7) * 2, r: 0.05 + rand(i + 0.2) ** 2.5 * 0.34, v: 0.13 + rand(i + 0.8) * 0.14 };
      s.scene.add(m);
      return m;
    });
    const lens = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), glass({ thickness: 1.7, ior: 1.33, dispersion: 4 }));
    s.scene.add(lens);

    // The bottle: a thick block of glass, the perfume inside, a collar and a cap.
    const bottle = new THREE.Group();
    const block = slab(1.62, 2.02, 0.84, 0.2, glass({ thickness: 0.35, ior: 1.4, dispersion: 1.2, attenuationColor: new THREE.Color("#ffe4da"), attenuationDistance: 4 }));
    const juice = slab(1.3, 1.42, 0.5, 0.14, new THREE.MeshPhysicalMaterial({ color: "#ff7d57", roughness: 0.25, ...seen, opacity: 0.62, envMapIntensity: 0.28, emissive: "#ff6a45", emissiveIntensity: 0.12 }));
    juice.position.y = -0.14;
    juice.castShadow = false;
    juice.renderOrder = 2;
    const metal = new THREE.MeshPhysicalMaterial({ color: "#efeaf6", metalness: 0.55, roughness: 0.16, clearcoat: 1 });
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.16, 64), metal), cap = slab(0.72, 0.58, 0.72, 0.1, metal);
    collar.position.y = 1.08;
    cap.position.y = 1.45;
    block.castShadow = false;
    bottle.add(block, juice, collar, cap);
    s.scene.add(bottle);

    return (ctx, t, sub) => {
      sky.material.uniforms.t.value = t + 3;
      sky.material.uniforms.warm.value = move(t, 5.2, 7, ease.inOut);
      const bye = move(t, 4.9, 5.5, ease.in), k = move(t, 5.33, 6.7), name = move(t, 8, 8.9);
      for (const m of drops) {
        const d = m.userData, y = 3 - ((d.at + t * d.v) % 1) * 6, thin = t > 5.3 ? mix(0.55, 0.42, name) : 1;
        m.position.set(d.x * (t > 5.3 ? 1.15 : 1) + Math.sin(t * 0.7 + d.at * 9) * 0.05, y, d.z * (t > 5.3 ? 0.4 : 1));
        m.scale.set(d.r * thin, d.r * thin * (1.06 + d.v), d.r * thin);
      }
      // A very large drop slides across the word and bends it.
      const see = t > 2.3 && t < 5.5;
      rain.visible = lens.visible = see;
      const wide = (tall ? 4.2 : 4.6) * (1 + (t - 2.6) * 0.02) * mix(0.82, 1, move(t, 2.4, 3.2));
      rain.scale.setScalar(wide);
      rain.position.set(0, (tall ? 0.5 : 0.24) + bye * 0.5, -1);
      rain.material.opacity = move(t, 2.4, 2.9) * (1 - bye);
      lens.position.set(mix(tall ? -1.7 : -3.6, tall ? 0.85 : 1.7, ease.inOut(span(t, 2.3, 5.2))), (tall ? 0.5 : 0.24) + Math.sin(t * 1.4) * 0.07 - bye * 3, 0.5);
      const big = (tall ? 0.74 : 0.82) * spring(t, 2.3, 5, 0.3);
      lens.scale.set(big, big * (1.03 + Math.sin(t * 2.6) * 0.02), big * 0.8);

      bottle.visible = t > 5.3;
      bottle.position.set(0, mix(-4.2, tall ? 0.1 : -0.2, k) + Math.sin(t * 1.1) * 0.035, 0);
      bottle.rotation.y = mix(-2.6, 0.42, move(t, 5.33, 8.2, ease.soft)) + (t - 8) * -0.11 * name;
      bottle.rotation.x = 0.05;
      bottle.scale.setScalar(tall ? mix(0.88, 0.82, name) : mix(0.84, 0.8, name));
      vell.visible = name > 0;
      vell.scale.setScalar((tall ? 4.5 : 6.6) * mix(0.9, 1, name));
      vell.position.set(0, tall ? 0.05 : -0.05, -1.5);
      vell.material.opacity = clamp(name * 1.5);

      s.look([Math.sin(t * 0.35) * 0.35, 0.18, (tall ? 11.6 : 9.4) - t * 0.06], [0, tall ? -0.12 : -0.05, 0]);
      s.paint(ctx, sub);

      const o = { x: cx, y: tall ? 1390 : 950, size: tall ? 104 : 88, color: INK };
      words(ctx, t, tall ? "You know\nthat smell." : "You know that smell.", { ...o, size: tall ? 150 : 150, y: tall ? 840 : 590, at: 0.2, out: 2.2, gap: 0.14 });
      words(ctx, t, "After the", { ...o, y: tall ? 425 : 205, size: tall ? 80 : 76, at: 2.67, out: 4.9, weight: 500 });
      words(ctx, t, "We bottled it.", { ...o, at: 6, out: 7.85 });
      words(ctx, t, "Smells like rain.", { ...o, at: 8.9, size: tall ? 88 : 72, y: tall ? 1380 : 930, weight: 500 });
      signoff(ctx, env, t, 10.1, INK);
    };
  },
  music: (m) => {
    // Water and bells, with a lot of room.
    const drip = [91, 86, 88, 93, 84, 95, 88, 91];
    m.pad(0, [49, 56, 61, 64, 68], 4, 0.9, 1000);
    m.every(0, 8, 0.5, (b, i) => (rng(i) > 0.35 ? m.drop(b + rng(i + 9) * 0.16, 0.8, drip[i % 8]) : 0));
    m.every(0, 4, 1, (b, i) => m.bell(b, [80, 76, 73, 68][i], 0.7));
    m.pad(4, [45, 52, 57, 61, 68], 4, 0.9, 1200);
    m.every(4, 8, 0.5, (b, i) => m.bell(b, [73, 76, 80, 85, 83, 80, 76, 73][i], 0.55, 1.2));
    m.whoosh(4, 0.5, 1);
    m.rise(6.4, 8, 0.6);
    m.whoosh(8.1, 0.8, 1);
    m.boom(8, 0.55);
    m.every(8, 16, 1, (b, i) => { m.kick(b, 0.45); if (i % 2) m.snap(b, 0.4); m.brush(b + 0.5, 0.6); });
    m.pad(8, [42, 54, 57, 61, 64], 4, 1, 1500);
    m.pad(12, [45, 57, 61, 64, 71], 6, 1.1, 1800);
    m.every(8, 16, 0.5, (b, i) => m.keys(b, [73, 76, 81, 85, 80, 76, 73, 69, 73, 76, 81, 88, 85, 81, 76, 73][i], i % 2 ? 0.4 : 0.75, 1.3));
    m.bass(8, 30, 3.5, 0.9);
    m.bass(12, 33, 3.5, 0.9);
    m.roll(12, [69, 73, 76, 81, 85, 88], "bell", 0.9, 0.1);
    m.roll(16, [57, 64, 69, 73, 76, 81], "keys", 0.9, 0.07);
    m.drop(17, 0.9, 93);
  },
};
const rng = (i) => rand(i * 1.3 + 2);
