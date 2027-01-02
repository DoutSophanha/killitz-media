"use client"

import { useEffect, useState } from "react"

import { ClipMore, type More } from "@/components/clip-more"
import { Skeleton } from "@/components/ui/skeleton"
import { UnlockCard } from "@/components/unlock-card"
import { clips } from "@/lib/clips"
import { lock, read, useUnlocked } from "@/lib/unlock"

/** A locked prompt. The page only has the closed text, and it opens with the key that comes from our profile link. */
export function ClipLock({ closed }: { closed: string }) {
  const unlocked = useUnlocked(), [more, setMore] = useState<More>()
  useEffect(() => {
    if (!unlocked) return setMore(undefined)
    let here = true
    read<More>(closed).then((text) => here && setMore(text), lock) // a wrong key closes everything again
    return () => {
      here = false
    }
  }, [unlocked, closed])
  if (unlocked && more) return <ClipMore more={more} />
  if (unlocked) return <section id="prompt" role="status" aria-label="Opening the prompt"><Skeleton className="h-96 w-full" /></section>
  return (
    <section id="prompt" aria-label="Unlock this prompt" className="flex justify-center">
      <UnlockCard title="Unlock this prompt" text={`Copy my Instagram or X link and paste it here. It opens all ${clips.length} prompts, for free.`} />
    </section>
  )
}
