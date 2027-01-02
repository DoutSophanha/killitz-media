import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ClipPage } from "@/components/clip-page"
import { fill } from "@/lib/fill.mjs"
import { stories } from "@/lib/styles"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false
export const generateStaticParams = () => stories.map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const story = stories.find((s) => s.id === id)
  return story ? { title: `${story.title}, video prompt`, description: fill(story.idea, story.fields) } : {}
}

const upper = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export default async function StoryPage({ params }: Props) {
  const { id } = await params
  const story = stories.find((s) => s.id === id)
  if (!story) notFound()
  const { famous, learn, prompts } = story, edit = "edit" in prompts ? String(prompts.edit) : "", fact = "fact" in story ? String(story.fact) : ""
  return (
    <ClipPage
      id={id}
      title={story.title}
      text={fill(story.idea, story.fields)}
      tags={[story.group, story.kind]}
      added={story.added}
      facts={[
        ["Good for", upper(story.good)],
        [fact ? "The true story" : "The famous one", <a key="famous" href={famous.url} target="_blank" rel="noopener noreferrer" className="hover:text-primary underline underline-offset-4 transition-colors">{famous.what}</a>],
        ...(fact ? [["What really happened", fact] as [string, string]] : []),
        ["Why it works", story.why],
      ]}
      more={{
        kind: "story",
        title: story.title,
        fields: story.fields,
        prompts: [
          { name: "Video", where: "an AI video tool such as Veo, Kling, Runway or Seedance", text: prompts.video },
          { name: "First picture", where: "an AI picture tool", text: prompts.picture },
          { name: "Code", where: "an AI coding tool such as Claude Code, Codex or Cursor. Our own videos are made this way", text: prompts.code },
          ...(edit ? [{ name: "Edit my clips", where: "an AI coding tool such as Claude Code, Codex or Cursor, opened in the folder with your own clips", text: edit }] : []),
        ],
        learn,
        real: Boolean(fact),
        shots: story.shots.map(({ time, see }) => ({ name: time, text: fill(see, story.fields) })),
      }}
    />
  )
}
