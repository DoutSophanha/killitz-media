// The lock on GitHub. kit/open.json names the prompts that everybody can read. All the others are here only in encrypted form,
// in files that end with .locked. npm run unlock -- "<link>" opens them on your own computer. Git ignores the opened files.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { findKey, seal, unseal } from "../site/src/lib/lock.mjs";

const root = path.resolve(import.meta.dirname, ".."), lib = (f) => path.join(root, "site/src/lib", f), at = (...p) => path.join(root, ...p);
export const OPEN = new Set(JSON.parse(readFileSync(at("kit/open.json"), "utf8")));
export const lock = JSON.parse(readFileSync(lib("lock.json"), "utf8"));
/** The profile links, the same as on the website. */
export const links = [...readFileSync(lib("social.ts"), "utf8").matchAll(/https:\/\/(?:www\.instagram|x)\.com\/[^"]+/g)].map((m) => m[0]);

const folders = (dir) => readdirSync(at(dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();
/** Every prompt that is not open: the text we write, and its locked form. */
const sources = () => [
  ...folders("stories").map((id) => ({ id, file: at("stories", id, "story.json"), closed: at("stories", id, "story.locked") })),
  ...folders("styles").map((id) => ({ id, file: at("kit/prompt/styles", `${id}.md`), closed: at("kit/prompt/styles", `${id}.locked`) })),
].filter((s) => !OPEN.has(s.id));
export const closedSources = () => sources().filter((s) => !existsSync(s.file) && existsSync(s.closed));

/** Saves the locked form of every text that is new or changed. With `check` it only tells which ones are old. */
export const closeAll = async (check) => {
  const key = await findKey(links[0], lock), old = [];
  if (!key) throw new Error("site/src/lib/lock.json does not open with the link in social.ts");
  for (const { file, closed } of sources()) {
    if (!existsSync(file)) continue;
    const text = readFileSync(file, "utf8"), before = existsSync(closed) ? await unseal(key, readFileSync(closed, "utf8").trim()).catch(() => null) : null;
    if (before === text) continue;
    if (check) old.push(path.relative(root, closed));
    else writeFileSync(closed, `${await seal(key, text)}\n`);
  }
  return old;
};
/** Opens every locked text. A file that is already there stays as it is. Gives null when the text is not one that opens the lock. */
export const openAll = async (typed) => {
  const key = await findKey(typed, lock), closed = closedSources();
  if (!key) return null;
  for (const s of closed) writeFileSync(s.file, await unseal(key, readFileSync(s.closed, "utf8").trim()));
  return closed.length;
};
