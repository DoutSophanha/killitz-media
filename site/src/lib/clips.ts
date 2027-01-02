import data from "./clips.json"

/** One card: a product ad style or a story. The full prompt is only on its own page. */
export type Clip = (typeof data.clips)[number]

export const groups: string[] = data.groups
export const categories: string[] = data.categories
export const PRODUCT = "Product ads"

/** The same mixed order every time: newest day first, videos before pictures, and two neighbours with a different group and look. */
const mix = (clips: Clip[]) => {
  const turn = (id: string) => [...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7)
  const rest = [...clips].sort((a, b) => b.added.slice(0, 10).localeCompare(a.added.slice(0, 10)) || Number(b.video) - Number(a.video) || turn(a.id) - turn(b.id)), out: Clip[] = []
  while (rest.length) {
    const last = out.at(-1), { video } = rest[0], day = rest[0].added.slice(0, 10)
    const next = rest.findIndex((c) => c.added.slice(0, 10) === day && c.video === video && (!last || (c.group !== last.group && c.look !== last.look)))
    out.push(...rest.splice(Math.max(next, 0), 1))
  }
  return out
}
export const clips: Clip[] = mix(data.clips)
/** The clips that have a finished video. The others show three pictures for now. */
export const films = clips.filter((c) => c.video)

/** The 30 clips that everybody can open, some of every kind. They all have a video. The list is kit/open.json. */
const OPEN = new Set(data.open)
export const isOpen = (id: string) => OPEN.has(id)
export const openClips = clips.filter((c) => isOpen(c.id))

/** A new random order every time, where two neighbours have a different group. `last` is not the first one again. */
export const shuffle = (clips: Clip[], last?: string) => {
  const rest = [...clips], out: Clip[] = []
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[rest[i], rest[j]] = [rest[j], rest[i]]
  }
  while (rest.length) {
    const before = out.at(-1), next = rest.findIndex((c) => (before ? c.group !== before.group : c.id !== last))
    out.push(...rest.splice(Math.max(next, 0), 1))
  }
  return out
}

export const media = (id: string, file: "sample.mp4" | "sample-vertical.mp4" | "card.mp4" | "card.jpg" | "poster.jpg" | "poster-vertical.jpg" | "start-vertical.jpg" | `picture-${number}.jpg`) => `/media/${id}/${file}`
