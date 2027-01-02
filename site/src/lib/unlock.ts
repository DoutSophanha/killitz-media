import { useSyncExternalStore } from "react"

import lockData from "@/lib/lock.json"
import { findKey, mark, readings, unseal } from "@/lib/lock.mjs"
import { follow } from "@/lib/social"

/* Everybody can open 30 clips. The other prompts are encrypted, and the link to our Instagram or X profile is what opens them.
   Only the key is kept, and only in this browser. Nothing is sent. */

const KEY = "killitz-open", EVENT = "killitz-open"
let now: string | null = null

const good = (key: string | null) => (key && mark(key) === lockData.mark ? key : null)
const saved = () => {
  try {
    return now ?? good(localStorage.getItem(KEY))
  } catch {
    return now // the browser does not allow saving, so it stays open until the page is closed
  }
}
const keep = (key: string | null) => {
  now = key
  try {
    if (key) localStorage.setItem(KEY, key)
    else localStorage.removeItem(KEY)
  } catch {}
  dispatchEvent(new Event(EVENT))
}
export const isUnlocked = () => saved() !== null
/** Tries to open everything with what somebody typed. Says if it worked. It can't tell who really follows. */
export const tryUnlock = async (typed: string) => {
  const key = await findKey(typed, lockData)
  if (key) keep(key)
  return key !== null
}
/** Closes it again in this browser, to see the site like a new visitor: open the home page with ?lock */
export const lock = () => keep(null)
/** The text of a locked prompt. Fails without the right key. */
export const read = async <T,>(closed: string) => (await unseal(saved() ?? "", closed)) as T
export const onUnlock = (told: () => void) => {
  addEventListener(EVENT, told)
  addEventListener("storage", told) // opened in another tab
  return () => {
    removeEventListener(EVENT, told)
    removeEventListener("storage", told)
  }
}
export const useUnlocked = () => useSyncExternalStore(onUnlock, isUnlocked, () => false)

const OURS = follow.flatMap(({ url }) => readings(url))
/** Is this the link to one of our profiles? Then it can open right away, without a click. */
export const isOurs = (typed: string) => readings(typed).some((text) => OURS.includes(text))
