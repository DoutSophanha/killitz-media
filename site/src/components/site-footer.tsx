import { Logo } from "@/components/logo"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo className="h-6 w-auto self-start" />
        <p className="text-muted-foreground text-sm">Free and open source. The ads you make are yours.</p>
      </div>
    </footer>
  )
}
