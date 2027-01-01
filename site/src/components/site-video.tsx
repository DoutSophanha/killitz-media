"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { RotateCw } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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
  return <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="none" className={cn("size-full object-cover", className)} />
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
