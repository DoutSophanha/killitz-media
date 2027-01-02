import type { Brand } from "@/components/brand-icon"

type Place = { name: Brand; handle: string; url: string }
/** Where to follow. Used in the top bar, the follow part, the footer and after copying a prompt. */
export const follow: Place[] = [
  { name: "Instagram", handle: "@dspanha._", url: "https://www.instagram.com/dspanha._" },
  { name: "X", handle: "@kdouymaeahthai", url: "https://x.com/kdouymaeahthai" },
]
export const github: Place = { name: "GitHub", handle: "DoutSophanha", url: "https://github.com/DoutSophanha" }
export const repo = { name: "killitz-media", url: "https://github.com/DoutSophanha/killitz-media" }
