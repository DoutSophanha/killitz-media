import Link from "next/link"

import { PhoneStart } from "@/components/phone-start"
import { SiteFooter } from "@/components/site-footer"
import { SiteVideo } from "@/components/site-video"
import { StyleGallery } from "@/components/style-gallery"
import { Button } from "@/components/ui/button"
import { media, styles } from "@/lib/styles"

const STEPS = [
  { title: "Pick a style", text: "Watch the samples and open the one that fits your product." },
  { title: "Fill in your product", text: "Type your name and slogan. The prompt fills itself in." },
  { title: "Paste the prompt", text: "Give it to an AI coding tool such as Claude Code, Codex or Cursor. It draws and renders the video." },
]

export default function Home() {
  return (
    <>
      <PhoneStart />
      <main>
        <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pt-14 sm:px-6 sm:pt-20">
          <div className="flex flex-col items-center gap-6 text-center">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">Copy a prompt. Get a commercial.</h1>
            <p className="text-muted-foreground max-w-xl text-lg text-balance">{styles.length} ad styles, each with a clear prompt and a real sample video. Free and open source.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button nativeButton={false} size="lg" render={<Link href="/#styles" />}>See the styles</Button>
              <Button nativeButton={false} size="lg" variant="outline" render={<Link href="/feed/" />}>Watch For You</Button>
            </div>
          </div>
          <div className="bg-muted aspect-video w-full max-w-5xl overflow-hidden rounded-xl">
            <SiteVideo src={media("03-big-type", "sample.mp4")} poster={media("03-big-type", "poster.jpg")} label="The Killitz Media ad: you need an ad, not a team, not a budget" />
          </div>
        </section>

        <section id="styles" aria-labelledby="styles-title" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pt-24 sm:px-6 sm:pt-32">
          <h2 id="styles-title" className="text-3xl font-semibold tracking-tight">What is your business?</h2>
          <StyleGallery />
        </section>

        <section aria-labelledby="how-title" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-24 sm:px-6 sm:py-32">
          <h2 id="how-title" className="text-3xl font-semibold tracking-tight">How it works</h2>
          <ol className="grid gap-8 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3 border-t pt-4">
                <span className="text-muted-foreground text-sm tabular-nums">{i + 1}</span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-medium">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
