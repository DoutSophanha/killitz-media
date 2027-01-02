"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { media, type Clip } from "@/lib/clips"
import { cn } from "@/lib/utils"

/** One big clip at a time. When it ends, the next one fades in. */
export function Showcase({ clips }: { clips: Clip[] }) {
  const [at, setAt] = useState(0), box = useRef<HTMLDivElement>(null), bar = useRef<HTMLSpanElement>(null), videos = useRef<(HTMLVideoElement | null)[]>([])
  useEffect(() => {
    const video = videos.current[at]
    if (!video || !box.current) return
    videos.current.forEach((v) => v !== video && v?.pause())
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    video.currentTime = 0
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { threshold: 0.2 })
    watch.observe(box.current)
    let frame = requestAnimationFrame(function draw() {
      if (bar.current) bar.current.style.transform = `scaleX(${video.duration ? video.currentTime / video.duration : 0})`
      frame = requestAnimationFrame(draw)
    })
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [at])
  const clip = clips[at], next = (at + 1) % clips.length
  return (
    <div className="flex w-full flex-col gap-3">
      <div ref={box} className="bg-muted relative aspect-video w-full overflow-hidden rounded-xl text-white">
        {clips.map((c, i) => (
          <video key={c.id} ref={(el) => { videos.current[i] = el }} src={i === at || i === next ? media(c.id, "sample.mp4") : undefined} poster={i === at || i === next ? media(c.id, "poster.jpg") : undefined} muted playsInline preload="auto" onEnded={() => setAt(next)} aria-hidden={i !== at} aria-label={`${c.title}, sample video`} className={cn("absolute inset-0 size-full object-cover transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", i !== at && "opacity-0")} />
        ))}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-black/60 to-transparent max-sm:hidden" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 max-sm:hidden">
          <p className="text-lg font-semibold tracking-tight">{clip.title}</p>
          <Button nativeButton={false} render={<Link href={`${clip.page}#prompt`} aria-label={`Get the prompt for ${clip.title}`} />}>Get the prompt <ArrowRight aria-hidden /></Button>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 sm:hidden">
        <p className="font-semibold tracking-tight">{clip.title}</p>
        <Button nativeButton={false} variant="outline" render={<Link href={`${clip.page}#prompt`} aria-label={`Get the prompt for ${clip.title}`} />}>Get the prompt <ArrowRight aria-hidden /></Button>
      </div>
      <div role="group" aria-label="Choose a clip" className="grid grid-cols-6 gap-2 sm:gap-3">
        {clips.map((c, i) => (
          <button key={c.id} type="button" aria-label={c.title} aria-pressed={i === at} onClick={() => setAt(i)} className={cn("focus-visible:ring-ring relative aspect-video overflow-hidden rounded-md outline-none focus-visible:ring-2 focus-visible:ring-offset-2", i !== at && "opacity-60 transition-opacity hover:opacity-100")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media(c.id, "card.jpg")} alt="" loading="lazy" className="size-full object-cover" />
            {i === at && <span ref={bar} aria-hidden className="bg-primary absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0" />}
          </button>
        ))}
      </div>
    </div>
  )
}
