import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { PictureLoop } from "@/components/clip-pictures"
import { NewBadge } from "@/components/new-badge"
import { SiteVideo } from "@/components/site-video"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { media, type Clip } from "@/lib/clips"

const ZOOM = "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/clip:scale-[1.03]"

/** The video and the name open the details. The button goes straight to the prompt. */
export function ClipCard({ clip }: { clip: Clip }) {
  return (
    <div>
      <Card className="group/clip has-[[data-details]:hover]:bg-muted h-full pt-0 transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]">
        <Link href={clip.page} data-details className="focus-visible:ring-ring flex flex-1 flex-col gap-(--card-spacing) outline-none focus-visible:ring-2 focus-visible:ring-inset">
          <div className="bg-muted relative aspect-video overflow-hidden">
            {clip.video
              ? <SiteVideo src={media(clip.id, "card.mp4")} poster={media(clip.id, "card.jpg")} label={`${clip.title}, sample video`} className={ZOOM} />
              : <PictureLoop id={clip.id} label={`${clip.title}, in three pictures`} className={ZOOM} />}
            <NewBadge added={clip.added} className="absolute top-3 left-3" />
          </div>
          <CardHeader>
            <CardTitle>{clip.title}</CardTitle>
            <CardDescription className="line-clamp-2">{clip.text}</CardDescription>
          </CardHeader>
        </Link>
        <CardFooter className="justify-between gap-2">
          <span className="text-muted-foreground text-xs">{clip.group}</span>
          <Button variant="outline" nativeButton={false} render={<Link href={`${clip.page}#prompt`} aria-label={`Get the prompt for ${clip.title}`} />}>
            Get the prompt <ArrowRight aria-hidden />
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
