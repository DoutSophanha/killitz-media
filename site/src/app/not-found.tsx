import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"

export default function NotFound() {
  return (
    <main className="flex min-h-[70dvh]">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>This page does not exist</EmptyTitle>
          <EmptyDescription>The link may be old.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button nativeButton={false} render={<Link href="/#styles" />}>See the styles</Button>
        </EmptyContent>
      </Empty>
    </main>
  )
}
