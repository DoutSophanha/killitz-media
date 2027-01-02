"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"

import { FollowLinks } from "@/components/follow-links"
import { CodeBlock, CodeBlockHeader, CodeBlockTitle } from "@/components/reui/code-block/code-block"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { fill } from "@/lib/fill.mjs"

export type PromptField = { slot: string; label: string; example: string }
/** `where` says what kind of tool the prompt is for. */
export type Prompt = { name: string; where: string; text: string }

/** Type a few words and the prompt fills itself in. Nothing leaves the page. */
export function PromptBuilder({ title, fields, prompts }: { title: string; fields: PromptField[]; prompts: Prompt[] }) {
  const [words, setWords] = useState<Record<string, string>>({}), [name, setName] = useState(prompts[0].name)
  const [told, setTold] = useState(""), [copied, setCopied] = useState(false), wait = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(wait.current), [])
  const prompt = prompts.find((p) => p.name === name) ?? prompts[0]
  // A style prompt has [BRACKETS] that stay until you fill them in. A story prompt has {SLOTS} with an example in them.
  const text = fields.reduce((all, { slot }) => (words[slot]?.trim() ? all.replaceAll(`[${slot}]`, () => words[slot].trim()) : all), fill(prompt.text, fields, words))
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setTold("Copied")
      setCopied(true)
    } catch {
      setTold("Your browser blocked copying. Select the text and copy it.")
    }
    clearTimeout(wait.current)
    wait.current = setTimeout(() => setTold(""), 4000)
  }
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
      <FieldGroup className="max-lg:order-last">
        {fields.map(({ slot, label, example }) => (
          <Field key={slot}>
            <FieldLabel htmlFor={`word-${slot}`}>{label}</FieldLabel>
            <Input id={`word-${slot}`} placeholder={example} value={words[slot] ?? ""} onChange={(e) => setWords({ ...words, [slot]: e.target.value })} />
          </Field>
        ))}
      </FieldGroup>
      <div className="flex min-w-0 flex-col gap-4">
        {prompts.length > 1 && (
          <Tabs value={name} onValueChange={(value) => setName(String(value))}>
            <TabsList aria-label="Kind of prompt" className="pointer-coarse:group-data-horizontal/tabs:h-10">
              {prompts.map((p) => <TabsTrigger key={p.name} value={p.name}>{p.name}</TabsTrigger>)}
            </TabsList>
          </Tabs>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p aria-live="polite" className="text-muted-foreground max-w-md text-sm">{told === "Copied" ? `Copied. Now paste it into ${prompt.where}.` : told || `For ${prompt.where}.`}</p>
          <Button type="button" size="lg" onClick={copy}>
            {told === "Copied" ? <Check aria-hidden /> : <Copy aria-hidden />} {told === "Copied" ? "Copied" : "Copy the prompt"}
          </Button>
        </div>
        <CodeBlock code={text} language="markdown" highlight={false} defaultWrap maxLines={24} label={`The ${title} prompt`}>
          <CodeBlockHeader>
            <CodeBlockTitle>{title}</CodeBlockTitle>
          </CodeBlockHeader>
        </CodeBlock>
        {copied && (
          <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-4">
            <p className="text-sm">Happy with it? Follow along for the next ones.</p>
            <FollowLinks code={false} />
          </div>
        )}
      </div>
    </div>
  )
}
