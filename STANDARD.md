# The Killitz Media standard

Every prompt here has the same ten parts in the same order. So once you know one, you know them all, and you can compare them.

| Part | What it does | Why it is there |
|---|---|---|
| 1. My product | One table to fill in | The AI can't guess what is true about your product |
| 2. The feeling | What people should feel, and the one idea | Every later choice is measured against it |
| 3. The look | Exact colors, font, light, and what to stay away from | "Make it modern" gives every AI the same picture |
| 4. The movement | Speed, beat, how things arrive and leave | Movement is half of the style |
| 5. The story | 12 seconds in a table: time, picture, words, sound. Also 6 and 30 seconds | You can say yes or no to a table before anything is built |
| 6. The sound | Mood, chords, and which sound belongs to which picture | Sound added at the end feels added at the end |
| 7. The build | How to draw, render and mix | The same picture every time, in both sizes |
| 8. Work in this order | Six steps, with one stop for your OK | Mistakes are cheap in a table and expensive in a video |
| 9. Check | A list the AI must go through | "Looks good" is not a check |
| 10. Tell me what you chose | A list of choices that were not in the prompt | You can change what you don't like |

## Rules for a good prompt

1. **Use numbers, not feelings, for the how.** "0.3 seconds, starts 16% too big" and not "snappy".
2. **Say why.** A rule with a reason still works when the product is different.
3. **Say what to stay away from.** At least three things, and they must be real habits of AI tools.
4. **One idea per scene.** One to seven words on screen.
5. **Only true claims.** The prompt must tell the AI not to invent numbers, reviews, customers or features.
6. **Ask first.** The AI asks before it downloads, installs or renders the whole video.
7. **Write for someone who never made a video.** Short sentences, everyday words.
8. **Never name a brand to copy.** Describe the technique. Say where you learned it in [INSPIRATION.md](INSPIRATION.md).

## Rules for a good sample

1. 12 seconds, 60 frames per second, 1920×1080 and 1080×1920.
2. Every picture is a function of time. The same code always gives the same video.
3. Vertical has its own layout. Words stay out of the top 12% and the bottom 20%.
4. Music made in code, at about -14 LUFS, with the peak under -1 dB in the finished file.
5. No real brands, people or customer names, unless they are yours.
6. It follows its own prompt. If the sample and the prompt disagree, one of them is wrong.

`npm run prompts -- --check` checks the parts and the files.

## Where the ideas come from

- The structure grew out of the prompt we use for the Killitz commercials.
- Saying the why next to every rule comes from [Agents with Taste](https://aiforui.dev/agents-with-taste) by Emil Kowalski.
- Part 10 was inspired by a prompt from [Thariq](https://x.com/trq212/status/2136923689232855137), and "take away one thing" by prompts from [Vox](https://x.com/Voxyz_ai/status/2113254050170843418) and [Luke Wroblewski](https://x.com/LukeW/status/2122490348337565697). We found them on [aiforui.dev/prompts](https://aiforui.dev/prompts). The words here are our own.
- "Stay away from" lists are a habit of [Impeccable](https://github.com/pbakaus/impeccable), which finds the signs of AI design.
