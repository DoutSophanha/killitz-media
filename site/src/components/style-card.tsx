import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { SiteVideo } from "@/components/site-video"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { media, type Style } from "@/lib/styles"

/** The video and the name open the details. The button goes straight to the prompt. */
export function StyleCard({ style }: { style: Style }) {
  const page = `/styles/${style.id}/`
  return (
    <Card className="has-[[data-details]:hover]:bg-muted h-full pt-0 transition-colors">
      <Link href={page} data-details className="focus-visible:ring-ring flex flex-1 flex-col gap-(--card-spacing) outline-none focus-visible:ring-2 focus-visible:ring-inset">
        <div className="bg-muted aspect-video overflow-hidden">
          <SiteVideo src={media(style.id, "card.mp4")} poster={media(style.id, "poster.jpg")} label={`${style.sample}, a sample ad in the ${style.name} style`} />
        </div>
        <CardHeader>
          <CardTitle>{style.name}</CardTitle>
          <CardDescription>{style.line}</CardDescription>
        </CardHeader>
      </Link>
      <CardFooter className="gap-2">
        <Button className="flex-1" nativeButton={false} render={<Link href={`${page}#prompt`} aria-label={`Get the prompt for ${style.name}`} />}>
          Get the prompt
          <ArrowRight aria-hidden />
        </Button>
        <Button variant="outline" nativeButton={false} render={<Link href={page} aria-label={`Details of ${style.name}`} />}>
          Details
        </Button>
      </CardFooter>
    </Card>
  )
}
