"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

import { Showcase } from "@/components/showcase"
import { Button } from "@/components/ui/button"
import { media, type Clip } from "@/lib/clips"
import { cn } from "@/lib/utils"

const PHONE = "(max-width: 639px)"
const usePhone = () => useSyncExternalStore((told) => {
  const query = matchMedia(PHONE)
  query.addEventListener("change", told)
  return () => query.removeEventListener("change", told)
}, () => matchMedia(PHONE).matches, () => undefined)

/** A 3D row of clips that you can drag, click and play. Without 3D it is the flat player. */
export function ClipRow({ clips }: { clips: Clip[] }) {
  const host = useRef<HTMLDivElement>(null), front = useRef<HTMLAnchorElement>(null), row = useRef<ReturnType<typeof import("./three/row").createRow>>(undefined)
  const [at, setAt] = useState(0), [state, setState] = useState<"waiting" | "ready" | "flat">("waiting")
  const phone = usePhone()
  useEffect(() => {
    if (phone === undefined) return
    let gone = false
    import("./three/row").then(({ createRow }) => {
      if (gone || !host.current || !front.current) return
      row.current = createRow(host.current, {
        items: clips.map(({ id }) => ({ id, picture: media(id, phone ? "poster-vertical.jpg" : "card.jpg"), video: media(id, phone ? "sample-vertical.mp4" : "sample.mp4") })),
        front: front.current,
        onFront: setAt,
        onReady: () => setState("ready"),
        onLost: () => setState("flat"),
      })
    }).catch(() => !gone && setState("flat"))
    return () => {
      gone = true
      row.current?.dispose()
      row.current = undefined
      setState("waiting")
      setAt(0)
    }
  }, [clips, phone])
  if (state === "flat") return <div className="w-full max-w-6xl px-4 sm:px-6"><Showcase clips={clips} /></div>
  const clip = clips[at], page = `${clip.page}#prompt`
  return (
    <div role="group" aria-label="Choose a clip" className="flex w-full flex-col items-center">
      <div ref={host} className="relative flex w-full cursor-grab touch-pan-y justify-center -mt-10 pt-10 pb-20 select-none sm:pb-28">
        <div className="relative z-10 aspect-9/16 w-[clamp(10rem,calc((100svh-29rem)*9/16),15rem)] sm:aspect-video sm:w-[clamp(24rem,calc((100svh-23rem)*16/9),min(56rem,70vw))]">
          <Link ref={front} href={page} draggable={false} aria-label={`Get the prompt for ${clip.title}`} className="focus-visible:ring-ring block size-full overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-offset-4">
            {/* The same picture stands here until the 3D card takes its place. */}
            <picture className={cn("transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", state === "ready" && "opacity-0")}>
              <source media={PHONE} srcSet={media(clips[0].id, "poster-vertical.jpg")} />
              <img src={media(clips[0].id, "card.jpg")} alt="" fetchPriority="high" draggable={false} className="size-full object-cover" />
            </picture>
          </Link>
        </div>
      </div>
      <div className="z-10 -mt-16 flex sm:-mt-24 items-center gap-1 px-4 sm:gap-2">
        <Button type="button" size="icon-lg" variant="ghost" aria-label="Previous clip" onClick={() => row.current?.go(-1)}><ChevronLeft aria-hidden /></Button>
        <div className="flex items-center justify-center gap-x-4 gap-y-1 max-sm:w-60 max-sm:flex-col">
          <p className="max-w-full truncate font-semibold tracking-tight sm:text-lg">{clip.title}</p>
          <Button nativeButton={false} size="lg" variant="outline" render={<Link href={page} />}>Get the prompt <ArrowRight aria-hidden /></Button>
        </div>
        <Button type="button" size="icon-lg" variant="ghost" aria-label="Next clip" onClick={() => row.current?.go(1)}><ChevronRight aria-hidden /></Button>
      </div>
    </div>
  )
}
