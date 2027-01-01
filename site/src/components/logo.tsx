import logo from "./logo.json"

/** The real Killitz Media logo, read from brand/logo. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox={logo.viewBox} role="img" aria-label="Killitz Media" className={className}>
      <path className="fill-primary" transform={logo.move} d={logo.mark} />
      <g fill="currentColor" transform={logo.words[0].place}>
        <path d={logo.words[0].d} />
        <path transform={logo.words[1].place} d={logo.words[1].d} />
      </g>
    </svg>
  )
}
