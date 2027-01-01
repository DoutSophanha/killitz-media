"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

import { CodeBlock, CodeBlockHeader, CodeBlockTitle } from "@/components/reui/code-block/code-block"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const FIELDS = [
  { slot: "NAME", label: "Product name", example: "Shelf" },
  { slot: "WHAT IT DOES", label: "What it does", example: "Lockers where you pick up library books at night" },
  { slot: "CUSTOMER", label: "Who it is for", example: "People who work all day" },
  { slot: "ONE THING", label: "The one thing to remember", example: "The library is open when you are" },
  { slot: "SLOGAN", label: "Slogan", example: "Books after dark." },
]

/** Type a few facts and the prompt fills itself in. Nothing leaves the page. */
export function PromptBuilder({ prompt, name }: { prompt: string; name: string }) {
  const [facts, setFacts] = useState<Record<string, string>>({})
  const [told, setTold] = useState("")
  const text = FIELDS.reduce((all, { slot }) => (facts[slot]?.trim() ? all.replaceAll(`[${slot}]`, () => facts[slot].trim()) : all), prompt)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setTold("Copied")
    } catch {
      setTold("Your browser blocked copying. Select the text and copy it.")
    }
    setTimeout(() => setTold(""), 4000)
  }
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <FieldGroup>
        {FIELDS.map(({ slot, label, example }) => (
          <Field key={slot}>
            <FieldLabel htmlFor={`fact-${slot}`}>{label}</FieldLabel>
            <Input id={`fact-${slot}`} placeholder={example} value={facts[slot] ?? ""} onChange={(e) => setFacts({ ...facts, [slot]: e.target.value })} />
          </Field>
        ))}
        <div className="flex flex-col gap-2">
          <Button type="button" size="lg" onClick={copy}>
            {told === "Copied" ? <Check aria-hidden /> : <Copy aria-hidden />} {told === "Copied" ? "Copied" : "Copy the prompt"}
          </Button>
          <p aria-live="polite" className="text-muted-foreground min-h-4 text-xs">{told === "Copied" ? "Now paste it into your AI coding tool." : told}</p>
        </div>
      </FieldGroup>
      <CodeBlock code={text} language="markdown" highlight={false} defaultWrap maxLines={26} label={`The ${name} prompt`}>
        <CodeBlockHeader>
          <CodeBlockTitle>{name} prompt</CodeBlockTitle>
        </CodeBlockHeader>
      </CodeBlock>
    </div>
  )
}
