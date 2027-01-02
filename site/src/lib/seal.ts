import lock from "./lock.json"
import { findKey, seal } from "./lock.mjs"
import { follow } from "./social"

/* Only used while the pages are built: the text of a locked prompt never reaches the page, only its closed form. */
let key: Promise<string | null> | undefined
export const sealed = async (data: unknown) => {
  const found = await (key ??= findKey(follow[0].url, lock))
  if (!found) throw new Error("lock.json does not open with the Instagram link in social.ts. Run: node scripts/lock.mjs")
  return seal(found, data)
}
