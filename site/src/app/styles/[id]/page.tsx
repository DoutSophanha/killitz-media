import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { FollowStep } from "@/components/follow-step"
import { PromptBuilder } from "@/components/prompt-builder"
import { SiteFooter } from "@/components/site-footer"
import { StyleCard } from "@/components/style-card"
import { StylePlayer } from "@/components/style-player"
import { Badge } from "@/components/reui/badge"
import { Button } from "@/components/ui/button"
import { styles } from "@/lib/styles"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false
export const generateStaticParams = () => styles.map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const style = styles.find((s) => s.id === id)
  return style ? { title: `${style.name} ad prompt`, description: style.line } : {}
}

const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export default async function StylePage({ params }: Props) {
  const { id } = await params
  const at = styles.findIndex((s) => s.id === id)
  if (at < 0) notFound()
  const style = styles[at]
  const others = [1, 2].map((n) => styles[(at + n) % styles.length])
  const facts = [
    ["Good for", upper(style.good)],
    ["Skip it for", upper(style.skip)],
    ["The sample", `${style.sample}, ${style.about}`],
    ["Learned from", upper(style.learned)],
  ]
  return (
    <>
      <main className="mx-auto flex max-w-6xl flex-col gap-20 px-4 pt-8 pb-24 sm:px-6">
        <section className="flex flex-col gap-6">
          <Button nativeButton={false} variant="ghost" className="self-start" render={<Link href="/#styles" />}>
            <ArrowLeft aria-hidden /> All styles
          </Button>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10">
            <StylePlayer style={style} />
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <h1 className="text-4xl font-semibold tracking-tight">{style.name}</h1>
                <p className="text-muted-foreground text-lg text-pretty">{style.line}</p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {style.categories.map((category) => <Badge key={category} variant="outline">{category}</Badge>)}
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

        <section id="prompt" aria-labelledby="prompt-title" className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 id="prompt-title" className="text-3xl font-semibold tracking-tight">Make this type of video</h2>
            <p className="text-muted-foreground max-w-2xl">Fill in your product, copy the prompt, and paste it into an AI coding tool that is open in your project folder. It shows you the story first, then draws, renders and checks the video.</p>
          </div>
          <FollowStep>
            <PromptBuilder prompt={style.prompt} name={style.name} />
          </FollowStep>
        </section>

        <section aria-labelledby="story-title" className="flex flex-col gap-8">
          <h2 id="story-title" className="text-3xl font-semibold tracking-tight">What happens in 12 seconds</h2>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {style.story.map(({ time, see }) => (
              <li key={time} className="flex flex-col gap-2 border-t pt-4">
                <span className="text-sm font-medium tabular-nums">{time}</span>
                <p className="text-muted-foreground text-sm leading-relaxed">{see.replace(/`|\*\*/g, "")}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="ideas" aria-labelledby="ideas-title" className="flex flex-col gap-8">
          <h2 id="ideas-title" className="text-3xl font-semibold tracking-tight">More ads in this style</h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {style.ideas.map(({ title, category, text }) => (
              <li key={title} className="flex flex-col gap-2 border-t pt-4">
                <div className="flex flex-col gap-0.5">
                  <h3 className="font-medium">{title}</h3>
                  <p className="text-muted-foreground text-xs">{category}</p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="next-title" className="flex flex-col gap-8">
          <div className="flex items-center justify-between gap-4">
            <h2 id="next-title" className="text-3xl font-semibold tracking-tight">Next styles</h2>
            <Button nativeButton={false} variant="outline" render={<Link href="/feed/" />}>For You <ArrowRight aria-hidden /></Button>
          </div>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            {others.map((other) => <StyleCard key={other.id} style={other} />)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
