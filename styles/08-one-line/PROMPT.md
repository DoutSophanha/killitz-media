<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/08-one-line.md, then run: npm run prompts -->

# One Line

A single line that never lifts draws the whole story.

[![A picture from the Pedal sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Food & drink |
| Good for | services, delivery, education, charities, how something works |
| Skip it for | products where the look is the point |
| The sample | Pedal, made-up coffee by bike |
| Learned from | UPS "Whiteboard" (2007), one person and one marker, explaining a big service. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "One Line" style

**The style in one line:** A single line that never lifts draws the whole story.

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

Light, clever and human. Like someone explains it to you on a napkin.

- **The line never breaks.** It goes from the first thing to the last. *Why: people follow it with their eyes and want to know where it ends.*
- **The order of the drawing is the story.** Where it starts, how it travels, where it arrives.
- Draw only what you need to know the thing. A bike is two circles and a frame.

## 3. The look

| | |
|---|---|
| Paper | `#faf6ee` |
| Line | `#17202b`, the same width everywhere, round ends |
| One spot of color | `#ff5436` |
| Words | The same dark color as the line, Geist SemiBold |

- At most one flat spot of color for each thing, placed a little off the line, like a cheap print. *Why: it says what matters in the drawing.*
- No fills, no shadows, no second line width.
- A small dot of color shows where the pen is.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- A drawn hand with a pen. Everyone has seen it
- Small details. If it needs more than 30 points, make it simpler
- Two colors

## 4. The movement

- 110 beats per minute.
- The pen slows down in corners and runs on straight parts. *Why: a real hand does that.*
- The camera follows the pen, a little behind it. At the end it goes back and shows the whole drawing.
- Finished things move a little: the wheel turns, the steam waves.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.5 s | The line comes in and draws the first thing | "[WHAT IT IS]." ("Fresh coffee.") | A plucked bass, a pen on paper |
| 2.5–5.2 s | It runs on and becomes the way it travels | "[HOW IT MOVES]." ("On a bike.") | Brushes, a light walk |
| 5.2–8 s | Over a hill, then the place where it arrives | "At your [PLACE]." ("At your door.") | The tune climbs with the hill |
| 8–12 s | The camera goes back: it was one line all the time | "[NAME]", then "[SLOGAN]" | A wide chord, one bell |

**6 seconds:** start with the whole drawing half done. Finish it, then the name.
**30 seconds:** six things on one line. Go back to the whole drawing once in the middle.

## 6. The sound

A light walk in C major: plucked bass, brushes, one small tune. When the line goes up, the tune goes up. Add a very quiet pen sound while it draws.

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

- Canvas 2D is enough. Build the whole drawing as **one list of points**, and show the first part of it at time `t`.
- Measure the real length of the line, so the speed of the pen is under your control.
- Plan the path before you draw: some parts must be drawn twice to get to the next one. Make sure the two lines lie exactly on each other.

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

- [ ] The line really never breaks, from the first frame to the last
- [ ] A stranger can name every drawing in one second
- [ ] No caption sits on the line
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

- **A language school** (Education & culture): The line writes "hola", and the last letter becomes a road, a table, two people. "Start with one word."
- **A water charity** (Charity): The line is a long road with a bucket. Then it is a short one, from a well. "4 hours. Now 4 minutes." Use only real numbers.
- **A moving company** (Home & services): The line draws a flat, packs itself into a box, rolls away and unfolds as the same flat. "Same home. New street."
