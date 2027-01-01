import type { Metadata, Viewport } from "next"

import { Feed } from "@/components/feed"
import { feed } from "@/lib/styles"

export const metadata: Metadata = { title: "For You", description: "Every Killitz Media sample ad, one after the other." }

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#000000" }

export default function FeedPage() {
  return (
    <main>
      <h1 className="sr-only">For You</h1>
      <Feed items={feed} />
    </main>
  )
}
