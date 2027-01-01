"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, ChevronUp, Volume2, VolumeX } from "lucide-react"

import { useVideoError, VideoError } from "@/components/site-video"
import { Button } from "@/components/ui/button"
import { media, type Style } from "@/lib/styles"

function FeedItem({ style, near, active, muted, item }: { style: Style; near: boolean; active: boolean; muted: boolean; item: (el: HTMLElement | null) => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  const { failed, onError, retry } = useVideoError(ref)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (!active) {
      video.pause()
      video.currentTime = 0
    } else if (!matchMedia("(prefers-reduced-motion: reduce)").matches) video.play().catch(() => {})
  }, [active, near])
  const toggle = () => {
    const video = ref.current
    if (video?.paused) video.play().catch(() => {})
    else video?.pause()
  }
  return (
    <article ref={item} aria-label={`${style.name}, ${style.sample}`} className="flex h-full snap-start snap-always flex-col items-center justify-center gap-3 px-4 py-4">
      <div className="bg-muted relative aspect-9/16 min-h-0 max-w-full flex-1 overflow-hidden rounded-xl">
        <video ref={ref} src={near ? media(style.id, "sample-vertical.mp4") : undefined} muted={muted} loop playsInline preload="auto" onError={near ? onError : undefined} aria-hidden className="size-full object-cover" />
        <button type="button" aria-label={`Play or pause ${style.sample}`} onClick={toggle} className="focus-visible:ring-ring absolute inset-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-inset" />
        {failed && <VideoError onRetry={retry} />}
      </div>
      <div className="flex w-full max-w-sm items-center justify-between gap-4">
        <div className="flex min-w-0 flex-col">
          <h2 className="truncate text-sm font-medium">{style.name}</h2>
          <p className="text-muted-foreground truncate text-xs">{style.sample}, {style.about}</p>
        </div>
        <Button nativeButton={false} render={<Link href={`/styles/${style.id}/`} />}>Make this</Button>
      </div>
    </article>
  )
}

/** Every vertical ad, one per screen. Swipe, scroll, or use the arrow keys. */
export function Feed({ items }: { items: Style[] }) {
  const box = useRef<HTMLDivElement>(null), parts = useRef<(HTMLElement | null)[]>([])
  const [at, setAt] = useState(0), [muted, setMuted] = useState(true)
  useEffect(() => {
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setAt(parts.current.indexOf(e.target as HTMLElement))
    }, { root: box.current, threshold: 0.6 })
    parts.current.forEach((el) => el && watch.observe(el))
    return () => watch.disconnect()
  }, [])
  const go = (to: number) => parts.current[to]?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  return (
    <div className="relative h-[calc(100dvh-3.5rem-1px)]">
      <div
        ref={box}
        tabIndex={0}
        role="feed"
        aria-label="For You"
        className="h-full snap-y snap-mandatory [scrollbar-width:none] overflow-y-auto outline-none"
        onKeyDown={(e) => {
          const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
          if (!step) return
          e.preventDefault()
          go(at + step)
        }}
      >
        {items.map((style, i) => <FeedItem key={style.id} style={style} near={Math.abs(i - at) < 2} active={i === at} muted={muted} item={(el) => { parts.current[i] = el }} />)}
      </div>
      <div className="absolute top-8 right-8 flex flex-col gap-2 sm:top-1/2 sm:-translate-y-1/2">
        <Button type="button" size="icon-lg" variant="secondary" aria-label={muted ? "Turn the sound on" : "Turn the sound off"} onClick={() => setMuted(!muted)}>
          {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
        </Button>
        <Button type="button" size="icon-lg" variant="secondary" className="max-sm:hidden" aria-label="Previous video" aria-disabled={at === 0} onClick={() => go(at - 1)}>
          <ChevronUp aria-hidden />
        </Button>
        <Button type="button" size="icon-lg" variant="secondary" className="max-sm:hidden" aria-label="Next video" aria-disabled={at === items.length - 1} onClick={() => go(at + 1)}>
          <ChevronDown aria-hidden />
        </Button>
      </div>
    </div>
  )
}
