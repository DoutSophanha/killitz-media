// Makes a new lock for the prompts: src/lib/lock.json. Everybody who opened the site before must paste the link again.
// The links are in src/lib/social.ts. More texts that open it come from the environment and are never written down: MORE="one,two" node scripts/lock.mjs
import { readFileSync, writeFileSync } from "node:fs"
import { makeLock } from "../src/lib/lock.mjs"

const file = (name) => new URL(`../src/lib/${name}`, import.meta.url)
const links = [...readFileSync(file("social.ts"), "utf8").matchAll(/https:\/\/(?:www\.instagram|x)\.com\/[^"]+/g)].map((m) => m[0])
if (links.length !== 2) throw new Error("social.ts must have one Instagram link and one X link")
writeFileSync(file("lock.json"), JSON.stringify(await makeLock([...links, ...(process.env.MORE ?? "").split(",").filter(Boolean)]), null, 2) + "\n")
console.log("New lock saved.")
