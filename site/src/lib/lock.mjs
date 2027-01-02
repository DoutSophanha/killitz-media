// The lock on the prompts. Used by the browser to open them, and by the build to close them.
// Every locked prompt is encrypted (AES-GCM) with one random key. lock.json has that key only in closed form: once for each text that opens it.
const subtle = globalThis.crypto?.subtle, bytes = (text) => new TextEncoder().encode(text)
const toText = (data) => btoa(Array.from(new Uint8Array(data), (b) => String.fromCharCode(b)).join("")), toBytes = (text) => Uint8Array.from(atob(text), (c) => c.charCodeAt(0))

/** The ways to read what somebody typed: a profile link in any form, a @name, or just a text. */
export const readings = (typed) => {
  const text = typed.trim().toLowerCase(), link = text.match(/^(?:https?:\/\/)?(?:www\.|m\.|mobile\.)?(instagram|x|twitter)\.com\/@?([\w.]+)\/?(?:[?#].*)?$/), name = text.match(/^@([\w.]+)$/)
  return link ? [`${link[1] === "instagram" ? "instagram" : "x"}/${link[2]}`] : name ? [`instagram/${name[1]}`, `x/${name[1]}`] : text ? [text] : []
}
const aes = (raw) => subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt", "decrypt"])
const keyFrom = async (text, { salt, rounds }) => aes(await subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: toBytes(salt), iterations: rounds }, await subtle.importKey("raw", bytes(text), "PBKDF2", false, ["deriveBits"]), 256))
const close = async (key, data) => {
  const iv = crypto.getRandomValues(new Uint8Array(12)), closed = new Uint8Array(await subtle.encrypt({ name: "AES-GCM", iv }, key, data))
  return toText(Uint8Array.from([...iv, ...closed]))
}
const open = async (key, closed) => {
  const all = toBytes(closed)
  return new Uint8Array(await subtle.decrypt({ name: "AES-GCM", iv: all.slice(0, 12) }, key, all.slice(12)))
}

/** Browsers only allow this on https and on localhost. */
export const canOpen = Boolean(subtle)
/** The key, if this text opens the lock. */
export const findKey = async (typed, lock) => {
  for (const text of readings(typed)) {
    const own = await keyFrom(text, lock)
    for (const closed of lock.keys) {
      const key = await open(own, closed).catch(() => null)
      if (key) return toText(key)
    }
  }
  return null
}
export const seal = async (key, data) => close(await aes(toBytes(key)), bytes(JSON.stringify(data)))
export const unseal = async (key, closed) => JSON.parse(new TextDecoder().decode(await open(await aes(toBytes(key)), closed)))
/** A short number that says if a saved key looks right, without waiting. */
export const mark = (key) => {
  let a = 0xdeadbeef, b = 0x41c6ce57
  for (const c of bytes(key)) { a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677) }
  return ((a ^ (b >>> 16)) >>> 0).toString(36)
}
/** A new lock that opens with each of these texts. */
export const makeLock = async (texts) => {
  const key = toText(crypto.getRandomValues(new Uint8Array(32))), lock = { salt: toText(crypto.getRandomValues(new Uint8Array(16))), rounds: 600_000, mark: mark(key), keys: [] }
  for (const text of texts) lock.keys.push(await close(await keyFrom(readings(text)[0], lock), toBytes(key)))
  return lock
}
