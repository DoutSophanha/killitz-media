import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { ThemeProvider } from "next-themes"

import { MobileNav } from "@/components/mobile-nav"
import { SiteHeader } from "@/components/site-header"
import "./globals.css"

const geist = localFont({ src: "./fonts/Geist.woff2", variable: "--font-geist", weight: "100 900" })
const mono = localFont({ src: "./fonts/GeistMono.woff2", variable: "--font-geist-mono", weight: "100 900" })

export const metadata: Metadata = {
  title: { default: "Killitz Media: ad prompts you can copy", template: "%s · Killitz Media" },
  description: "Twenty-five ad styles with a clear prompt and a real sample video. Copy one, paste it into your AI coding tool, and get a commercial. Free and open source.",
}

const PHONE_START = `if (location.pathname === "/" && !location.hash && !location.search && matchMedia("(max-width: 39.99rem)").matches) location.replace("/feed/")`

/** The page uses the whole phone screen, also behind the rounded corners. */
export const viewport: Viewport = { viewportFit: "cover" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geist.variable} ${mono.variable}`}>
      <head>
        {/* Runs before anything is drawn, so a phone never shows the big page first. */}
        <script>{PHONE_START}</script>
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader />
          {children}
          <MobileNav />
        </ThemeProvider>
      </body>
    </html>
  )
}
