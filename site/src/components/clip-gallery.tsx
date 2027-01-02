"use client"

import { useEffect, useRef, useState } from "react"

import { Search, X } from "lucide-react"

import { ClipCard } from "@/components/clip-card"
import { isNew, useNow } from "@/components/new-badge"
import { TiltGrid } from "@/components/tilt-grid"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Skeleton } from "@/components/ui/skeleton"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { UnlockCard } from "@/components/unlock-card"
import { categories, clips, films, groups, isOpen, openClips, PRODUCT, type Clip } from "@/lib/clips"
import { lock, useUnlocked } from "@/lib/unlock"
import { cn } from "@/lib/utils"

const ALL = "All", NEW = "New", IDEAS = "In 3 pictures", PAGE = 30
const ON = "aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:border-primary"

/** A look at what is behind the lock. */
const PEEK = ["moon-rider", "toys-at-night", "fall-from-the-sky", "frozen-splash", "tiny-rescue", "window-letter", "big-wave"].flatMap((id) => films.filter((c) => c.id === id && !isOpen(id))).slice(0, 6)

/** The next cards, still empty. They fill themselves when the reader comes near, so there is no button to press. */
function Loading({ onSeen }: { onSeen: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && onSeen(), { rootMargin: "600px" })
    watch.observe(ref.current!)
    return () => watch.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div ref={ref} role="status" aria-label="Loading more clips" className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {[1, 2, 3].map((n) => (
        <Card key={n} className={cn("pt-0", n > 1 && "max-sm:hidden", n > 2 && "sm:max-lg:hidden")}>
          <Skeleton className="aspect-video rounded-none" />
          <CardContent className="flex flex-col gap-2">
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

/** All clips, with one row of filters. Product ads have a second row for the type of business. The choice stays in the address. */
export function ClipGallery() {
  const now = useNow(), unlocked = useUnlocked()
  const [words, setWords] = useState(""), [show, setShow] = useState(ALL), [business, setBusiness] = useState(ALL), [count, setCount] = useState(PAGE)
  useEffect(() => {
    const asked = new URLSearchParams(location.search), group = asked.get("show"), type = asked.get("for")
    if (asked.has("lock")) lock()
    if (type && categories.includes(type)) {
      setShow(PRODUCT)
      setBusiness(type)
    } else if (group && [NEW, PRODUCT, IDEAS, ...groups].includes(group)) setShow(group)
  }, [])
  const choose = (group: string, type = ALL) => {
    setShow(group)
    setBusiness(type)
    setCount(PAGE)
    const query = type !== ALL ? `?for=${encodeURIComponent(type)}` : group !== ALL ? `?show=${encodeURIComponent(group)}` : ""
    history.replaceState(null, "", location.pathname + query)
  }
  const inGroup = (group: string, from = unlocked ? clips : openClips): Clip[] => (group === ALL ? from : group === NEW ? from.filter((c) => isNew(c.added, now)) : group === IDEAS ? from.filter((c) => !c.video) : from.filter((c) => c.group === group))
  const fresh = inGroup(NEW).length
  // Yesterday's link to "New" shows everything when nothing is new today.
  const chosen = show === NEW && now !== undefined && !fresh ? ALL : show
  const asked = words.toLowerCase().split(/\s+/).filter(Boolean)
  const fits = (c: Clip) => {
    const text = [c.from, c.title, c.text, c.group, c.look, ...c.categories].join(" ").toLowerCase()
    return asked.every((word) => text.includes(word))
  }
  const all = inGroup(chosen, clips).filter((c) => (business === ALL || c.categories.includes(business)) && fits(c)), found = unlocked ? all : all.filter((c) => isOpen(c.id)), locked = all.length - found.length
  const names = [ALL, ...(fresh ? [NEW] : []), ...[...groups, PRODUCT].filter((g) => g === chosen || inGroup(g).length), ...(inGroup(IDEAS).length ? [IDEAS] : [])]
  return (
    <div className="flex flex-col gap-6">
      <InputGroup className="sm:max-w-sm">
        <InputGroupAddon><Search aria-hidden /></InputGroupAddon>
        <InputGroupInput type="text" inputMode="search" enterKeyHint="search" autoComplete="off" value={words} onChange={(e) => { setWords(e.target.value); setCount(PAGE) }} aria-label="Search the prompts" placeholder="Search: cat, coffee, rain, 3D" />
        {words && <InputGroupAddon align="inline-end"><InputGroupButton size="icon-xs" aria-label="Clear the search" onClick={() => setWords("")}><X aria-hidden /></InputGroupButton></InputGroupAddon>}
      </InputGroup>
      <div className="flex flex-col gap-2">
        <ToggleGroup aria-label="Kind of clip" variant="outline" value={[chosen]} onValueChange={(value) => choose(value[0] ?? ALL)} className="flex-wrap">
          {names.map((name) => (
            <ToggleGroupItem key={name} value={name} className={ON}>
              {name} <span className="text-xs tabular-nums opacity-70">{inGroup(name).length}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        {chosen === PRODUCT && (
          <ToggleGroup aria-label="Type of business" variant="outline" size="sm" value={[business]} onValueChange={(value) => choose(PRODUCT, value[0] ?? ALL)} className="flex-wrap">
            {[ALL, ...categories].map((name) => <ToggleGroupItem key={name} value={name} className={ON}>{name === ALL ? "Every business" : name}</ToggleGroupItem>)}
          </ToggleGroup>
        )}
      </div>
      <p aria-live="polite" className="sr-only">{`${found.length} clips${locked ? `, and ${locked} locked` : ""}`}</p>
      <TiltGrid>
        {found.slice(0, count).map((clip) => <ClipCard key={clip.id} clip={clip} />)}
      </TiltGrid>
      {!all.length && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Nothing found</EmptyTitle>
            <EmptyDescription>Try another word, or look at all prompts.</EmptyDescription>
          </EmptyHeader>
          <Button type="button" variant="outline" onClick={() => { setWords(""); choose(ALL) }}>Show all</Button>
        </Empty>
      )}
      {found.length > count && <Loading onSeen={() => setCount(count + PAGE)} key={count} />}
      {locked > 0 && <UnlockCard peek={PEEK} title={`${locked} more ${locked === 1 ? "prompt" : "prompts"} to unlock`} text={`You can use ${openClips.length} now. Copy my Instagram or X link and paste it here. It opens all ${clips.length}, for free.`} />}
    </div>
  )
}
