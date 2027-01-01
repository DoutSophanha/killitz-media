"use client"

import { useRef, useState } from "react"

import { useVideoError, VideoError } from "@/components/site-video"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { media, type Style } from "@/lib/styles"
import { cn } from "@/lib/utils"

/** The finished ad with sound, wide or vertical. */
export function StylePlayer({ style }: { style: Style }) {
  const [size, setSize] = useState("wide")
  const ref = useRef<HTMLVideoElement>(null)
  const { failed, onError, retry } = useVideoError(ref)
  const tall = size === "vertical"
  return (
    <div className="flex flex-col gap-3">
      <div className="bg-muted relative flex aspect-video items-center justify-center overflow-hidden rounded-xl">
        <video key={size} ref={ref} src={media(style.id, tall ? "sample-vertical.mp4" : "sample.mp4")} poster={tall ? undefined : media(style.id, "poster.jpg")} controls playsInline preload="metadata" onError={onError} aria-label={`${style.sample}, a sample ad in the ${style.name} style`} className={cn("h-full", tall ? "w-auto" : "w-full")} />
        {failed && <VideoError onRetry={retry} />}
      </div>
      <Tabs value={size} onValueChange={(value) => setSize(String(value))}>
        <TabsList aria-label="Video size">
          <TabsTrigger value="wide">Wide</TabsTrigger>
          <TabsTrigger value="vertical">Vertical</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
