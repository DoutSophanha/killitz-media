import Link from "next/link"

import { ClipGallery } from "@/components/clip-gallery"
import { ClipRow } from "@/components/clip-row"
import { FollowSection } from "@/components/follow-section"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { clips, openClips } from "@/lib/clips"

/** The clips in the 3D row. It is the same list every time, so the 3D is made only once. */
const SHOWN = ["whale-over-town", "tiny-bakers", "red-map-line", "thousand-balls", "pastel-hotel", "gentle-giant", "neon-rain", "clay-becomes", "tower-for-sale"].flatMap((id) => clips.filter((c) => c.id === id))

const STEPS = [
  { title: "Pick a clip", text: "Look at the samples and open the one you like." },
  { title: "Change a few words", text: "Type who is in it, where it happens and your brand. The prompt fills itself in." },
  { title: "Paste the prompt", text: "Give it to an AI video tool, or to an AI coding tool that draws the video for you." },
]

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <section className="relative isolate -mt-14 pt-14">
          <div aria-hidden className="studio" />
          {/* The words and the cards are one scene, and together they fit on one screen. */}
          <div className="flex flex-col items-center gap-6 pt-8 sm:pt-10">
            <div className="flex flex-col items-center gap-4 px-4 text-center">
              <h1 className="text-4xl max-[22.5rem]:text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">Copy a prompt. Get a commercial.</h1>
              <p className="text-muted-foreground text-balance sm:text-lg">{clips.length} free prompts from famous films, ads and trends. Start with {openClips.length}, then unlock the rest.</p>
              <div className="flex flex-wrap justify-center gap-2">
                <Button nativeButton={false} size="lg" render={<Link href="/#clips" />}>See the prompts</Button>
                <Button nativeButton={false} size="lg" variant="outline" render={<Link href="/feed/" />}>Watch For You</Button>
              </div>
            </div>
            <ClipRow clips={SHOWN} />
          </div>
        </section>

        <section id="clips" aria-labelledby="clips-title" className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pt-20 sm:px-6 sm:pt-28">
          <h2 id="clips-title" className="text-3xl font-semibold tracking-tight">Pick a clip</h2>
          <ClipGallery />
        </section>

        <section aria-labelledby="how-title" className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pt-24 sm:px-6 sm:pt-32">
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

        <FollowSection />
      </main>
      <SiteFooter />
    </>
  )
}
