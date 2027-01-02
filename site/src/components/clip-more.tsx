"use client"

import { PromptBuilder, type Prompt, type PromptField } from "@/components/prompt-builder"
import { Section, Steps } from "@/components/section"

type Step = { name: string; text: string; note?: string }
type Base = { title: string; fields: PromptField[]; prompts: Prompt[]; shots: Step[] }
/** Everything a clip page shows once it is open. It is plain data, so it can be encrypted. */
export type More = (Base & { kind: "story"; learn: string[]; real: boolean }) | (Base & { kind: "style"; seconds: string; ideas: Step[] })

export function ClipMore({ more }: { more: More }) {
  const { kind, title, fields, prompts, shots } = more, story = kind === "story"
  return (
    <>
      <Section id="prompt" title="Make this video" text={story ? "The prompt works as it is. Type in the boxes to make it yours. For the best result, make the first picture, then use it as the first frame of your video." : "Fill in your product, copy the prompt, and paste it into an AI coding tool that is open in your project folder. It shows you the story first, then draws, renders and checks the video."}>
        <PromptBuilder title={title} fields={fields} prompts={prompts} />
      </Section>
      {more.kind === "story" ? (
        <>
          <Section id="learn" title={more.real ? "What makes it work" : "What the famous one does"} text={more.real ? "Our clip is a short cartoon, not a record. Check the facts again before you make your own." : "We took the idea, not the pictures. Everything we show is our own."}>
            <ol className="grid gap-6 md:grid-cols-3">
              {more.learn.map((text, i) => (
                <li key={text} className="flex flex-col gap-2 border-t pt-4">
                  <span className="text-muted-foreground text-sm tabular-nums">{i + 1}</span>
                  <p className="leading-relaxed">{text}</p>
                </li>
              ))}
            </ol>
          </Section>
          <Section id="shots" title="Shot by shot"><Steps steps={shots} /></Section>
        </>
      ) : (
        <>
          <Section id="story" title={`What happens in ${more.seconds} seconds`}><Steps steps={shots} /></Section>
          <Section id="ideas" title="More ads in this style"><Steps steps={more.ideas} /></Section>
        </>
      )}
    </>
  )
}
