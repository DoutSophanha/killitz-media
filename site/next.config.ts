import type { NextConfig } from "next"

// Plain files in out/, so the site can live on any host.
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
}

export default config
