<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/04-swiss-grid.md, then run: npm run prompts -->

# Swiss Grid

Flat color, a strict grid, and one shape that means everything.

[![A picture from the Linje sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Travel & transport |
| Good for | travel, banks, events, museums, serious apps |
| Skip it for | soft and cozy brands |
| The sample | Linje, a made-up night train |
| Learned from | Apple's iPod silhouettes (2003), dark shapes on flat bright color that you know in half a second. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Swiss Grid" style

**The style in one line:** Flat color, a strict grid, and one shape that means everything.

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

Exact, calm and clever. Like a good train station sign.

- **One shape plays every part.** It starts as one thing and becomes another thing from my product's world. In the sample, a circle is the moon and then the sun. *Why: people enjoy finding the trick, and they remember it.*
- Say facts: times, places, numbers that are real.
- Nothing is there for decoration.

## 3. The look

| | |
|---|---|
| Night | `#121212` |
| Paper | `#f3f0e8` |
| One strong color | `#e8311f` |
| Font | Geist or another clean sans serif, 600 to 700, tight, **always left aligned** |

- Three flat colors. No shadows, no gradients, no textures.
- Use an edge of 5% of the width. Small words start at the top left. The big number sits at the bottom left. They stay there until the last card, where the name takes the place of the number and the slogan goes under it. *Why: when the grid stays still, every change is easy to see.*
- One very large thing and one small thing. Nothing in between.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Centered text
- Round corners, soft shadows
- A second clever shape

## 4. The movement

- 120 beats per minute. Movement is straight: left, right, up, down. No turning, no bouncing.
- Scenes change with one clean wipe on the beat.
- Numbers roll like an old station clock. All digits have the same width, so nothing jumps.
- The big shape moves slowly through the whole ad. Something else crosses it fast.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–3 s | Night. The shape and a big number. | "[THE START]." ("Fall asleep in Berlin.") | A low hit, a steady ta-dum |
| 3–6 s | A bar crosses the picture. The number runs. | "We [DO THE WORK]." ("We drive.") | The rhythm gets fuller |
| 6–9 s | The picture turns to paper. The same shape now means something new. | "[THE RESULT]." ("Wake up in Vienna.") | A bright chord, a bell |
| 9–12 s | The strong color fills everything. The name, one line under it. | "[NAME]", then "[SLOGAN]" | One deep hit, one long chord |

**6 seconds:** start, result, name.
**30 seconds:** five stops on the way, each with its own place for the same shape.

## 6. The sound

Dry and regular, like wheels on rails: two close hits, a pause, two close hits. A plucked low note. When the shape changes its meaning, open up to A major. Use one bell for the moment the shape changes.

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

- Canvas 2D is enough. Put the grid in one place in the code and let everything use it.
- Draw the numbers one digit at a time in cells of the same width.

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

- [ ] Every left edge is on the same line
- [ ] There are never more than three flat colors in one picture, apart from soft edges and motion blur
- [ ] Times, places and numbers are true, or clearly only an example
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

- **A bank** (Finance): A circle is a coin, then a wheel, then the sun over a beach. "Save. Move. Arrive."
- **A museum** (Education & culture): A square is a door, a painting, a window. "Open until nine."
- **A delivery company** (Travel & transport): A line runs from edge to edge and a dot moves on it. "Left at 8. There at 10."
