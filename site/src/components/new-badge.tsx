"use client"

import { useEffect, useState } from "react"

import { Badge } from "@/components/reui/badge"

const DAY = 24 * 60 * 60 * 1000

/** The time in the browser. It is empty while the page is built, because "new" depends on when you look. */
export function useNow() {
  const [now, setNow] = useState<number>()
  useEffect(() => {
    setNow(Date.now())
    const tick = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(tick)
  }, [])
  return now
}

/** A clip is new for one day. */
export const isNew = (added: string, now?: number) => now !== undefined && now - Date.parse(added) < DAY

export function NewBadge({ added, className }: { added: string; className?: string }) {
  return isNew(added, useNow()) ? <Badge size="lg" className={className}>New</Badge> : null
}
