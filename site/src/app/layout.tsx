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
  description: "Fifteen ad styles with a clear prompt and a real sample video. Copy one, paste it into your AI coding tool, and get a commercial. Free and open source.",
}

/** The page uses the whole phone screen, also behind the rounded corners. */
export const viewport: Viewport = { viewportFit: "cover" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${mono.variable}`}>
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
