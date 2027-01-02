import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"

import { MobileNav } from "@/components/mobile-nav"
import { SiteHeader } from "@/components/site-header"
import { clips } from "@/lib/clips"
import "./globals.css"

const geist = localFont({ src: "./fonts/Geist.woff2", variable: "--font-geist", weight: "100 900" })
const mono = localFont({ src: "./fonts/GeistMono.woff2", variable: "--font-geist-mono", weight: "100 900" })

export const metadata: Metadata = {
  title: { default: "Killitz Media: video prompts you can copy", template: "%s · Killitz Media" },
  description: `${clips.length} video prompts from famous films, ads and social trends, each with a real sample video. Copy one, change a few words, and make your own. Free and open source.`,
}

/** The page uses the whole phone screen, also behind the rounded corners. */
export const viewport: Viewport = { viewportFit: "cover" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geist.variable} ${mono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" storageKey="killitz-look" enableSystem={false} disableTransitionOnChange>
          <SiteHeader />
          {children}
          <MobileNav />
        </ThemeProvider>
      </body>
    </html>
  )
}
