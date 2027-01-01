"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const path = usePathname(), feed = path.startsWith("/feed")
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <header className={cn("bg-background sticky top-0 z-40 border-b pt-[env(safe-area-inset-top)]", feed && "max-sm:hidden sm:short:hidden")}>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* On a phone the first page is For You. */}
        {[["/feed/", "sm:hidden"], ["/", "max-sm:hidden"]].map(([href, show]) => (
          <Link key={href} href={href} className={cn("focus-visible:ring-ring rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-4", show)}>
            <Logo className="h-6 w-auto" />
          </Link>
        ))}
        <nav aria-label="Main" className="flex items-center gap-1">
          <Button nativeButton={false} variant="ghost" className="max-sm:hidden" render={<Link href="/#styles" />}>Styles</Button>
          <Button nativeButton={false} variant="ghost" className="max-sm:hidden" aria-current={feed ? "page" : undefined} render={<Link href="/feed/" />}>For You</Button>
          <Button nativeButton={false} variant="ghost" className="max-sm:hidden" aria-current={path.startsWith("/profile") ? "page" : undefined} render={<Link href="/profile/" />}>Profile</Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Switch between light and dark" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <Sun aria-hidden className="dark:hidden" />
            <Moon aria-hidden className="hidden dark:block" />
          </Button>
        </nav>
      </div>
    </header>
  )
}
