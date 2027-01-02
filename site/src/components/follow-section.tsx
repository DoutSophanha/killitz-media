"use client"

import { useEffect, useRef, useState } from "react"

import { BrandIcon, PATHS } from "@/components/brand-icon"
import logo from "@/components/logo.json"
import { LogoMark } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { follow, repo } from "@/lib/social"
import { cn } from "@/lib/utils"

const PLACES = [
  { ...follow[0], action: "Follow on Instagram" },
  { name: "GitHub" as const, url: repo.url, action: "Star on GitHub" },
  { ...follow[1], action: "Follow on X" },
]

/** Where to follow, beside a 3D Killitz star. The tiles around the star open the same places as the buttons. */
export function FollowSection({ title = "Follow me for the next clip" }: { title?: string }) {
  const host = useRef<HTMLDivElement>(null), star = useRef<ReturnType<typeof import("./three/star").createStar>>(undefined)
  const [ready, setReady] = useState(false), [over, setOver] = useState(-1)
  useEffect(() => {
    const el = host.current
    if (!el) return
    let gone = false
    // The 3D is only loaded when the reader comes near.
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      watch.disconnect()
      import("./three/star").then(({ createStar }) => {
        if (gone) return
        star.current = createStar(el, { mark: logo.mark, tiles: PLACES.map(({ name, url }) => ({ name, url, icon: PATHS[name] })), onOver: setOver, onReady: () => setReady(true), onLost: () => setReady(false) })
      }).catch(() => {})
    }, { rootMargin: "600px" })
    watch.observe(el)
    return () => {
      gone = true
      watch.disconnect()
      star.current?.dispose()
      star.current = undefined
      setReady(false)
    }
  }, [])
  return (
    <section aria-labelledby="follow-title" className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-12">
      <div className="flex flex-col gap-6 max-lg:items-center max-lg:text-center">
        <div className="flex flex-col gap-3">
          <h2 id="follow-title" className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h2>
          <p className="text-muted-foreground max-w-md text-lg text-pretty">News and new clips are on Instagram. A star on GitHub helps more people find this free project.</p>
        </div>
        <div className="flex flex-wrap gap-2 max-lg:justify-center max-sm:w-full max-sm:flex-col">
          {PLACES.map(({ name, url, action }, i) => (
            <Button key={name} nativeButton={false} size="lg" variant={i ? "outline" : "default"} className={cn(over === i && i && "bg-muted dark:bg-input/50")} onPointerEnter={() => star.current?.point(i)} onPointerLeave={() => star.current?.point(-1)} onFocus={() => star.current?.point(i)} onBlur={() => star.current?.point(-1)} render={<a href={url} target="_blank" rel="noopener noreferrer" />}>
              <BrandIcon name={name} /> {action}
            </Button>
          ))}
        </div>
      </div>
      <div ref={host} className="relative flex h-[22rem] w-full cursor-grab touch-pan-y items-center justify-center select-none max-lg:order-first sm:h-[30rem]">
        <LogoMark className={cn("text-primary size-48 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]", ready && "opacity-0")} />
      </div>
    </section>
  )
}
