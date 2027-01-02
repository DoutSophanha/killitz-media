import type { ReactNode } from "react"

/** One part of a page, with its title. */
export function Section({ id, title, text, children }: { id: string; title: string; text?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight">{title}</h2>
        {text && <p className="text-muted-foreground max-w-2xl">{text}</p>}
      </div>
      {children}
    </section>
  )
}

/** A row of short texts, such as the shots of a film. */
export function Steps({ steps }: { steps: { name: string; text: string; note?: string }[] }) {
  return (
    <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map(({ name, text, note }) => (
        <li key={name} className="flex flex-col gap-2 border-t pt-4">
          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-medium tabular-nums">{name}</h3>
            {note && <p className="text-muted-foreground text-xs">{note}</p>}
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{text}</p>
        </li>
      ))}
    </ol>
  )
}
