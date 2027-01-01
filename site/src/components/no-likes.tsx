import { Heart } from "lucide-react"

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"

/** Shown when there are no liked videos. `children` is the way back to the videos. */
export function NoLikes({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Empty className={className}>
      <EmptyHeader>
        <EmptyMedia><Heart aria-hidden className="size-8" /></EmptyMedia>
        <EmptyTitle>No liked videos yet</EmptyTitle>
        <EmptyDescription className="text-current opacity-75">Tap a video two times to like it. You will find it here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>{children}</EmptyContent>
    </Empty>
  )
}
