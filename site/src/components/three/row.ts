import { CanvasTexture, Group, LinearFilter, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, PlaneGeometry, Raycaster, ShapeGeometry, SRGBColorSpace, TextureLoader, Vector2, VideoTexture, type Texture } from "three"

import { clamp, createStage, ease, isCalm, plate, roundShape } from "./stage"

/* A round row of thick glass cards. The one in front plays its video and stands exactly on the link of the page. */

export type RowItem = { id: string; picture: string; video: string }
type Options = {
  items: RowItem[]
  /** The part of the page where the front card stands. */
  front: HTMLElement
  onFront: (index: number) => void
  onReady: () => void
  onLost: () => void
}
const DEPTH = 0.13, SEEN = 3

const gradient = (draw: (c: CanvasRenderingContext2D) => void, w: number, h: number) => {
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h })
  draw(canvas.getContext("2d")!)
  return new CanvasTexture(canvas)
}

function card(w: number, h: number, mirror: Texture) {
  const r = Math.min(w, h) * 0.045, group = new Group()
  const edge = new MeshPhysicalMaterial({ color: "#2e2550", roughness: 0.26, metalness: 0.25, clearcoat: 0.7, clearcoatRoughness: 0.2, emissive: "#7540fa", transparent: true })
  const body = new Mesh(plate(w, h, DEPTH, r), edge)
  const shape = new ShapeGeometry(roundShape(w - 0.04, h - 0.04, r), 16), uv = shape.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / w + 0.5, uv.getY(i) / h + 0.5)
  const print = () => new MeshBasicMaterial({ toneMapped: false, transparent: true, color: "#161221" })
  const picture = new Mesh(shape, print()), film = new Mesh(shape, print()), below = new Mesh(shape, print())
  picture.position.z = 0.004
  film.position.z = 0.008
  film.visible = false
  below.scale.y = -1
  below.position.set(0, -h - 0.06, 0.004)
  below.material.alphaMap = mirror
  group.add(body, picture, film, below)
  return { group, edge, picture, film, below }
}

export function createRow(host: HTMLElement, { items, front, onFront, onReady, onLost }: Options) {
  const calm = isCalm(), n = items.length
  const stage = createStage(host, { frame, theme, resize: fit, lost: onLost, eye: 18 })
  const box = front.getBoundingClientRect(), w = box.width / 100, h = box.height / 100
  const mirror = gradient((c) => {
    const g = c.createLinearGradient(0, 128, 0, 0)
    g.addColorStop(0, "#5a5a5a")
    g.addColorStop(0.09, "#1c1c1c")
    g.addColorStop(0.2, "#000")
    c.fillStyle = g
    c.fillRect(0, 0, 4, 128)
  }, 4, 128)
  const cards = items.map(() => card(w, h, mirror))
  const halo = new Mesh(new PlaneGeometry(w * 1.9, h + 1.9), new MeshBasicMaterial({ color: "#7c4dff", transparent: true, depthWrite: false, toneMapped: false, map: gradient((c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
    g.addColorStop(0, "rgba(255,255,255,1)")
    g.addColorStop(0.5, "rgba(255,255,255,.35)")
    g.addColorStop(1, "rgba(255,255,255,0)")
    c.fillStyle = g
    c.fillRect(0, 0, 128, 128)
  }, 128, 128) }))
  halo.position.z = -1
  halo.renderOrder = -1
  stage.root.add(halo, ...cards.map((c) => c.group))

  // ---------- pictures and videos ----------
  const loader = new TextureLoader(), asked = new Set<number>()
  const look = (t: Texture) => {
    t.colorSpace = SRGBColorSpace
    t.anisotropy = stage.renderer.capabilities.getMaxAnisotropy()
    return t
  }
  const load = (i: number) => {
    if (asked.has(i)) return
    asked.add(i)
    loader.load(items[i].picture, (t) => {
      if (gone) return t.dispose()
      for (const m of [cards[i].picture.material, cards[i].below.material]) {
        m.map = look(t)
        m.needsUpdate = true
      }
      tint = true
      stage.redraw()
      if (i === 0) ready()
    })
  }
  const videos = new Map<number, { el: HTMLVideoElement; texture: VideoTexture; on: boolean }>()
  const prepare = (i: number) => {
    if (videos.has(i)) return
    const el = Object.assign(document.createElement("video"), { src: items[i].video, muted: true, playsInline: true, preload: "auto" })
    const texture = look(new VideoTexture(el)) as VideoTexture, film = cards[i].film
    texture.minFilter = LinearFilter
    texture.generateMipmaps = false
    const video = { el, texture, on: false }
    el.addEventListener("timeupdate", () => {
      if (video.on || el.readyState < 2 || !el.currentTime) return
      video.on = true
      film.material.map = texture
      film.material.needsUpdate = true
      film.material.opacity = 0
      film.visible = true
    })
    el.addEventListener("ended", () => i === at && !grabbed && go(1))
    videos.set(i, video)
  }
  const forget = (i: number) => {
    const video = videos.get(i)
    if (!video) return
    videos.delete(i)
    cards[i].film.visible = false
    cards[i].film.material.map = null
    cards[i].film.material.needsUpdate = true
    video.el.pause()
    video.el.removeAttribute("src")
    video.el.load()
    video.texture.dispose()
  }
  /** The front video plays, the next one gets ready, and the far ones are forgotten. */
  const play = () => {
    for (const [i, { el }] of videos) {
      if (i !== at) el.pause()
      if (Math.abs(offset(i, at)) > 1) forget(i)
    }
    if (calm || !watched) return videos.get(at)?.el.pause()
    prepare(at)
    const { el } = videos.get(at)!
    if (el.ended) el.currentTime = 0
    el.play().then(() => current(el) && prepare((at + 1) % n)).catch(() => {})
  }
  const current = (el: HTMLVideoElement) => !gone && videos.get(at)?.el === el

  // ---------- where every card stands ----------
  let pos = 0, goal = 0, at = 0, over = -1, watched = false, gone = false, tint = true, light = false, shown = false
  let tx = 0, ty = 0, gx = 0, gy = 0, lastFrame = -1
  const lift = items.map(() => 0)
  const offset = (i: number, from: number) => ((((i - from) % n) + n * 1.5) % n) - n / 2
  /** Keeps the front card exactly on its link, at every size of the window. */
  function fit() {
    const a = host.getBoundingClientRect(), b = front.getBoundingClientRect()
    stage.root.scale.setScalar(b.width / 100 / w)
    stage.root.position.set((b.left + b.width / 2 - a.left - a.width / 2) / 100, (a.top + a.height / 2 - b.top - b.height / 2) / 100, 0)
    place()
  }
  function place() {
    cards?.forEach(({ group, edge, picture, film, below }, i) => {
      const d = offset(i, pos), m = Math.abs(d), side = Math.sign(d), near = Math.min(m, 1), far = Math.max(m - 1, 0), up = lift[i] * near
      const fade = clamp((SEEN + 0.6 - m) / 0.6, 0, 1), turn = near * near * (3 - 2 * near)
      group.visible = fade > 0.01
      if (!group.visible) return
      const size = 1 - 0.2 * turn - 0.05 * far + 0.03 * up
      group.scale.setScalar(size)
      group.position.set(side * (near * w * 0.69 + far * w * 0.25), 0, -turn * w * 0.14 - far * w * 0.08 + up * w * 0.05)
      group.rotation.y = -side * turn * (0.92 - up * 0.2)
      const shade = light ? 1 - 0.14 * near + 0.1 * up : 1 - 0.5 * near - far * 0.08 + up * 0.38
      picture.material.color.setScalar(picture.material.map ? shade : 0.1)
      film.material.color.setScalar(shade)
      below.material.color.setScalar(below.material.map ? shade : 0.1)
      edge.emissiveIntensity = (light ? 0.05 : 0.16) + up * 0.5
      picture.material.opacity = edge.opacity = fade
      below.material.opacity = fade * (light ? 0.3 : 0.9)
    })
  }
  function theme(now: boolean) {
    light = now
    for (const { edge } of cards) edge.color.set(light ? "#cfc6ee" : "#2e2550")
    halo.material.opacity = light ? 0.2 : 0.42
    tint = true
  }
  function frame(dt: number) {
    const before = [pos, tx, ty].join()
    if (!grabbed) pos = calm ? goal : ease(pos, goal, 7, dt)
    tx = ease(tx, gx, 5, dt)
    ty = ease(ty, gy, 5, dt)
    stage.root.rotation.set(ty, tx, 0)
    let moved = tint || before !== [pos, tx, ty].join()
    lift.forEach((v, i) => {
      const to = i === over ? 1 : 0
      if (v === to) return
      lift[i] = calm ? to : ease(v, to, 12, dt)
      moved = true
    })
    const front = ((Math.round(pos) % n) + n) % n
    if (front !== at) {
      at = front
      onFront(at)
      // Coming back to a clip starts it again, so it does not end a moment later.
      const again = videos.get(at)?.el
      if (again) again.currentTime = 0
      play()
    }
    const video = videos.get(at), { film } = cards[at]
    if (film.visible && film.material.opacity < 1) {
      film.material.opacity = Math.min(1, film.material.opacity + dt * 5)
      moved = true
    }
    if (video && video.el.currentTime !== lastFrame) {
      lastFrame = video.el.currentTime
      moved = true
    }
    if (moved) place()
    tint = false
    return moved
  }
  const ready = () => {
    if (shown) return
    shown = true
    place()
    stage.start()
    onReady()
    items.forEach((_, i) => load(i))
    watch.observe(host)
  }
  const watch = new IntersectionObserver(([e]) => {
    watched = e.isIntersecting
    play()
  }, { threshold: 0.3 })

  // ---------- the hand ----------
  let grabbed: { x: number; from: number; moved: boolean; last: number; time: number; speed: number } | null = null
  const ray = new Raycaster(), point = new Vector2()
  const find = (e: MouseEvent) => {
    const r = host.getBoundingClientRect()
    ray.setFromCamera(point.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), stage.camera)
    const hit = ray.intersectObjects(cards.filter((c) => c.group.visible).map((c) => c.picture))[0]
    return hit ? cards.findIndex((c) => c.picture === hit.object) : -1
  }
  const step = () => front.clientWidth * 0.62 // how far a finger moves for one card
  const down = (e: PointerEvent) => {
    if (e.button || !e.isPrimary) return
    grabbed = { x: e.clientX, from: pos, moved: false, last: e.clientX, time: e.timeStamp, speed: 0 }
  }
  const move = (e: PointerEvent) => {
    if (grabbed && e.isPrimary) {
      const dx = e.clientX - grabbed.x
      if (!grabbed.moved && Math.abs(dx) > 6) {
        grabbed.moved = true
        host.setPointerCapture(e.pointerId)
        host.style.cursor = "grabbing"
      }
      if (!grabbed.moved) return
      const dt = Math.max(e.timeStamp - grabbed.time, 1)
      grabbed.speed = grabbed.speed * 0.6 + ((e.clientX - grabbed.last) / dt) * 0.4
      grabbed.last = e.clientX
      grabbed.time = e.timeStamp
      pos = goal = grabbed.from - dx / step()
      tint = true
      return
    }
    if (e.pointerType !== "mouse") return
    const r = host.getBoundingClientRect()
    if (!calm) {
      gx = ((e.clientX - r.left) / r.width - 0.5) * 0.14
      gy = ((e.clientY - r.top) / r.height - 0.5) * 0.08
    }
    over = find(e)
    host.style.cursor = over < 0 || over === at ? "grab" : "pointer"
  }
  const up = (e: PointerEvent) => {
    if (!grabbed) return
    const { moved, speed, time, from } = grabbed
    grabbed = null
    host.style.cursor = "grab"
    if (!moved) return
    const push = e.timeStamp - time < 80 ? clamp((speed * 150) / step(), -0.4, 0.4) : 0 // a quick flick helps, but one flick is one card
    goal = clamp(Math.round(pos - push), Math.round(from) - 3, Math.round(from) + 3)
    addEventListener("click", stop, { capture: true, once: true }) // a drag that ends on the link must not open it
    setTimeout(() => removeEventListener("click", stop, { capture: true }), 50)
  }
  const stop = (e: Event) => { e.preventDefault(); e.stopPropagation() }
  const click = (e: MouseEvent) => {
    if (front.contains(e.target as Node)) return
    const i = find(e)
    if (i >= 0) go(Math.round(offset(i, Math.round(goal))))
  }
  const leave = () => { over = -1; gx = gy = 0 }
  const go = (by: number) => void (goal = Math.round(goal) + by)
  host.addEventListener("pointerdown", down)
  host.addEventListener("pointermove", move, { passive: true })
  host.addEventListener("pointerup", up)
  host.addEventListener("pointercancel", up)
  host.addEventListener("pointerleave", leave)
  host.addEventListener("click", click)
  load(0)

  return {
    go,
    dispose() {
      gone = true
      watch.disconnect()
      for (const i of [...videos.keys()]) forget(i)
      host.removeEventListener("pointerdown", down)
      host.removeEventListener("pointermove", move)
      host.removeEventListener("pointerup", up)
      host.removeEventListener("pointercancel", up)
      host.removeEventListener("pointerleave", leave)
      host.removeEventListener("click", click)
      host.style.cursor = ""
      stage.dispose()
    },
  }
}
