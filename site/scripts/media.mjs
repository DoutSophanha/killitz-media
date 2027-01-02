// Copies the videos, prompts, logo and fonts from the main folder into the site, so there is only one place to change them.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs"
import { spawnSync } from "node:child_process"
import path from "node:path"
import { GROUPS, loadStories } from "../../kit/stories.mjs"
import { fill } from "../../kit/fill.mjs"
import { OPEN, closedSources, links } from "../../kit/locked.mjs"
import { small } from "./small.mjs"

const site = path.resolve(import.meta.dirname, ".."), root = path.resolve(site, "..")
const lib = (file, data) => writeFileSync(path.join(site, "src/lib", file), JSON.stringify(data))
const VIDEO = ["sample.mp4", "sample-vertical.mp4", "card.mp4", "poster.jpg", "poster-vertical.jpg", "start-vertical.jpg"], PICTURES = ["picture-1.jpg", "picture-2.jpg", "picture-3.jpg"]
const copyMedia = (folder, id, files = VIDEO) => {
  const from = path.join(root, folder, id), to = path.join(site, "public/media", id)
  mkdirSync(to, { recursive: true })
  for (const f of files) {
    if (!existsSync(path.join(from, f))) throw new Error(`${id}/${f} is missing. Run: node kit/render.mjs ${files === VIDEO ? "film" : "pictures"} ${id}`)
    copyFileSync(path.join(from, f), path.join(to, f))
  }
}

// A web host such as Vercel gets the locked files only. It opens them for the build, and the pages close them again (src/lib/seal.ts).
if (process.env.VERCEL && closedSources().length) {
  const made = spawnSync(process.execPath, [path.join(root, "kit/unlock.mjs"), links[0]], { stdio: "inherit" })
  if (made.status) process.exit(1)
}
const closed = closedSources()
if (closed.length) {
  console.error(`${closed.length} prompts are still locked. Open them once with the link of our Instagram or X profile:\n\n  npm --prefix .. run unlock -- "<the link>"\n`)
  process.exit(1)
}

const styles = readdirSync(path.join(root, "styles")).filter((d) => /^\d\d-/.test(d)).sort().map((id) => {
  copyMedia("styles", id)
  const [, head, body] = readFileSync(path.join(root, "kit/prompt/styles", `${id}.md`), "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const info = Object.fromEntries(head.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]))
  const part = (name) => body.split(/^## /m).find((s) => s.startsWith(`${name}\n`)) ?? ""
  return {
    id,
    seconds: "12",
    added: "2026-12-31T00:00:00+07:00",
    ...info,
    categories: info.category.split(", "),
    ideas: [...part("More ads").matchAll(/^- \*\*(.+?)\*\* \((.+?)\): (.+)$/gm)].map(([, title, category, text]) => ({ title, category, text })),
    story: part("Story").split("\n").filter((l) => /^\| \d/.test(l)).map((l) => {
      const [time, see] = l.split("|").slice(1).map((c) => c.trim())
      return { time, see }
    }),
    prompt: readFileSync(path.join(root, "styles", id, OPEN.has(id) ? "PROMPT.md" : "FULL-PROMPT.md"), "utf8").match(/^````markdown\n([\s\S]*?)\n````$/m)[1],
  }
})
for (const s of styles) if (s.ideas.length < 3 || s.story.length < 3) throw new Error(`${s.id}: the ideas or the story could not be read`)

const { stories, problems } = loadStories()
if (problems.length) throw new Error(problems.join("\n"))
for (const s of stories) copyMedia("stories", s.id, s.video ? VIDEO : PICTURES)

// The full texts are only read while the pages are built. The browser gets the short list.
lib("styles.json", styles)
lib("stories.json", stories)
lib("clips.json", {
  open: [...OPEN],
  groups: GROUPS,
  categories: JSON.parse(readFileSync(path.join(root, "kit/prompt/categories.json"), "utf8")),
  clips: [
    ...stories.map(({ id, title, idea, fields, group, kind, added, video, famous, categories = [] }) => ({ id, video, from: famous.what, page: `/stories/${id}/`, title, text: fill(idea, fields), group, look: kind, added, categories })),
    ...styles.map(({ id, name, line, added, categories }) => ({ id, video: true, from: "", page: `/styles/${id}/`, title: name, text: line, group: "Product ads", look: id, added, categories })),
  ],
})
copyFileSync(path.join(root, "kit/fill.mjs"), path.join(site, "src/lib/fill.mjs"))

// Videos and pictures of clips that are gone.
const media = path.join(site, "public/media"), known = new Set([...styles, ...stories].map((s) => s.id))
for (const d of readdirSync(media)) if (!known.has(d) && (existsSync(path.join(media, d, "card.mp4")) || existsSync(path.join(media, d, "picture-1.jpg")))) rmSync(path.join(media, d), { recursive: true })

const logo = readFileSync(path.join(root, "brand/logo/killitz-media-on-light.svg"), "utf8")
const [mark, ...words] = [...logo.matchAll(/ d="([^"]+)"/g)].map((m) => m[1])
const [move, ...places] = [...logo.matchAll(/transform="([^"]+)"/g)].map((m) => m[1])
writeFileSync(path.join(site, "src/components/logo.json"), JSON.stringify({ viewBox: logo.match(/viewBox="([^"]+)"/)[1], mark, move, words: words.map((d, i) => ({ d, place: places[i] })) }))
copyFileSync(path.join(root, "brand/logo/icon-violet.svg"), path.join(site, "src/app/icon.svg"))
mkdirSync(path.join(site, "src/app/fonts"), { recursive: true })
for (const f of ["Geist.woff2", "GeistMono.woff2"]) copyFileSync(path.join(root, "kit/fonts", f), path.join(site, "src/app/fonts", f))
await small()
console.log(`${styles.length} styles and ${stories.length} stories are ready for the site.`)
