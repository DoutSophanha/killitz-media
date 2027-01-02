"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CirclePlay, House } from "lucide-react"

import { again } from "@/lib/for-you"
import { cn } from "@/lib/utils"

const LINKS = [
  { name: "Home", href: "/", icon: House, on: (path: string) => path === "/" || path.startsWith("/styles") || path.startsWith("/stories") },
  { name: "For You", href: "/feed/", icon: CirclePlay, on: (path: string) => path.startsWith("/feed") },
]

/** The bar at the bottom of a phone. It is black under the videos, like the rest of that page. */
export function MobileNav() {
  const path = usePathname(), feed = path.startsWith("/feed")
  return (
    <nav aria-label="Pages" className={cn("fixed inset-x-0 bottom-0 z-40 flex h-(--mobile-nav) border-t pb-[env(safe-area-inset-bottom)] sm:hidden", feed ? "border-white/15 bg-black text-white/65" : "bg-background text-muted-foreground")}>
      {LINKS.map(({ name, href, icon: Icon, on }) => (
        <Link key={name} href={href} onClick={feed && href === "/feed/" ? again : undefined} aria-current={on(path) ? "page" : undefined} className={cn("focus-visible:ring-ring flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset", on(path) && (feed ? "text-white" : "text-foreground"))}>
          <Icon aria-hidden className="size-5" />
          {name}
        </Link>
      ))}
    </nav>
  )
}
