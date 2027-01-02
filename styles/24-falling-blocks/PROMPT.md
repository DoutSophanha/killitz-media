<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/24-falling-blocks.md, then run: npm run prompts -->

# Falling Blocks

A full calendar behaves like a puzzle game, and one click makes room.

[![A picture from the Gapp sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | calendars, planning, project tools, storage, moving, booking |
| Skip it for | serious products like hospitals or law |
| The sample | Gapp, a made-up calendar that finds free time |
| Learned from | our own earlier game ads: turn a small daily problem into a game that everybody understands. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Falling Blocks" style

**The style in one line:** A full calendar behaves like a puzzle game, and one click makes room.

You are the director, designer, animator and composer. Make a short commercial for my product, drawn completely in code. No stock video, no templates, no AI-generated footage, no downloaded music.

## 1. My product

| | |
|---|---|
| Name | [NAME] |
| What it does, in one short sentence | [WHAT IT DOES] |
| Who it is for | [CUSTOMER] |
| The problem they have today | [PROBLEM] |
| The one thing to remember | [ONE THING] |
| Up to 3 more things that are true | [FACT 1], [FACT 2], [FACT 3] |
| Slogan, 2 to 6 words | [SLOGAN] |
| Last words | [GET NAME / COMING SOON / YOUR WEBSITE] |
| Logo file | [PATH TO THE SVG] |
| Main color and font | [#HEX AND FONT, OR "USE MY PROJECT'S", OR "USE THE STYLE'S"] |
| Length | [6 / 12 / 30 SECONDS] |
| Sizes | 16:9 (1920×1080) and 9:16 (1080×1920) |
| Voice | [NONE / I RECORD IT MYSELF / AI VOICE] |
| Never show | [FOR EXAMPLE: PRICES] |

Read my project first: the README, the real screens, the logo and the colors. **Every claim in the ad must be true and come from there or from this table.** Don't invent numbers, reviews, customers or features. An example, such as a time on a clock, is fine when it promises nothing. If something you need is missing, ask me before you start.

## 2. The feeling

Playful, then too much, then wonderful. The best moment is the empty space.

- **Too many things fall, and we can't stop them.** Everybody knows this week.
- The block names are the jokes: "Sync about the sync".
- One click, and there is room. Let the free space stay. *Why: people buy the empty part, not the blocks.*

## 3. The look

| | |
|---|---|
| Background | `#ff4f3f` |
| The calendar | `#fffaf3`, one big round card |
| Blocks | `#4a74ff`, `#ffc63a`, `#ff9ec4`, `#9a7bff`, `#3ecf8e` |
| Words on blocks | `#2b1210` |
| Free time | `#3ecf8e` with moving stripes |
| Font | Geist SemiBold |

- **The blocks have sizes that fit together.** At the worst moment the card is completely full.
- Flat colors, a darker edge on the left, no shine.
- Free time is the only thing that is a full column high.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- The name, music, colors or block shapes of a famous puzzle game
- Points, levels and "Game over"
- Blocks that turn in the air
- Real names of people in the meetings

## 4. The movement

- 132 beats per minute. A block lands on every half beat, then faster.
- Blocks fall in small steps and stop hard. The whole card shakes when it is full.
- After the click, rows flash white and disappear, from the bottom to the top.
- What is left falls down softly. Then the free day grows from the floor.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.2 s | The first meetings fall into an empty week | "Your week." | A wooden "tock" for each block |
| 2.2–4.2 s | Faster and faster, until nothing fits | "Full again." | The tune gets higher |
| 4.2–5 s | The card shakes. A hand finds one button. | "[WHAT IT DOES]" ("Find a gap") | One nervous note |
| 5–6.4 s | Rows disappear, and the rest moves together | | A click, then bells going up |
| 6.4–8.3 s | One whole day is free | "Friday is yours." | The tune again, relaxed |
| 8.3–12 s | Six blocks build the sign | "[NAME]", then "[THE PROMISE]" ("Finds the free time in your week.") | One last "tock" |

**6 seconds:** full, click, free.
**30 seconds:** we see what happens on the free Friday.

## 6. The sound

A bouncy game tune in A minor with square notes, and wood for every block. **Write your own tune.** After the click it changes to A major and gets half as busy.

## 7. The build

- **Every picture is a function of time.** `draw(t)` always gives the same picture for the same `t`. No clocks, no `Math.random()`, nothing left over from the frame before. *Why: you can jump to any moment, check it, and render it again exactly.*
- Use one web page with Canvas 2D or three.js. Open it in headless Chrome, ask for each frame at 60 frames per second, and send the frames to `ffmpeg`.
- **Real motion blur:** draw each frame as the average of 8 moments inside it, and 16 or more when something fast crosses the screen. Spread them over half the time between two frames. Average in linear light, not in sRGB. *Why: fast things look filmed, not like a slideshow.*
- **Vertical is its own layout, not a crop.** Same story and timing, but its own camera distance and bigger captions. Keep words out of the top 12% and the bottom 20%, where apps put their buttons.
- Captions come in word by word, about 0.075 seconds apart, and rise out of a small blur. Keep each one still long enough to read it twice. Never show two sentences at once.
- Write the music in code with `OfflineAudioContext`: oscillators, noise and filters only. Set it to about -14 LUFS, with the peak under -1 dB in the finished file. You may use a limiter to get there.
- Save H.264, `yuv420p`, up to 9 Mbit/s (flat colors need much less), with `+faststart`.
- **Ask me before you download or install anything,** and tell me what it is and how big it is.

**For this style**

- Canvas 2D. A grid with 5 days and 8 rows. Each block: day, row, height, width, color, words.
- Write the list so that every block lands on something. Check that the full grid has no hole.
- Say which blocks stay and where they go. All others disappear.
- Shake only the card, never the words below it.

**Only if I want a voice**

- Write how people talk. At most 2 words for each second. The longest pause comes right before the name.
- My own recording is best. For an AI voice, send me two versions to choose from, and never copy a real person's voice without their permission.
- Find the time of every word with a speech checker such as Whisper, then move the pictures to the words. Never stretch the voice to fit the picture.
- Keep the music quieter while the voice speaks. The captions use the same words, so the ad also works with the sound off.

## 8. Work in this order

1. Read my project. Show me the story as a table: time, picture, words, sound. **Wait for my OK.**
2. Draw still pictures of the 6 most important moments, in both sizes. **Look at them yourself** and fix what is wrong before you render anything.
3. Write the music.
4. Render both sizes.
5. Check the finished files with the list below. Look at pictures taken from the real video, not from the page.
6. Send me the videos, and say honestly what you did and did not check.

## 9. Check before you say it is done

- [ ] No block lies on another one, before and after the click
- [ ] You can read at least four block names
- [ ] The button is clearly the brightest or darkest thing
- [ ] My product can really do this
- [ ] With the sound off, a stranger understands what the product does
- [ ] The first 2 seconds make you want to see the next 2, and the first picture is not black or empty
- [ ] Nothing is cut off at the edges, in both sizes
- [ ] No words overlap, and no words sit on something busy
- [ ] No black or frozen parts by accident (`blackdetect` and `freezedetect` in ffmpeg). A still end card is fine. Tell me about anything else it finds
- [ ] Size, length and 60 frames per second are right
- [ ] The sound peak is under -1 dB in the finished file
- [ ] The logo is my real one, not a redrawn one
- [ ] Every claim is true, and nothing from "Never show" appears
- [ ] Take away one thing from every scene. If the scene still works, leave it out

## 10. Tell me what you chose

While you work, keep a list of every design choice that was not in this prompt. At the end, show me the list: what you chose, what else you thought about, and why. Then I can change the ones I don't like.
````

## More ads in this style

Three ideas to show how far the style can go. The brands and lines are made up.

- **A moving company** (Home & services): Sofa, fridge, piano and a cactus fall into a van and fit exactly. The cactus gets the front seat. "It fits."
- **A lunch box brand** (Food & drink): Carrots, rice and eggs fall from the sky into a small box. Click. "Lunch, solved."
- **A school** (Education & culture): Letters fall until they make a word. A child reads it out loud. "Level one."
