import { DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, Mesh, NeutralToneMapping, PerspectiveCamera, PMREMGenerator, Scene, Shape, SRGBColorSpace, WebGLRenderer, type Material, type Object3D, type Texture } from "three"
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js"

/* What both 3D scenes share, in the look of the Killitz website: soft studio light with a violet edge, and a renderer that
   only works while the scene is on screen. One unit is 100 CSS pixels, so a 3D thing can stand exactly on a part of the page. */

export const isLight = () => !document.documentElement.classList.contains("dark")
export const isCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches
/** Moves a number softly to another one, the same on a slow and a fast screen. */
export const ease = (from: number, to: number, speed: number, dt: number) => (Math.abs(to - from) < 0.0004 ? to : to + (from - to) * Math.exp(-speed * dt))
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

type Options = {
  /** Moves the scene. Returns true when the picture changed. */
  frame: (dt: number, time: number) => boolean
  /** The page switched between light and dark. */
  theme: (light: boolean) => void
  resize?: () => void
  lost: () => void
  /** How wide the eye opens. A small number makes the far things bigger. */
  eye?: number
}

export function createStage(host: HTMLElement, { frame, theme, resize, lost, eye = 26 }: Options) {
  const canvas = document.createElement("canvas")
  canvas.className = "absolute inset-0 size-full"
  canvas.setAttribute("aria-hidden", "true")
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = NeutralToneMapping
  host.append(canvas)

  const scene = new Scene(), camera = new PerspectiveCamera(eye, 1, 0.1, 80)
  const maker = new PMREMGenerator(renderer), room = maker.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = room.texture
  maker.dispose()
  const key = new DirectionalLight(0xf8f6ff, 1.5), rim = new DirectionalLight(0x9b82ff, 2.7), fill = new DirectionalLight(0x5264ff, 0.5)
  key.position.set(-4, 7.5, 10.5)
  rim.position.set(7.5, 3.5, -5.2)
  fill.position.set(-6.5, -3.5, 4.5)
  const root = new Group()
  scene.add(root, key, rim, fill, new HemisphereLight(0xf4f0ff, 0x160f2e, 0.4))

  let seen = false, dirty = true, loop = 0, last = 0
  const draw = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    if (frame(dt, now / 1000) || dirty) {
      dirty = false
      renderer.render(scene, camera)
    }
    loop = requestAnimationFrame(draw)
  }
  const run = () => {
    cancelAnimationFrame(loop)
    if (!seen || document.hidden) return
    last = performance.now()
    loop = requestAnimationFrame(draw)
  }
  const fit = () => {
    const w = host.clientWidth, h = host.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(4e6 / (w * h))))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.position.z = h / 200 / Math.tan((camera.fov * Math.PI) / 360)
    camera.updateProjectionMatrix()
    resize?.()
    dirty = true
    if (seen) renderer.render(scene, camera) // at once, or the picture blinks while the window changes
  }
  const paint = () => {
    scene.environmentIntensity = isLight() ? 0.75 : 0.45
    theme(isLight())
    dirty = true
  }
  const sizes = new ResizeObserver(fit), views = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run() }), looks = new MutationObserver(paint)
  const onLost = (e: Event) => { e.preventDefault(); lost() }
  canvas.addEventListener("webglcontextlost", onLost)
  document.addEventListener("visibilitychange", run)
  return {
    canvas, scene, root, camera, renderer,
    start() {
      fit()
      paint()
      renderer.render(scene, camera)
      sizes.observe(host)
      views.observe(host)
      looks.observe(document.documentElement, { attributeFilter: ["class"] })
    },
    redraw: () => void (dirty = true),
    dispose() {
      cancelAnimationFrame(loop)
      sizes.disconnect()
      views.disconnect()
      looks.disconnect()
      document.removeEventListener("visibilitychange", run)
      canvas.removeEventListener("webglcontextlost", onLost)
      scene.traverse((o: Object3D) => {
        if (!(o instanceof Mesh)) return
        o.geometry.dispose()
        for (const m of [o.material].flat() as (Material & { map?: Texture | null; alphaMap?: Texture | null })[]) {
          m.map?.dispose()
          m.alphaMap?.dispose()
          m.dispose()
        }
      })
      room.dispose()
      renderer.dispose()
      renderer.forceContextLoss() // a browser allows about 16 at once, so give this one back now
      canvas.remove()
    },
  }
}
export type Stage = ReturnType<typeof createStage>

export function roundShape(w: number, h: number, r: number) {
  const s = new Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y)
  return s
}
/** A plate with real thickness and a polished edge. Its front is at z = 0. */
export function plate(w: number, h: number, d: number, r: number, bevel = 0.02) {
  const g = new ExtrudeGeometry(roundShape(w - bevel * 2, h - bevel * 2, r), { depth: d - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 16 })
  g.translate(0, 0, bevel - d)
  return g
}
