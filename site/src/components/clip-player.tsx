"use client"

import { useRef, useState } from "react"

import { useVideoError, VideoError } from "@/components/site-video"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { media } from "@/lib/clips"
import { cn } from "@/lib/utils"

/** The finished video with sound, wide or vertical. */
export function ClipPlayer({ id, label }: { id: string; label: string }) {
  const [size, setSize] = useState("wide")
  const ref = useRef<HTMLVideoElement>(null)
  const { failed, onError, retry } = useVideoError(ref)
  const tall = size === "vertical"
  return (
    <div className="flex flex-col gap-3">
      <div className={cn("bg-muted relative flex aspect-video items-center justify-center overflow-hidden rounded-xl", tall && "max-sm:aspect-4/5")}>
        <video key={size} ref={ref} src={media(id, tall ? "sample-vertical.mp4" : "sample.mp4")} poster={tall ? undefined : media(id, "poster.jpg")} controls playsInline preload="metadata" onError={onError} aria-label={label} className={cn("h-full", tall ? "w-auto" : "w-full")} />
        {failed && <VideoError onRetry={retry} />}
      </div>
      <Tabs value={size} onValueChange={(value) => setSize(String(value))}>
        <TabsList aria-label="Video size" className="pointer-coarse:group-data-horizontal/tabs:h-10">
          <TabsTrigger value="wide" className="pointer-coarse:px-3">Wide</TabsTrigger>
          <TabsTrigger value="vertical" className="pointer-coarse:px-3">Vertical</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
