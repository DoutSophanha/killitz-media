// The 3D studio: a renderer, soft lights, and a few shapes with round edges.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { SVGLoader } from "three/addons/loaders/SVGLoader.js";
import { rand } from "./util.js";

export { THREE };

/**
 * A studio of glowing panels. They are what you see reflected in glossy things.
 * `panels` is a list of [x, y, z, width, height, color, strength].
 */
const surroundings = (renderer, panels, fill) => {
  const room = new THREE.Scene();
  room.background = new THREE.Color(fill);
  for (const [x, y, z, w, h, color, strength] of panels) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(strength), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  }
  const maker = new THREE.PMREMGenerator(renderer);
  const map = maker.fromScene(room, 0.02).texture;
  maker.dispose();
  return map;
};

export const stage = (env, { fov = 26, panels, fill = "#222", light = {}, exposure = 1 } = {}) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(env.W, env.H, false);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  scene.environment = surroundings(renderer, panels ?? [[0, 6, 2, 8, 5, "#fff", 5], [-7, 2, 3, 3, 7, "#fff", 3], [7, 1, 2, 2, 6, "#fff", 2]], fill);
  const camera = new THREE.PerspectiveCamera(fov, env.W / env.H, 0.1, 200);
  const { from = [4, 9, 6], strength = 2.2, color = "#fff", reach = 9, size = 0.9 } = light;
  const sun = new THREE.DirectionalLight(color, strength);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.5, far: 50 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 5;
  scene.add(sun, sun.target);
  const base = new THREE.Vector3(...from);
  return {
    renderer, scene, camera, sun,
    /** Point the camera. */
    look(from, to, roll = 0) {
      camera.position.set(...from);
      camera.up.set(Math.sin(roll), Math.cos(roll), 0);
      camera.lookAt(...to);
    },
    /**
     * Draws the scene onto the picture. `sub` is which of the moments inside one frame this is.
     * The light moves a little every time, so the average of all moments has soft shadows.
     */
    paint(ctx, sub = 0) {
      const a = sub * 2.39996, r = size * Math.sqrt((sub + 0.5) / env.samples);
      sun.position.copy(base).add(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
      camera.setViewOffset(env.W, env.H, rand(sub + 1) - 0.5, rand(sub + 9) - 0.5, env.W, env.H);
      renderer.render(scene, camera);
      ctx.drawImage(renderer.domElement, 0, 0);
    },
  };
};

export const slab = (w, h, d, r, material) => {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 6, Math.min(r, d / 2, w / 2, h / 2)), material);
  m.castShadow = m.receiveShadow = true;
  return m;
};
/** A flat shape with round corners, with a picture that fits it exactly. */
export const sheet = (w, h, r, material) => {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r).lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r).lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 12), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
  return new THREE.Mesh(g, material);
};
/** A card: a flat shape that is as thick as `d`, with round corners seen from the front. */
export const card = (w, h, d, r, front, side) => {
  const s = sheet(w, h, r, front);
  const shape = new THREE.Shape(s.geometry.parameters.shapes.getPoints(12));
  const g = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3 });
  const body = new THREE.Mesh(g, side), all = new THREE.Group();
  body.position.z = -d;
  s.position.z = 0.0135;
  body.castShadow = body.receiveShadow = s.receiveShadow = true;
  all.add(body, s);
  return all;
};
/** Solid 3D from an SVG path. Centered, and `height` units high. */
export const solid = (d, height, depth, material, bevel = 0.012) => {
  const { paths } = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
  const g = new THREE.ExtrudeGeometry(paths.flatMap((p) => p.toShapes()), { depth: 1, bevelEnabled: false, curveSegments: 24 });
  g.computeBoundingBox();
  const b = g.boundingBox, k = height / (b.max.y - b.min.y);
  const shapes = paths.flatMap((p) => p.toShapes());
  const fine = new THREE.ExtrudeGeometry(shapes, { depth: depth / k, bevelEnabled: true, bevelSize: bevel / k, bevelThickness: bevel / k, bevelSegments: 4, curveSegments: 24 });
  fine.translate(-(b.max.x + b.min.x) / 2, -(b.max.y + b.min.y) / 2, -depth / k / 2);
  fine.scale(k, -k, k);
  // Turning the y axis over also turned every triangle inside out. Turn them back.
  const p = fine.attributes.position.array, uv = fine.attributes.uv.array;
  for (let i = 0; i < p.length; i += 9) for (let j = 0; j < 3; j++) [p[i + 3 + j], p[i + 6 + j]] = [p[i + 6 + j], p[i + 3 + j]];
  for (let i = 0; i < uv.length; i += 6) for (let j = 0; j < 2; j++) [uv[i + 2 + j], uv[i + 4 + j]] = [uv[i + 4 + j], uv[i + 2 + j]];
  fine.computeVertexNormals();
  const m = new THREE.Mesh(fine, material);
  m.castShadow = m.receiveShadow = true;
  return m;
};
/** A picture drawn with canvas commands, to put on a 3D thing. */
export const picture = (w, h, draw, color = true) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
};
