"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { StyleCard } from "@/components/style-card"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { categories, styles } from "@/lib/styles"

const ALL = "All"

/** Every style, or only the ads and ideas for one type of business. The choice stays in the address, so you can share it. */
export function StyleGallery() {
  const [chosen, setChosen] = useState(ALL)
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get("for")
    if (asked && categories.includes(asked)) setChosen(asked)
  }, [])
  const choose = (next: string) => {
    setChosen(next)
    history.replaceState(null, "", next === ALL ? location.pathname : `${location.pathname}?for=${encodeURIComponent(next)}`)
  }
  const found = chosen === ALL ? styles : styles.filter((s) => s.categories.includes(chosen))
  const ideas = chosen === ALL ? [] : styles.flatMap((style) => style.ideas.filter((i) => i.category === chosen).map((idea) => ({ ...idea, style })))
  return (
    <div className="flex flex-col gap-8">
      <ToggleGroup aria-label="Type of business" variant="outline" value={[chosen]} onValueChange={(value) => choose(value[0] ?? ALL)} className="flex-wrap">
        {[ALL, ...categories].map((name) => <ToggleGroupItem key={name} value={name} className="aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary">{name}</ToggleGroupItem>)}
      </ToggleGroup>
      <p aria-live="polite" className="sr-only">{`Videos: ${found.length}.${ideas.length ? ` Ideas: ${ideas.length}.` : ""}`}</p>
      {found.length > 0 ? (
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {found.map((style) => <StyleCard key={style.id} style={style} />)}
        </div>
      ) : (
        <p className="text-muted-foreground">No sample video for this business yet. These ideas show which style to use.</p>
      )}
      {ideas.length > 0 && (
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-semibold tracking-tight">Ideas to make</h3>
          <ul className="grid gap-x-6 md:grid-cols-2">
            {ideas.map(({ title, text, style }) => (
              <li key={title}>
                <Link href={`/styles/${style.id}/#prompt`} className="hover:bg-muted focus-visible:ring-ring flex h-full items-start justify-between gap-4 border-t px-2 py-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset">
                  <span className="flex flex-col gap-1">
                    <span className="font-medium">{title}</span>
                    <span className="text-muted-foreground text-sm leading-relaxed">{text}</span>
                    <span className="text-sm">{style.name} style</span>
                  </span>
                  <ArrowRight aria-hidden className="text-muted-foreground mt-1 size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
