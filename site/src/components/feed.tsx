"use client"

import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, ChevronUp, Play, Share2, Volume2, VolumeX } from "lucide-react"

import { BrandIcon } from "@/components/brand-icon"
import { LogoMark } from "@/components/logo"
import { NewBadge } from "@/components/new-badge"
import { useVideoError, VideoError } from "@/components/site-video"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { UnlockCard } from "@/components/unlock-card"
import { isOpen, media, shuffle, type Clip } from "@/lib/clips"
import { AGAIN } from "@/lib/for-you"
import { follow } from "@/lib/social"
import { isUnlocked, onUnlock } from "@/lib/unlock"

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches

const RAIL = "focus-visible:ring-ring flex w-14 flex-col items-center gap-1 rounded-lg py-1 text-xs font-medium outline-none focus-visible:ring-2 [&_svg]:size-7"
const DOT = "sm:bg-secondary flex items-center justify-center rounded-full sm:size-11 sm:[&_svg]:size-5"

/** An icon with a word under it, on top of the video on a phone and next to it on a larger screen. */
function RailButton({ text, children, ...props }: ComponentProps<"button"> & { text: string }) {
  return (
    <button type="button" className={RAIL} {...props}>
      <span className={DOT}>{children}</span>
      <span className="sm:short:sr-only">{text}</span>
    </button>
  )
}

type Shared = { muted: boolean; onSound: () => void; onBlocked: () => void }

function FeedItem({ clip, place, count, near, soon, active, item, muted, onSound, onBlocked }: Shared & { clip: Clip; place: number; count: number; near: boolean; soon: boolean; active: boolean; item: (el: HTMLElement | null) => void }) {
  const ref = useRef<HTMLVideoElement>(null), bar = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false), [note, setNote] = useState("")
  const { failed, onError, retry } = useVideoError(ref)
  const play = () => {
    const video = ref.current
    video?.play().catch((error: Error) => {
      if (error.name !== "NotAllowedError") return
      if (video.muted) return setPaused(true)
      // Some phones only start a video without sound.
      video.muted = true
      onBlocked()
      video.play().catch(() => setPaused(true))
    })
  }
  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (!active) return video.pause()
    if (calm()) setPaused(true)
    else play()
    let frame = requestAnimationFrame(function draw() {
      if (bar.current) bar.current.style.transform = `scaleX(${video.duration ? video.currentTime / video.duration : 0})`
      frame = requestAnimationFrame(draw)
    })
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, near])
  useEffect(() => {
    if (!note) return
    const wait = setTimeout(() => setNote(""), 2000)
    return () => clearTimeout(wait)
  }, [note])
  const toggle = () => (ref.current?.paused ? play() : ref.current?.pause())
  const share = async () => {
    const url = new URL(clip.page, location.href).href
    try {
      if (navigator.share) return await navigator.share({ title: `${clip.title} by Killitz Media`, url })
      await navigator.clipboard.writeText(url)
      setNote("Copied")
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNote("Try again")
    }
  }
  return (
    <article ref={item} aria-label={clip.title} aria-posinset={place} aria-setsize={count} className="relative flex h-full snap-start snap-always justify-center sm:items-end sm:gap-3 sm:px-4 sm:pb-4">
      <div className="relative h-full w-full overflow-hidden bg-black text-white sm:aspect-9/16 sm:w-auto sm:rounded-xl">
        <video ref={ref} src={near ? media(clip.id, "sample-vertical.mp4") : undefined} poster={soon ? media(clip.id, "start-vertical.jpg") : undefined} muted={muted} loop playsInline preload="auto" onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onError={near ? onError : undefined} aria-hidden className="aspect-9/16 max-h-full w-full object-cover sm:size-full" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/50 to-transparent sm:hidden" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 via-black/30 to-transparent long:from-black long:from-25% long:via-black/35 long:via-60%" />
        <button type="button" aria-label={`Play or pause ${clip.title}`} onClick={toggle} className="focus-visible:ring-ring absolute inset-0 touch-manipulation outline-none select-none focus-visible:ring-2 focus-visible:ring-inset sm:rounded-xl" />
        {active && paused && !failed && <Play aria-hidden className="pointer-events-none absolute inset-0 m-auto size-16 fill-current opacity-70" />}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-4 pr-20 sm:pr-4 sm:short:px-3">
          <div className="flex flex-col gap-1 text-shadow-[0_1px_3px_rgb(0_0_0/0.7)]">
            <NewBadge added={clip.added} className="text-shadow-none" />
            <h2 className="text-base font-semibold">
              <Link href={clip.page} className="focus-visible:ring-ring pointer-events-auto rounded-sm outline-none focus-visible:ring-2">{clip.title}</Link>
            </h2>
            <p className="line-clamp-2 text-sm text-white/85 short:hidden">{clip.text}</p>
          </div>
          <Button size="lg" className="pointer-events-auto" nativeButton={false} render={<Link href={`${clip.page}#prompt`} aria-label={`Get the prompt for ${clip.title}`} />}>
            Get the prompt <ArrowRight aria-hidden />
          </Button>
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white/25">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-white" />
        </div>
        {failed && <VideoError onRetry={retry} />}
      </div>
      <div className="flex flex-col items-center gap-3 sm:short:gap-1 max-sm:absolute max-sm:right-1 max-sm:bottom-4 max-sm:text-white max-sm:drop-shadow-[0_1px_2px_rgb(0_0_0/0.6)]">
        <RailButton text="Sound" aria-label={muted ? "Turn the sound on" : "Turn the sound off"} onClick={onSound}>
          {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
        </RailButton>
        <RailButton text={note || "Share"} aria-label={`Share ${clip.title}`} onClick={share}>
          <Share2 aria-hidden />
        </RailButton>
        <a href={follow[0].url} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram" className={RAIL}>
          <span className={DOT}><BrandIcon name="Instagram" /></span>
          <span className="sm:short:sr-only">Follow</span>
        </a>
        <span role="status" className="sr-only">{note === "Copied" ? "The link is copied." : note && "The link could not be shared."}</span>
      </div>
    </article>
  )
}

/** One video per screen. Swipe, scroll, or use the arrow keys. */
function Reel({ items, start, locked, ...shared }: Omit<Shared, "onSound"> & { items: Clip[]; start: string; locked: boolean; setMuted: (muted: boolean) => void }) {
  const { setMuted, ...rest } = shared
  const box = useRef<HTMLDivElement>(null), parts = useRef<(HTMLElement | null)[]>([])
  const [at, setAt] = useState(0)
  useEffect(() => {
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.intersectionRatio >= 0.6) {
          const index = parts.current.indexOf(e.target as HTMLElement), now = new URLSearchParams()
          setAt(index)
          if (!items[index]) continue // the unlock card at the end
          // Keep the address on this video, so "back" returns to it.
          now.set("v", items[index].id)
          history.replaceState(null, "", `?${now}`)
        }
        // Go back to the start only when nobody can see it.
        const video = e.target.querySelector("video")
        if (!e.isIntersecting && video?.currentTime) video.currentTime = 0
      }
    }, { root: box.current, threshold: [0, 0.6] })
    parts.current.forEach((el) => el && watch.observe(el))
    return () => watch.disconnect()
  }, [])
  // Open at the video from the address, without scrolling past the others.
  useLayoutEffect(() => {
    const index = items.findIndex((s) => s.id === start), el = parts.current[index]
    if (index < 1 || !el || !box.current) return
    box.current.scrollTop = el.offsetTop
    setAt(index)
  }, [items, start])
  const go = (to: number) => parts.current[to]?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" })
  const sound = () => {
    // iPhones allow sound only on videos that were loaded by a tap, so this tap prepares the waiting ones too.
    if (rest.muted) box.current?.querySelectorAll("video").forEach((video, i) => i !== at && video.load())
    setMuted(!rest.muted)
  }
  return (
    <>
      <div
        ref={box}
        tabIndex={0}
        role="feed"
        aria-label="For You"
        className="relative h-full snap-y snap-mandatory [scrollbar-width:none] overflow-y-auto overscroll-contain outline-none [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => {
          const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
          if (!step) return
          e.preventDefault()
          go(at + step)
        }}
      >
        {items.map((clip, i) => <FeedItem key={clip.id} clip={clip} place={i + 1} count={items.length + Number(locked)} near={Math.abs(i - at) < 2} soon={Math.abs(i - at) < 4} active={i === at} onSound={sound} item={(el) => { parts.current[i] = el }} {...rest} />)}
        {locked && (
          <article ref={(el) => { parts.current[items.length] = el }} aria-label="Unlock all videos" aria-posinset={items.length + 1} aria-setsize={items.length + 1} className="flex h-full snap-start snap-always items-center justify-center overflow-y-auto p-4 sm:short:items-start">
            <UnlockCard title="Want more? Unlock every video" text="Copy my Instagram or X link and paste it here. It is free." />
          </article>
        )}
      </div>
      <div className="absolute top-1/2 right-6 flex -translate-y-1/2 flex-col gap-2 max-sm:hidden">
        <Button type="button" size="icon-lg" variant="secondary" aria-label="Previous video" aria-disabled={at === 0} onClick={() => go(at - 1)}>
          <ChevronUp aria-hidden />
        </Button>
        <Button type="button" size="icon-lg" variant="secondary" aria-label="Next video" aria-disabled={at === items.length - 1 + Number(locked)} onClick={() => go(at + 1)}>
          <ChevronDown aria-hidden />
        </Button>
      </div>
    </>
  )
}

const ORDER = "for-you"
let opened = false

/** The order of the last visit. It can be missing, or the browser does not allow it. */
const remembered = () => {
  try {
    return sessionStorage.getItem(ORDER)?.split(" ") ?? []
  } catch {
    return []
  }
}
const remember = (items: Clip[]) => {
  try {
    sessionStorage.setItem(ORDER, items.map((c) => c.id).join(" "))
  } catch {}
}

/** Every vertical video in a new random order, full screen on a phone. `?v=` opens one of them: "back" keeps the order, and a shared link starts with that video. */
export function Feed({ films }: { films: Clip[] }) {
  const [muted, setMuted] = useState(true), [reel, setReel] = useState<{ run: number; items: Clip[]; start: string; locked: boolean }>()
  useLayoutEffect(() => {
    let locked = !isUnlocked(), items = locked ? films.filter((c) => isOpen(c.id)) : films
    const mix = (first?: Clip) => {
      const order = shuffle(items.filter((c) => c !== first), remembered()[0])
      if (first) order.unshift(first)
      remember(order)
      if (!first) history.replaceState(null, "", location.pathname)
      setReel((old) => ({ run: (old?.run ?? 0) + 1, items: order, start: "", locked }))
    }
    const reloaded = !opened && (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload"
    opened = true
    const asked = items.find((c) => c.id === new URLSearchParams(location.search).get("v")), ids = remembered()
    if (reloaded || !asked) mix()
    else if (ids.length === items.length && items.every((c) => ids.includes(c.id))) setReel({ run: 0, items: ids.map((id) => items.find((c) => c.id === id)!), start: asked.id, locked })
    else mix(asked)
    const refresh = () => mix()
    const opens = onUnlock(() => {
      if (!locked || !isUnlocked()) return
      locked = false
      items = films
      mix()
    })
    addEventListener(AGAIN, refresh)
    return () => {
      opens()
      removeEventListener(AGAIN, refresh)
    }
  }, [films])
  return (
    <div className="relative h-[calc(100dvh-var(--mobile-nav))] max-sm:bg-black sm:h-[calc(100dvh-3.5rem-1px)] sm:pt-4 sm:short:h-dvh">
      {/* On a phone the header is hidden here, so the logo sits on the video. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a href="/" aria-label="Killitz Media, home" className="focus-visible:ring-ring absolute top-[calc(env(safe-area-inset-top)+0.75rem)] left-3 z-10 flex size-10 items-center justify-center rounded-lg outline-none focus-visible:ring-2 max-sm:text-white max-sm:drop-shadow-[0_1px_2px_rgb(0_0_0/0.6)] sm:hidden sm:short:flex">
        <LogoMark className="size-7" />
      </a>
      {reel ? (
        <Reel key={reel.run} items={reel.items} start={reel.start} locked={reel.locked} muted={muted} setMuted={setMuted} onBlocked={() => setMuted(true)} />
      ) : (
        <div aria-busy className="flex h-full justify-center max-sm:hidden sm:pb-4">
          <Skeleton className="aspect-9/16 h-full" />
        </div>
      )}
    </div>
  )
}
