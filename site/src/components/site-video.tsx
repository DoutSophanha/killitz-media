"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { RotateCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

/** A picture that loads when the reader comes near. A gray, breathing box stands there until it is ready. */
export function CardPicture({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLImageElement>(null), [ready, setReady] = useState(false)
  // It may have loaded before the page was ready to hear about it.
  useEffect(() => {
    if (ref.current?.complete) setReady(true)
  }, [])
  return (
    <>
      {!ready && <Skeleton className="absolute inset-0 rounded-none motion-reduce:animate-none" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={ref} src={src} alt="" loading="lazy" decoding="async" onLoad={() => setReady(true)} onError={() => setReady(true)} className={cn("absolute inset-0 size-full object-cover", className)} />
    </>
  )
}

/** A silent video that plays only while it is on screen. People who ask for less motion see the picture. */
export function SiteVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    }, { threshold: 0.35 })
    watch.observe(video)
    return () => watch.disconnect()
  }, [src])
  return (
    <div className={cn("relative size-full", className)}>
      <CardPicture src={poster} />
      <video ref={ref} src={src} aria-label={label} muted loop playsInline preload="none" className="absolute inset-0 size-full object-cover" />
    </div>
  )
}

/** Shown on top of a video that could not be loaded. */
export function VideoError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="status" className="bg-background/90 absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 text-center text-sm">
      <p>This video did not load.</p>
      <Button type="button" variant="outline" onClick={onRetry}>
        <RotateCw aria-hidden /> Try again
      </Button>
    </div>
  )
}

export function useVideoError(ref: React.RefObject<HTMLVideoElement | null>) {
  const [failed, setFailed] = useState(false)
  // The video may have failed before the page was ready to hear about it.
  useEffect(() => {
    if (ref.current?.error) setFailed(true)
  }, [ref])
  const retry = useCallback(() => {
    setFailed(false)
    ref.current?.load()
    ref.current?.play().catch(() => {})
  }, [ref])
  return { failed, onError: () => setFailed(true), retry }
}
