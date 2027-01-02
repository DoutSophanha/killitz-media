import { BoxGeometry, CanvasTexture, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, Raycaster, ShapeGeometry, Shape, SRGBColorSpace, TorusGeometry, Vector2, type BufferGeometry, type Material } from "three"
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js"

import { clamp, createStage, ease, isCalm, plate, roundShape } from "./stage"

/* The Killitz star as one solid piece, with a tile for every place to follow. Drag the star to spin it, and click a tile to open it. */

export type Tile = { name: string; icon: string; url: string }
type Options = { mark: string; tiles: Tile[]; onOver: (index: number) => void; onReady: () => void; onLost: () => void }

/** A flat drawing as a solid thing, `size` units wide, with its middle at 0. */
function solid(path: string, size: number, depth: number, material: Material, bevel: number) {
  const group = new Group(), geometries: BufferGeometry[] = []
  const drawing = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${path}"/></svg>`).paths[0]
  const shapes = SVGLoader.createShapes(drawing)
  const points = shapes.flatMap((s) => s.getPoints(8)), xs = points.map((p) => p.x), ys = points.map((p) => p.y)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)], u = size / Math.max(right - left, bottom - top), b = bevel / u
  for (const shape of shapes) {
    const g = new ExtrudeGeometry(shape, { depth: depth / u - b * 2, bevelEnabled: true, bevelSize: b, bevelOffset: -b * 0.6, bevelThickness: b, bevelSegments: 5, curveSegments: 24 })
    g.translate(-(left + right) / 2, -(top + bottom) / 2, -depth / u / 2 + b)
    // A drawing counts down the page, and a scene counts up: half a turn puts it right without turning it inside out.
    g.rotateX(Math.PI)
    g.scale(u, u, u)
    geometries.push(g)
    group.add(new Mesh(g, material))
  }
  return group
}

const PLACES = [ // for a scene of 5.2 units: x, y, z, and how it is turned
  { at: [-1.72, 0.98, 0.5], turn: [0.1, 0.42, 0.06] },
  { at: [1.72, 0.5, 0.7], turn: [0.06, -0.42, -0.05] },
  { at: [-0.95, -1.5, 1], turn: [-0.18, 0.3, -0.05] },
]
const instagram = () => {
  const canvas = Object.assign(document.createElement("canvas"), { width: 256, height: 256 }), c = canvas.getContext("2d")!
  const g = c.createRadialGradient(70, 270, 0, 70, 270, 300)
  for (const [at, color] of [[0, "#ffd36b"], [0.28, "#ff8a3d"], [0.55, "#f5316f"], [0.8, "#b52fd0"], [1, "#6a4bf0"]] as const) g.addColorStop(at, color)
  c.fillStyle = g
  c.fillRect(0, 0, 256, 256)
  const t = new CanvasTexture(canvas)
  t.colorSpace = SRGBColorSpace
  return t
}

export function createStar(host: HTMLElement, { mark, tiles, onOver, onReady, onLost }: Options) {
  const calm = isCalm(), SIZE = 1.3
  const stage = createStage(host, { frame, theme, resize: () => stage.root.scale.setScalar(Math.min(host.clientWidth / 590, host.clientHeight / 480)), lost: onLost })
  const glossy = (color: string, more = {}) => new MeshPhysicalMaterial({ color, roughness: 0.24, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.16, ...more })
  const violet = glossy("#6a34f2", { emissive: "#5a22e8", roughness: 0.2, metalness: 0.35, envMapIntensity: 2.4 })
  const star = new Group(), big = solid(mark, 2.9, 0.5, violet, 0.045)
  star.add(big)
  star.position.set(0, 0.05, -0.5)

  const orbit = new Group(), line = new MeshBasicMaterial({ color: "#a688ff", transparent: true })
  for (const r of [2.15, 2.42]) orbit.add(new Mesh(new TorusGeometry(r, r > 2.2 ? 0.006 : 0.012, 8, 160), line))
  const bead = new Mesh(new BoxGeometry(0.13, 0.13, 0.13), glossy("#a688ff", { emissive: "#7c4dff", emissiveIntensity: 0.8 }))
  orbit.add(bead)
  orbit.position.z = -0.5
  orbit.rotation.set(-1.18, 0.2, 0)

  const things = tiles.map(({ name, icon }, i) => {
    const group = new Group(), inside = new Group()
    const body = glossy("#1d1730", { emissive: "#7540fa" }), ink = glossy("#ffffff", { clearcoat: 0.4 })
    inside.add(new Mesh(plate(SIZE, SIZE, 0.3, 0.3, 0.04), body))
    if (name === "Instagram") {
      const shape = new ShapeGeometry(roundShape(SIZE - 0.07, SIZE - 0.07, 0.3), 16), uv = shape.attributes.uv
      for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) / SIZE + 0.5, uv.getY(k) / SIZE + 0.5)
      const face = new Mesh(shape, glossy("#ffffff", { map: instagram(), metalness: 0 }))
      face.position.z = 0.003
      inside.add(face)
    }
    const logo = solid(icon, 0.74, 0.12, ink, 0.012)
    logo.position.z = 0.05
    inside.add(logo)
    group.add(inside)
    const { at, turn } = PLACES[i]
    group.position.set(at[0], at[1], at[2])
    group.rotation.set(turn[0], turn[1], turn[2])
    return { name, group, inside, body, ink, lift: 0 }
  })
  // A small gold star jumps up beside GitHub.
  const points = new Shape()
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 + Math.PI / 2, r = i % 2 ? 0.1 : 0.22
    points[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r)
  }
  const geometry = new ExtrudeGeometry(points, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4 })
  geometry.translate(0, 0, -0.025)
  const gold = new Mesh(geometry, glossy("#ffb829", { emissive: "#ff9500", emissiveIntensity: 0.25 })), github = things.findIndex((t) => t.name === "GitHub")
  gold.position.set(SIZE * 0.48, SIZE * 0.5, 0.2)
  things[github]?.inside.add(gold)
  stage.root.add(star, orbit, ...things.map((t) => t.group))

  function theme(light: boolean) {
    violet.emissiveIntensity = light ? 0.1 : 0.14
    line.opacity = light ? 0.55 : 0.5
    for (const { name, body, ink } of things) {
      const white = name === "GitHub" && !light
      body.color.set(name === "Instagram" ? "#8a35e0" : white ? "#f4f0ff" : "#1d1730")
      body.emissiveIntensity = name === "X" ? 0.12 : 0
      ink.color.set(white ? "#1d1730" : "#ffffff")
    }
  }

  let gx = 0, gy = 0, tx = 0, ty = 0, over = -1, asked = -1, spin = -0.35, speed = 0, clock = 0
  function frame(dt: number) {
    clock += calm ? 0 : dt
    tx = ease(tx, gx, 4, dt)
    ty = ease(ty, gy, 4, dt)
    stage.root.rotation.set(ty, tx, 0)
    if (!grabbed) {
      spin += speed * dt
      speed *= Math.exp(-1.6 * dt)
      // Back to the front, always the short way round.
      const home = Math.round(spin / Math.PI) * Math.PI
      if (Math.abs(speed) < 1.5) spin = ease(spin, home, 1.4, dt)
    }
    star.rotation.y = spin + Math.sin(clock * 0.7) * 0.3
    star.position.y = 0.05 + Math.sin(clock * 0.9) * 0.05
    bead.position.set(Math.cos(clock * 0.6 + 1) * 2.15, Math.sin(clock * 0.6 + 1) * 2.15, 0)
    bead.rotation.set(clock, clock * 0.8, 0)
    things.forEach((t, i) => {
      const { at, turn } = PLACES[i]
      t.lift = ease(t.lift, i === over || i === asked ? 1 : 0, 9, dt)
      const k = 1 - t.lift
      t.inside.position.set(0, Math.sin(clock * 1.1 + i * 2.1) * 0.07 * k + t.lift * 0.1, t.lift * 0.55)
      t.group.rotation.set(turn[0] * k, turn[1] * k + Math.sin(clock * 0.8 + i) * 0.05 * k, turn[2] * k)
      t.group.position.set(at[0], at[1], at[2])
    })
    gold.rotation.y = Math.sin(clock * 1.3) * 0.5 + (things[github]?.lift ?? 0) * Math.PI * 2
    gold.scale.setScalar(1 + (things[github]?.lift ?? 0) * 0.5)
    return true
  }

  const ray = new Raycaster(), point = new Vector2(), groups = things.map((t) => t.group)
  const find = (e: MouseEvent) => {
    const r = host.getBoundingClientRect()
    ray.setFromCamera(point.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), stage.camera)
    for (const { object } of ray.intersectObjects(groups)) {
      const i = groups.findIndex((g) => { let hit = false; g.traverse((o) => void (hit ||= o === object)); return hit })
      if (i >= 0) return i
    }
    return -1
  }
  const see = (i: number) => {
    if (i === over) return
    over = i
    onOver(i)
    host.style.cursor = i < 0 ? "grab" : "pointer"
  }
  let grabbed: { x: number; from: number; last: number; time: number; moved: boolean } | null = null
  const down = (e: PointerEvent) => {
    if (e.button || !e.isPrimary) return
    grabbed = { x: e.clientX, from: spin, last: e.clientX, time: e.timeStamp, moved: false }
    speed = 0
  }
  const move = (e: PointerEvent) => {
    if (grabbed && e.isPrimary) {
      if (!grabbed.moved && Math.abs(e.clientX - grabbed.x) > 6) {
        grabbed.moved = true
        host.setPointerCapture(e.pointerId)
        see(-1)
        host.style.cursor = "grabbing"
      }
      if (!grabbed.moved) return
      spin = grabbed.from + (e.clientX - grabbed.x) * 0.012
      speed = clamp(((e.clientX - grabbed.last) / Math.max(e.timeStamp - grabbed.time, 1)) * 12, -14, 14)
      grabbed.last = e.clientX
      grabbed.time = e.timeStamp
      return
    }
    if (e.pointerType !== "mouse") return
    const r = host.getBoundingClientRect()
    if (!calm) {
      gx = ((e.clientX - r.left) / r.width - 0.5) * 0.4
      gy = ((e.clientY - r.top) / r.height - 0.5) * 0.25
    }
    see(find(e))
  }
  const up = (e: PointerEvent) => {
    if (!grabbed) return
    const { moved, time } = grabbed
    grabbed = null
    if (e.timeStamp - time > 80 || calm) speed = 0
    host.style.cursor = "grab"
    if (moved || e.type === "pointercancel") return
    const i = find(e)
    if (i >= 0) open(tiles[i].url, "_blank", "noopener,noreferrer")
  }
  const leave = () => { gx = gy = 0; see(-1) }
  host.addEventListener("pointerdown", down)
  host.addEventListener("pointermove", move, { passive: true })
  host.addEventListener("pointerup", up)
  host.addEventListener("pointercancel", up)
  host.addEventListener("pointerleave", leave)
  stage.start()
  onReady()
  return {
    /** A button on the page lifts its tile. */
    point: (index: number) => void (asked = index),
    dispose() {
      host.removeEventListener("pointerdown", down)
      host.removeEventListener("pointermove", move)
      host.removeEventListener("pointerup", up)
      host.removeEventListener("pointercancel", up)
      host.removeEventListener("pointerleave", leave)
      host.style.cursor = ""
      stage.dispose()
    },
  }
}
