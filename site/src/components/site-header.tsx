"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { BrandIcon } from "@/components/brand-icon"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { again } from "@/lib/for-you"
import { follow, repo } from "@/lib/social"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const path = usePathname(), feed = path.startsWith("/feed")
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <header className={cn("bg-background/75 supports-not-[backdrop-filter:blur(1px)]:bg-background sticky top-0 z-40 border-b border-border/60 pt-[env(safe-area-inset-top)] backdrop-blur-lg", feed && "max-sm:hidden sm:short:hidden")}>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* A plain link on purpose: the logo always loads the home page fresh. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="focus-visible:ring-ring rounded-sm py-2.5 outline-none focus-visible:ring-2">
          <Logo className="h-6 w-auto" />
        </a>
        <nav aria-label="Main" className="flex items-center gap-1">
          <Button nativeButton={false} variant="ghost" className="max-sm:hidden" render={<Link href="/#clips" />}>Prompts</Button>
          <Button nativeButton={false} variant="ghost" className="max-sm:hidden" aria-current={feed ? "page" : undefined} render={<Link href="/feed/" onClick={feed ? again : undefined} />}>For You</Button>
          <Button nativeButton={false} variant="outline" className="sm:ml-2" render={<a href={follow[0].url} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram" />}><BrandIcon name="Instagram" /> <span className="max-[23rem]:hidden">Follow</span></Button>
          <Button nativeButton={false} variant="outline" render={<a href={repo.url} target="_blank" rel="noopener noreferrer" aria-label="Star on GitHub" />}><BrandIcon name="GitHub" /> <span className="max-sm:hidden">Star</span></Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Switch between light and dark" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
            <Sun aria-hidden className="dark:hidden" />
            <Moon aria-hidden className="hidden dark:block" />
          </Button>
        </nav>
      </div>
    </header>
  )
}
