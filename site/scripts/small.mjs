// Makes a small copy of every poster for the cards and the 3D row, so the home page opens fast on a phone.
import { existsSync, readdirSync, statSync } from "node:fs"
import path from "node:path"
import sharp from "sharp"

const media = path.resolve(import.meta.dirname, "../public/media")
const time = (file) => (existsSync(file) ? statSync(file).mtimeMs : 0)
export const small = async () => {
  let made = 0
  for (const id of readdirSync(media)) {
    const from = path.join(media, id, "poster.jpg"), to = path.join(media, id, "card.jpg")
    if (!existsSync(from) || time(to) >= time(from)) continue
    await sharp(from).resize(960, 540).jpeg({ quality: 76, mozjpeg: true }).toFile(to)
    made++
  }
  return made
}
if (import.meta.filename === process.argv[1]) console.log(`${await small()} small pictures made.`)
