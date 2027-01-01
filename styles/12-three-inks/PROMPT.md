<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/12-three-inks.md, then run: npm run prompts -->

# Three Inks

A poster printed in three colors that slowly grows up in front of you.

[![A picture from the Inchling sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Education & culture |
| Good for | schools, books, museums, festivals, children, coffee, local shops |
| Skip it for | luxury, medicine, screens with small details |
| The sample | Inchling, a made-up children's library |
| Learned from | Extra Gum "Origami" (2013): one small thing, kept over the years, shows how a child grows. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Three Inks" style

**The style in one line:** A poster printed in three colors that slowly grows up in front of you.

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

Friendly, honest and a little imperfect, like a poster from a small print shop.

- **Show years in seconds.** The same place, the same person, a bigger number.
- One thing grows together with the person. *Why: two things that grow side by side say "because of this" without a word.*
- The ending is the start again, with someone new.

## 3. The look

| | |
|---|---|
| Paper | `#f7f0e1` |
| Ink 1 | Blue `#2449c8` |
| Ink 2 | Coral red `#ff5a4e` |
| Ink 3 | Yellow `#ffc928` |
| Words | Dark blue `#1d2f86` |
| Font | A heavy, simple sans such as Geist Bold |

- **Only three inks, and they mix.** Blue over yellow makes dark green, red over blue makes a dark plum. Draw everything in "multiply" mode. *Why: the mixed colors are what makes it look printed.*
- Each ink sits a few pixels out of place.
- Small white spots where the ink did not reach the paper.
- For a lighter color, use dots of the same ink. Never a fourth color.
- No outlines. Shapes only.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Gradients, soft shadows and glow
- Black. Use the dark blue
- A camera that moves
- So much dirt that it looks broken

## 4. The movement

- 110 beats per minute, light steps.
- **The camera never moves.** *Why: when the place stays the same, people see the time.*
- Things land: a book drops, squashes a tiny bit and is still.
- The person jumps, and is taller when they come down.
- Big numbers slide up behind a straight edge, like paper in a press.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2 s | A small [PERSON] next to a small pile of [THE PRODUCT]. A pencil line shows they are equally tall. | "Age [4]" | A toy piano, a walking bass |
| 2–3.8 s | More pieces land. The person jumps and is taller. | "Age [7]" | Wooden knocks, the tune goes one step higher |
| 3.8–5.5 s | Again, and the person has changed a little | "Age [12]" | One step higher |
| 5.5–7 s | As tall as they will get, with a bag. They wave. | "Age [18]" | The highest step |
| 7–8 s | They walk away. The tall pile stays. | | Almost silence, small steps |
| 8–12 s | A new small person comes and looks up at the pile | "[NAME]", then "[SLOGAN]" ("Grow a book taller.") | The tune begins again, warmer |

**6 seconds:** two ages and the new small person.
**30 seconds:** eight ages, and one small story in the window for each.

## 6. The sound

A toy piano or plucked notes in C major, a walking bass, finger snaps. Each age moves the tune up one step, so you can hear the growing. Every piece that lands makes a wooden knock. No big drums.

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

- Canvas 2D, with `globalCompositeOperation = "multiply"` for everything that is ink.
- One function draws a shape in one ink and moves it by that ink's small mistake. Use it for every shape.
- Draw the person from numbers: how tall, how big the head is, which ink the shirt has. Children have big heads, adults have small ones.
- Make the paper spots once and lay them over the finished picture.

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

- [ ] You can count exactly three inks, and every other color is a mix
- [ ] The person and the pile have the same height at each age
- [ ] The floor, the pile and the window never move
- [ ] The words are easy to read over the print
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

- **A bakery** (Food & drink): The same counter in 1994, 2004 and 2024. The bread gets better, the baker gets grey hair. "Same oven. More practice."
- **A savings account** (Finance): A jar and a child grow together until the jar becomes a door key. "It started with a coin."
- **A bicycle shop** (Travel & transport): One small bicycle, then a bigger one, then two next to each other. "Room to grow."
