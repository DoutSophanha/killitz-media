import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { ClipCard } from "@/components/clip-card"
import { ClipLock } from "@/components/clip-lock"
import { ClipMore, type More } from "@/components/clip-more"
import { ClipPictures } from "@/components/clip-pictures"
import { ClipPlayer } from "@/components/clip-player"
import { FollowSection } from "@/components/follow-section"
import { NewBadge } from "@/components/new-badge"
import { Badge } from "@/components/reui/badge"
import { SiteFooter } from "@/components/site-footer"
import { TiltGrid } from "@/components/tilt-grid"
import { Button } from "@/components/ui/button"
import { Section } from "@/components/section"
import { clips, isOpen, openClips } from "@/lib/clips"
import { sealed } from "@/lib/seal"

/** The page of one clip: watch it, read what it is, get the prompt. A locked prompt is encrypted before it goes into the page. */
export async function ClipPage({ id, title, text, tags, added, facts, more }: { id: string; title: string; text: string; tags: string[]; added: string; facts: [string, ReactNode][]; more: More }) {
  const clip = clips.find((c) => c.id === id)!, turn = openClips.findIndex((c) => c.id === id), others = [1, 2, 3].map((n) => openClips[(turn + n) % openClips.length])
  return (
    <>
      <main>
        <div className="mx-auto flex max-w-6xl flex-col gap-20 px-4 pt-8 pb-24 sm:px-6">
          <section className="flex flex-col gap-6">
            <Button nativeButton={false} variant="ghost" className="-ml-2.5 self-start" render={<Link href="/#clips" />}>
              <ArrowLeft aria-hidden /> All prompts
            </Button>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10">
              {clip.video ? <ClipPlayer id={id} label={`${title}, sample video`} /> : <ClipPictures id={id} title={title} />}
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h1 className="text-4xl font-semibold tracking-tight text-balance">{title}</h1>
                  <p className="text-muted-foreground text-lg text-pretty">{text}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <NewBadge added={added} />
                    {tags.map((tag) => <Badge key={tag} size="lg" variant="outline">{tag}</Badge>)}
                  </div>
                </div>
                <Button nativeButton={false} size="lg" render={<a href="#prompt" />}>Get the prompt</Button>
                <dl className="flex flex-col gap-3 text-sm">
                  {facts.map(([name, value]) => (
                    <div key={name} className="flex flex-col gap-0.5 border-t pt-3">
                      <dt className="text-muted-foreground text-xs">{name}</dt>
                      <dd className="leading-relaxed">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>
          {isOpen(id) ? <ClipMore more={more} /> : <ClipLock closed={await sealed(more)} />}
          <Section id="next" title="Watch next">
            <TiltGrid>{others.map((clip) => <ClipCard key={clip.id} clip={clip} />)}</TiltGrid>
          </Section>
        </div>
        <div className="border-t"><FollowSection title="Like it? Follow for the next one" /></div>
      </main>
      <SiteFooter />
    </>
  )
}
