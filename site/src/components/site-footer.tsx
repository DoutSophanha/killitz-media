import { BrandIcon } from "@/components/brand-icon"
import { Logo } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { follow, github } from "@/lib/social"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-3">
          {/* A plain link on purpose: the logo always loads the home page fresh. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/" className="focus-visible:ring-ring -my-2.5 self-start rounded-sm py-2.5 outline-none focus-visible:ring-2">
            <Logo className="h-6 w-auto" />
          </a>
          <p className="text-muted-foreground text-sm">Free and open source. The videos you make are yours.</p>
        </div>
        <nav aria-label="Follow" className="flex gap-1">
          {[...follow, github].map(({ name, url }) => (
            <Button key={name} nativeButton={false} variant="ghost" size="icon" render={<a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} />}><BrandIcon name={name} /></Button>
          ))}
        </nav>
      </div>
    </footer>
  )
}
