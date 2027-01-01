"use client"

import { useEffect, useLayoutEffect, useRef, useState, type ComponentProps } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, ChevronUp, Heart, Play, Share2, Volume2, VolumeX } from "lucide-react"

import { LogoMark } from "@/components/logo"
import { NoLikes } from "@/components/no-likes"
import { useVideoError, VideoError } from "@/components/site-video"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { likedStyles, useLikes } from "@/lib/likes"
import { media, type Style } from "@/lib/styles"
import { cn } from "@/lib/utils"

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches

/** An icon with a word under it, on top of the video on a phone and next to it on a larger screen. */
function RailButton({ text, children, ...props }: ComponentProps<"button"> & { text: string }) {
  return (
    <button type="button" className="focus-visible:ring-ring flex w-14 flex-col items-center gap-1 rounded-lg py-1 text-xs font-medium outline-none focus-visible:ring-2 [&_svg]:size-7" {...props}>
      <span className="sm:bg-secondary flex items-center justify-center rounded-full sm:size-11 sm:[&_svg]:size-5">{children}</span>
      <span className="sm:short:sr-only">{text}</span>
    </button>
  )
}

type Shared = { muted: boolean; onSound: () => void; onBlocked: () => void; liked: string[]; like: (id: string, on: boolean) => void }

function FeedItem({ style, place, count, near, active, item, muted, onSound, onBlocked, liked, like }: Shared & { style: Style; place: number; count: number; near: boolean; active: boolean; item: (el: HTMLElement | null) => void }) {
  const ref = useRef<HTMLVideoElement>(null), bar = useRef<HTMLDivElement>(null), tap = useRef<ReturnType<typeof setTimeout>>(undefined)
  const [paused, setPaused] = useState(false), [burst, setBurst] = useState(0), [note, setNote] = useState("")
  const { failed, onError, retry } = useVideoError(ref)
  const isLiked = liked.includes(style.id)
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
  useEffect(() => () => clearTimeout(tap.current), [])
  useEffect(() => {
    if (!note) return
    const wait = setTimeout(() => setNote(""), 2000)
    return () => clearTimeout(wait)
  }, [note])
  const toggle = () => (ref.current?.paused ? play() : ref.current?.pause())
  /** One tap plays or pauses. Two fast taps like the video. */
  const press = (e: React.MouseEvent) => {
    if (e.detail === 0) return toggle()
    if (tap.current) {
      clearTimeout(tap.current)
      tap.current = undefined
      setBurst((n) => n + 1)
      if (!isLiked) like(style.id, true)
      return
    }
    tap.current = setTimeout(() => {
      tap.current = undefined
      toggle()
    }, 260)
  }
  const share = async () => {
    const url = new URL(`/styles/${style.id}/`, location.href).href
    try {
      if (navigator.share) return await navigator.share({ title: `${style.name} ad by Killitz Media`, url })
      await navigator.clipboard.writeText(url)
      setNote("Copied")
    } catch (error) {
      if ((error as Error).name !== "AbortError") setNote("Try again")
    }
  }
  return (
    <article ref={item} aria-label={`${style.name}, ${style.sample}`} aria-posinset={place} aria-setsize={count} className="relative flex h-full snap-start snap-always justify-center sm:items-end sm:gap-3 sm:px-4 sm:pb-4">
      <div className="relative h-full w-full overflow-hidden bg-black text-white sm:aspect-9/16 sm:w-auto sm:rounded-xl">
        <video ref={ref} src={near ? media(style.id, "sample-vertical.mp4") : undefined} poster={media(style.id, "start-vertical.jpg")} muted={muted} loop playsInline preload="auto" onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onError={near ? onError : undefined} aria-hidden className="aspect-9/16 max-h-full w-full object-cover sm:size-full" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/50 to-transparent sm:hidden" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/80 via-black/30 to-transparent long:from-black long:from-25% long:via-black/35 long:via-60%" />
        <button type="button" aria-label={`Play or pause ${style.sample}`} onClick={press} className="focus-visible:ring-ring absolute inset-0 touch-manipulation outline-none select-none focus-visible:ring-2 focus-visible:ring-inset sm:rounded-xl" />
        {active && paused && !failed && <Play aria-hidden className="pointer-events-none absolute inset-0 m-auto size-16 fill-current opacity-70" />}
        {burst > 0 && <Heart key={burst} aria-hidden onAnimationEnd={() => setBurst(0)} className="animate-like pointer-events-none absolute inset-0 m-auto size-28 fill-rose-500 text-rose-500" />}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-4 pr-20 sm:pr-4 sm:short:px-3">
          <div className="flex flex-col gap-1 text-shadow-[0_1px_3px_rgb(0_0_0/0.7)]">
            <h2 className="text-base font-semibold">
              <Link href={`/styles/${style.id}/`} className="focus-visible:ring-ring pointer-events-auto rounded-sm outline-none focus-visible:ring-2">{style.name}</Link>
            </h2>
            <p className="line-clamp-2 text-sm text-white/85 short:hidden">{style.line}</p>
          </div>
          <Button size="lg" className="pointer-events-auto" nativeButton={false} render={<Link href={`/styles/${style.id}/#prompt`} aria-label={`Get the prompt for ${style.name}`} />}>
            Get the prompt <ArrowRight aria-hidden />
          </Button>
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-white/25">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-white" />
        </div>
        {failed && <VideoError onRetry={retry} />}
      </div>
      <div className="flex flex-col items-center gap-3 sm:short:gap-1 max-sm:absolute max-sm:right-1 max-sm:bottom-4 max-sm:text-white max-sm:drop-shadow-[0_1px_2px_rgb(0_0_0/0.6)]">
        <Link href="/profile/" aria-label="Killitz Media, profile" className="focus-visible:ring-ring bg-primary mb-1 flex size-12 items-center justify-center rounded-full border-2 border-white outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:border-transparent sm:short:hidden">
          <LogoMark className="size-7 text-white" />
        </Link>
        <RailButton text={isLiked ? "Liked" : "Like"} aria-pressed={isLiked} aria-label={`Like ${style.name}`} onClick={() => like(style.id, !isLiked)}>
          <Heart aria-hidden className={cn("max-sm:fill-current", isLiked && "fill-rose-500 text-rose-500")} />
        </RailButton>
        <RailButton text="Sound" aria-label={muted ? "Turn the sound on" : "Turn the sound off"} onClick={onSound}>
          {muted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
        </RailButton>
        <RailButton text={note || "Share"} aria-label={`Share ${style.name}`} onClick={share}>
          <Share2 aria-hidden />
        </RailButton>
        <span role="status" className="sr-only">{note === "Copied" ? "The link is copied." : note && "The link could not be shared."}</span>
      </div>
    </article>
  )
}

/** One video per screen. Swipe, scroll, or use the arrow keys. */
function Reel({ items, label, start, ...shared }: Omit<Shared, "onSound"> & { items: Style[]; label: string; start: string; setMuted: (muted: boolean) => void }) {
  const { setMuted, ...rest } = shared
  const box = useRef<HTMLDivElement>(null), parts = useRef<(HTMLElement | null)[]>([])
  const [at, setAt] = useState(0)
  useEffect(() => {
    const watch = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.intersectionRatio >= 0.6) {
          const index = parts.current.indexOf(e.target as HTMLElement), now = new URLSearchParams()
          setAt(index)
          // Keep the address on this video, so "back" returns to it.
          if (label === "Liked") now.set("list", "liked")
          if (index > 0) now.set("v", items[index].id)
          history.replaceState(null, "", now.size ? `?${now}` : location.pathname)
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
        aria-label={label}
        className="relative h-full snap-y snap-mandatory [scrollbar-width:none] overflow-y-auto overscroll-contain outline-none [&::-webkit-scrollbar]:hidden"
        onKeyDown={(e) => {
          const step = { ArrowDown: 1, ArrowUp: -1 }[e.key]
          if (!step) return
          e.preventDefault()
          go(at + step)
        }}
      >
        {items.map((style, i) => <FeedItem key={style.id} style={style} place={i + 1} count={items.length} near={Math.abs(i - at) < 2} active={i === at} onSound={sound} item={(el) => { parts.current[i] = el }} {...rest} />)}
      </div>
      <div className="absolute top-1/2 right-6 flex -translate-y-1/2 flex-col gap-2 max-sm:hidden">
        <Button type="button" size="icon-lg" variant="secondary" aria-label="Previous video" aria-disabled={at === 0} onClick={() => go(at - 1)}>
          <ChevronUp aria-hidden />
        </Button>
        <Button type="button" size="icon-lg" variant="secondary" aria-label="Next video" aria-disabled={at === items.length - 1} onClick={() => go(at + 1)}>
          <ChevronDown aria-hidden />
        </Button>
      </div>
    </>
  )
}

const TAB = "max-sm:text-base max-sm:text-white/70! max-sm:after:bg-white max-sm:data-active:text-white! px-3"

/** Every vertical ad, full screen on a phone. `?v=` opens one video, and `?list=liked` plays only the liked ones. */
export function Feed({ items }: { items: Style[] }) {
  const { liked, like } = useLikes()
  const [tab, setTab] = useState("all"), [muted, setMuted] = useState(true), [start, setStart] = useState("")
  // The list is made when the tab opens, so a video does not disappear while you watch it.
  const [kept, setKept] = useState<Style[]>([])
  const open = (next: string) => {
    if (next === "liked") setKept(likedStyles())
    setStart("")
    setTab(next)
  }
  useLayoutEffect(() => {
    const asked = new URLSearchParams(location.search)
    if (asked.get("list") === "liked") open("liked")
    setStart(asked.get("v") ?? "")
  }, [])
  const shared = { muted, setMuted, onBlocked: () => setMuted(true), liked, like, start }
  return (
    <Tabs value={tab} onValueChange={(value) => open(String(value))} className="relative h-[calc(100dvh-var(--mobile-nav))] gap-0 max-sm:bg-black sm:h-[calc(100dvh-3.5rem-1px)] sm:short:h-dvh">
      <div className="pointer-events-none z-10 flex justify-center max-sm:absolute max-sm:inset-x-0 max-sm:top-0 max-sm:pt-[calc(env(safe-area-inset-top)+0.5rem)] sm:py-3 sm:short:py-2">
        <Link href="/" aria-label="Killitz Media, home" className="focus-visible:ring-ring pointer-events-auto absolute left-3 hidden size-9 items-center justify-center rounded-lg outline-none focus-visible:ring-2 sm:short:flex">
          <LogoMark className="size-7" />
        </Link>
        <TabsList variant="line" aria-label="Videos" className="pointer-events-auto max-sm:h-10! max-sm:drop-shadow-[0_1px_2px_rgb(0_0_0/0.6)]">
          <TabsTrigger value="all" className={TAB}>For You</TabsTrigger>
          <TabsTrigger value="liked" className={TAB}>Liked</TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="all" className="relative min-h-0">
        <Reel items={items} label="For You" {...shared} />
      </TabsContent>
      <TabsContent value="liked" className="relative min-h-0">
        {kept.length > 0 ? <Reel items={kept} label="Liked" {...shared} /> : (
          <NoLikes className="h-full max-sm:text-white">
            <Button type="button" onClick={() => open("all")}>Watch For You</Button>
          </NoLikes>
        )}
      </TabsContent>
    </Tabs>
  )
}
