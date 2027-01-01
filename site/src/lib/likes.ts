"use client"

import { useLayoutEffect, useState } from "react"

import { feed, type Style } from "@/lib/styles"

const KEY = "killitz-liked"

const saved = (): string[] => {
  try {
    const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]")
    return Array.isArray(list) ? list.filter((id) => typeof id === "string") : []
  } catch {
    return [] // the browser blocks storage: start with no likes
  }
}

/** The styles you like, newest first. */
export const likedStyles = (ids = saved()): Style[] => ids.flatMap((id) => feed.find((s) => s.id === id) ?? [])

/** Likes stay in this browser and are not sent anywhere. `ready` is false until they are read. */
export function useLikes() {
  const [liked, setLiked] = useState<string[]>([]), [ready, setReady] = useState(false)
  useLayoutEffect(() => {
    setLiked(saved())
    setReady(true)
  }, [])
  const like = (id: string, on: boolean) => {
    const next = [...(on ? [id] : []), ...saved().filter((l) => l !== id)]
    setLiked(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {}
  }
  return { liked, like, ready }
}
