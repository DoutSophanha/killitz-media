"use client"

import { useEffect, useState, useSyncExternalStore } from "react"

import { CardPicture } from "@/components/site-video"
import { media } from "@/lib/clips"
import { cn } from "@/lib/utils"

/** How long one big picture stays. The same time is in globals.css, in picture-drift and picture-time. */
const THREE = [1, 2, 3], SHOW = 2800
const CALM = "(prefers-reduced-motion: reduce)"
const useCalm = () => useSyncExternalStore((told) => { const query = matchMedia(CALM); query.addEventListener("change", told); return () => query.removeEventListener("change", told) }, () => matchMedia(CALM).matches, () => true)

const Count = ({ n }: { n: number }) => <span aria-hidden className="bg-background text-foreground flex size-7 items-center justify-center rounded-full text-sm font-semibold tabular-nums">{n}</span>

/** For a card: pictures 1, 2 and 3 of an idea, one after the other. People who ask for less motion see one picture. */
export function PictureLoop({ id, label, className }: { id: string; label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={cn("picture-loop relative size-full", className)}>
      {THREE.map((n) => (
        <div key={n} className="absolute inset-0">
          <CardPicture src={media(id, `picture-${n}.jpg`)} />
          <span className="absolute right-3 bottom-3"><Count n={n} /></span>
        </div>
      ))}
    </div>
  )
}

/** For the page of an idea: a big picture that plays 1, 2, 3. Choose a number and it stays there. Choose it again and it plays on. */
export function ClipPictures({ id, title }: { id: string; title: string }) {
  const [at, setAt] = useState(1), [plays, setPlays] = useState(true), calm = useCalm(), runs = plays && !calm
  useEffect(() => {
    if (!runs) return
    const next = setTimeout(() => setAt((at % 3) + 1), SHOW)
    return () => clearTimeout(next)
  }, [at, runs])
  const choose = (n: number) => {
    setPlays(n === at && !plays)
    setAt(n)
  }
  return (
    <div className="flex flex-col gap-3">
      <div className="bg-muted relative aspect-video overflow-hidden rounded-xl">
        {THREE.map((n) => (
          <div key={n} aria-hidden={n !== at} className={cn("absolute inset-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", n !== at && "opacity-0")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media(id, `picture-${n}.jpg`)} alt={`${title}, picture ${n} of 3`} className={cn("size-full object-cover", n === at && runs && "picture-drift")} />
          </div>
        ))}
        <span className="bg-background text-foreground absolute bottom-4 left-4 flex size-12 items-center justify-center rounded-full text-2xl font-semibold tabular-nums sm:size-14 sm:text-3xl" aria-hidden>{at}</span>
      </div>
      <div role="group" aria-label="Choose a picture" className="grid grid-cols-3 gap-3">
        {THREE.map((n) => (
          <button key={n} type="button" aria-label={`Picture ${n}`} aria-pressed={n === at} onClick={() => choose(n)} className={cn("focus-visible:ring-ring relative aspect-video overflow-hidden rounded-md outline-none focus-visible:ring-2 focus-visible:ring-offset-2", n === at ? "ring-primary ring-2 ring-offset-2 ring-offset-background" : "opacity-70 transition-opacity hover:opacity-100")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media(id, `picture-${n}.jpg`)} alt="" className="size-full object-cover" />
            <span className="absolute bottom-2 left-2"><Count n={n} /></span>
            {n === at && runs && <span aria-hidden className="picture-time bg-primary absolute inset-x-0 bottom-0 h-1 origin-left" />}
          </button>
        ))}
      </div>
      <p className="text-muted-foreground text-sm">This is how your video can look, in three pictures. The prompt makes the video.</p>
    </div>
  )
}
