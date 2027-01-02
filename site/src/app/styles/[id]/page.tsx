import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ClipPage } from "@/components/clip-page"
import { styles } from "@/lib/styles"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false
export const generateStaticParams = () => styles.map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const style = styles.find((s) => s.id === id)
  return style ? { title: `${style.name} ad prompt`, description: style.line } : {}
}

const FIELDS = [
  { slot: "NAME", label: "Product name", example: "Shelf" },
  { slot: "WHAT IT DOES", label: "What it does", example: "Lockers where you pick up library books at night" },
  { slot: "CUSTOMER", label: "Who it is for", example: "People who work all day" },
  { slot: "ONE THING", label: "The one thing to remember", example: "The library is open when you are" },
  { slot: "SLOGAN", label: "Slogan", example: "Books after dark." },
]
const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export default async function StylePage({ params }: Props) {
  const { id } = await params
  const style = styles.find((s) => s.id === id)
  if (!style) notFound()
  return (
    <ClipPage id={id} title={style.name} text={style.line} tags={style.categories} added={style.added} facts={[["Good for", upper(style.good)], ["Skip it for", upper(style.skip)], ["The sample", `${style.sample}, ${style.about}`], ["Learned from", upper(style.learned)]]} more={{
      kind: "style",
      title: style.name,
      fields: FIELDS,
      prompts: [{ name: "Code", where: "an AI coding tool such as Claude Code, Codex or Cursor", text: style.prompt }],
      seconds: style.seconds,
      shots: style.story.map(({ time, see }) => ({ name: time, text: see.replace(/`|\*\*/g, "") })),
      ideas: style.ideas.map(({ title, category, text }) => ({ name: title, note: category, text })),
    }} />
  )
}
