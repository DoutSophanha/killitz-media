"use client"

import type { PointerEvent, ReactNode } from "react"

const flat = (card: HTMLElement | null) => card?.style.removeProperty("transform")
let last: HTMLElement | null = null

/** The grid of clip cards. The card under the mouse leans a little towards it. Nothing leans for a finger, or when the reader wants less motion. */
export function TiltGrid({ children }: { children: ReactNode }) {
  const lean = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const card = (e.target as Element).closest<HTMLElement>("[data-slot=card]")
    if (card !== last) flat(last)
    last = card
    if (!card) return
    // The grid cell does not lean, so the numbers stay calm.
    const { offsetWidth: w, offsetHeight: h } = card, box = card.parentElement!.getBoundingClientRect()
    const x = (e.clientX - box.left) / w - 0.5, y = (e.clientY - box.top) / h - 0.5
    card.style.transform = `perspective(60rem) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`
  }
  return (
    <div onPointerMove={lean} onPointerLeave={() => { flat(last); last = null }} className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {children}
    </div>
  )
}
