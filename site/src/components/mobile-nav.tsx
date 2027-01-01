"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { House, LayoutGrid, UserRound } from "lucide-react"

import { cn } from "@/lib/utils"

const LINKS = [
  { name: "For You", href: "/feed/", icon: House, on: (path: string) => path.startsWith("/feed") },
  { name: "Styles", href: "/#styles", icon: LayoutGrid, on: (path: string) => path === "/" || path.startsWith("/styles") },
  { name: "Profile", href: "/profile/", icon: UserRound, on: (path: string) => path.startsWith("/profile") },
]

/** The bar at the bottom of a phone. It is black under the videos, like the rest of that page. */
export function MobileNav() {
  const path = usePathname(), feed = path.startsWith("/feed")
  return (
    <nav aria-label="Pages" className={cn("fixed inset-x-0 bottom-0 z-40 flex h-(--mobile-nav) border-t pb-[env(safe-area-inset-bottom)] sm:hidden", feed ? "border-white/15 bg-black text-white/65" : "bg-background text-muted-foreground")}>
      {LINKS.map(({ name, href, icon: Icon, on }) => (
        <Link key={name} href={href} aria-current={on(path) ? "page" : undefined} className={cn("focus-visible:ring-ring flex flex-1 flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset", on(path) && (feed ? "text-white" : "text-foreground"))}>
          <Icon aria-hidden className="size-5" />
          {name}
        </Link>
      ))}
    </nav>
  )
}
