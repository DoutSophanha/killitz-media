import type { Metadata } from "next"

import { Feed } from "@/components/feed"
import { feed } from "@/lib/styles"

export const metadata: Metadata = { title: "For You", description: "Every Killitz Media sample ad, one after the other." }

export default function FeedPage() {
  return (
    <main>
      <h1 className="sr-only">For You</h1>
      <Feed items={feed} />
    </main>
  )
}
