"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { ExternalLink } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { pages } from "@/lib/social"

const KEY = "killitz-prompts-open"

/** Asks for a visit to one of our pages, then shows the prompt. This browser remembers it, so we ask once. */
export function FollowStep({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(pages.length === 0)
  const [clicked, setClicked] = useState(false)
  const prompt = useRef<HTMLDivElement>(null)
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) setOpen(true)
    } catch {} // the browser blocks storage: ask every time
  }, [])
  useEffect(() => {
    if (clicked) prompt.current?.focus({ preventScroll: true })
  }, [clicked])
  const unlock = () => {
    try {
      localStorage.setItem(KEY, "1")
    } catch {}
    setOpen(true)
    setClicked(true)
  }
  if (open) return <div ref={prompt} tabIndex={-1} className="outline-none">{children}</div>
  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Follow us to open the prompt</CardTitle>
        <CardDescription>The prompt is free. Visit our page, follow us if you like the videos, then come back here. The prompt will be open.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {pages.map(({ name, url }) => (
          <Button key={name} nativeButton={false} size="lg" onClick={unlock} render={<a href={url} target="_blank" rel="noreferrer" />}>
            Follow on {name} <ExternalLink aria-hidden />
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
