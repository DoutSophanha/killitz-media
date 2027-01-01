import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SiteVideo } from "@/components/site-video"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { media, type Style } from "@/lib/styles"

export function StyleCard({ style }: { style: Style }) {
  return (
    <Link href={`/styles/${style.id}/`} className="group focus-visible:ring-ring rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-offset-2">
      <Card className="group-hover:bg-muted h-full pt-0 transition-colors">
        <div className="bg-muted aspect-video overflow-hidden">
          <SiteVideo src={media(style.id, "card.mp4")} poster={media(style.id, "poster.jpg")} label={`${style.sample}, a sample ad in the ${style.name} style`} />
        </div>
        <CardHeader>
          <CardTitle>{style.name}</CardTitle>
          <CardDescription>{style.line}</CardDescription>
          <CardAction>
            <ArrowRight aria-hidden className="text-muted-foreground group-hover:text-foreground size-4 transition-colors" />
          </CardAction>
        </CardHeader>
      </Card>
    </Link>
  )
}
