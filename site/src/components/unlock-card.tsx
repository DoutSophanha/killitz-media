"use client"

import { useId, useState, type FormEvent } from "react"
import { LoaderCircle, Lock, LockOpen } from "lucide-react"

import { BrandIcon } from "@/components/brand-icon"
import { CardPicture } from "@/components/site-video"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { media, type Clip } from "@/lib/clips"
import { follow } from "@/lib/social"
import { canOpen } from "@/lib/lock.mjs"
import { isOurs, tryUnlock } from "@/lib/unlock"
import { cn } from "@/lib/utils"

/** Open my Instagram or X, copy the link of the profile, paste it here. A right link opens every clip at once. */
export function UnlockCard({ title, text, peek }: { title: string; text: string; peek?: Clip[] }) {
  const id = useId(), [link, setLink] = useState(""), [wrong, setWrong] = useState(""), [busy, setBusy] = useState(false)
  const open = async (typed: string) => {
    if (!typed.trim()) return setWrong("Paste the link to my Instagram or X profile.")
    if (!canOpen) return setWrong("This browser can only unlock on a secure page. Open the address that starts with https.")
    setBusy(true)
    const opened = await tryUnlock(typed)
    setBusy(false)
    if (!opened) setWrong("That is not my profile link. Open my Instagram or X, and copy the link from there.")
  }
  const change = (value: string) => {
    setLink(value)
    setWrong("")
    if (!busy && isOurs(value)) open(value)
  }
  const send = (e: FormEvent) => {
    e.preventDefault()
    if (!busy) open(link)
  }
  return (
    <Card className={cn("w-full", peek ? "gap-6 [--card-spacing:--spacing(5)] sm:[--card-spacing:--spacing(8)] lg:grid lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center lg:gap-4" : "max-w-lg")}>
      <div className="flex min-w-0 flex-col gap-6">
        <CardHeader>
          <CardTitle className={cn(peek && "text-2xl font-semibold tracking-tight text-balance sm:text-3xl")}>{title}</CardTitle>
          <CardDescription className={cn(peek && "max-w-md text-base")}>{text}</CardDescription>
        </CardHeader>
        {peek && (
          <div aria-hidden className="grid grid-cols-3 gap-2 px-(--card-spacing)">
            {peek.map(({ id }) => (
              <div key={id} className="bg-muted relative aspect-video overflow-hidden rounded-md">
                <CardPicture src={media(id, "card.jpg")} className="opacity-50" />
                <span className="absolute inset-0 flex items-center justify-center"><span className="bg-background flex size-7 items-center justify-center rounded-full"><Lock className="size-3.5" /></span></span>
              </div>
            ))}
          </div>
        )}
      </div>
      <CardContent>
        <form noValidate onSubmit={send} className="flex flex-col gap-4">
          <div role="group" aria-labelledby={`${id}-open`} className="flex flex-col gap-2">
            <p id={`${id}-open`} className="text-sm font-medium">1. Open my profile and copy its link</p>
            <div className="grid grid-cols-2 gap-2">
              {follow.map(({ name, url }, i) => (
                <Button key={name} nativeButton={false} size="lg" variant={i ? "outline" : "default"} render={<a href={url} target="_blank" rel="noopener noreferrer" />}><BrandIcon name={name} /> {name}</Button>
              ))}
            </div>
          </div>
          <Field data-invalid={!!wrong}>
            <FieldLabel htmlFor={id}>2. Paste the link here</FieldLabel>
            <Input id={id} type="text" inputMode="url" autoComplete="off" autoCapitalize="none" spellCheck={false} placeholder="My Instagram or X link" value={link} onChange={(e) => change(e.target.value)} aria-invalid={!!wrong} aria-describedby={`${id}-note`} />
            <div id={`${id}-note`}>{wrong ? <FieldError>{wrong}</FieldError> : <FieldDescription>One of the two is enough. Everything opens right away.</FieldDescription>}</div>
          </Field>
          <Button type="submit" size="lg" variant="outline" aria-busy={busy}>{busy ? <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" /> : <LockOpen aria-hidden />} {busy ? "Opening" : "Unlock everything"}</Button>
        </form>
      </CardContent>
    </Card>
  )
}
