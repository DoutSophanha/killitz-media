// Copies the videos, prompts, logo and fonts from the main folder into the site, so there is only one place to change them.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import path from "node:path"

const site = path.resolve(import.meta.dirname, ".."), root = path.resolve(site, "..")
const styles = readdirSync(path.join(root, "styles")).filter((d) => /^\d\d-/.test(d)).sort().map((id) => {
  const from = path.join(root, "styles", id), to = path.join(site, "public/media", id)
  mkdirSync(to, { recursive: true })
  for (const f of ["sample.mp4", "sample-vertical.mp4", "card.mp4", "poster.jpg", "poster-vertical.jpg", "start-vertical.jpg"]) {
    if (!existsSync(path.join(from, f))) throw new Error(`${id}/${f} is missing. Run: npm run film -- ${id}`)
    copyFileSync(path.join(from, f), path.join(to, f))
  }
  const [, head, body] = readFileSync(path.join(root, "kit/prompt/styles", `${id}.md`), "utf8").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  const info = Object.fromEntries(head.split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]))
  const part = (name) => body.split(/^## /m).find((s) => s.startsWith(`${name}\n`)) ?? ""
  return {
    id,
    ...info,
    categories: info.category.split(", "),
    ideas: [...part("More ads").matchAll(/^- \*\*(.+?)\*\* \((.+?)\): (.+)$/gm)].map(([, title, category, text]) => ({ title, category, text })),
    story: part("Story").split("\n").filter((l) => /^\| \d/.test(l)).map((l) => {
      const [time, see] = l.split("|").slice(1).map((c) => c.trim())
      return { time, see }
    }),
    prompt: readFileSync(path.join(from, "PROMPT.md"), "utf8").match(/^````markdown\n([\s\S]*?)\n````$/m)[1],
  }
})
for (const s of styles) if (s.ideas.length < 3 || s.story.length < 3) throw new Error(`${s.id}: the ideas or the story could not be read`)
const categories = JSON.parse(readFileSync(path.join(root, "kit/prompt/categories.json"), "utf8"))
writeFileSync(path.join(site, "src/lib/styles.json"), JSON.stringify({ categories, styles }))

const logo = readFileSync(path.join(root, "brand/logo/killitz-media-on-light.svg"), "utf8")
const [mark, ...words] = [...logo.matchAll(/ d="([^"]+)"/g)].map((m) => m[1])
const [move, ...places] = [...logo.matchAll(/transform="([^"]+)"/g)].map((m) => m[1])
writeFileSync(path.join(site, "src/components/logo.json"), JSON.stringify({ viewBox: logo.match(/viewBox="([^"]+)"/)[1], mark, move, words: words.map((d, i) => ({ d, place: places[i] })) }))
copyFileSync(path.join(root, "brand/logo/icon-violet.svg"), path.join(site, "src/app/icon.svg"))
mkdirSync(path.join(site, "src/app/fonts"), { recursive: true })
for (const f of ["Geist.woff2", "GeistMono.woff2"]) copyFileSync(path.join(root, "kit/fonts", f), path.join(site, "src/app/fonts", f))
console.log(`${styles.length} styles are ready for the site.`)
