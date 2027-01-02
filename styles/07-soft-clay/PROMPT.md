<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/07-soft-clay.md, then run: npm run prompts -->

# Soft Clay

A small handmade world with soft light and fingerprints.

[![A picture from the Nook sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Finance, Home & services |
| Length | 12 seconds |
| Good for | insurance, banks, health, families, anything that sounds boring or scary |
| Skip it for | luxury, sport |
| The sample | Nook, made-up home insurance |
| Learned from | Chipotle "Back to the Start" (2011), a big subject told with small handmade models. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Soft Clay" style

**The style in one line:** A small handmade world with soft light and fingerprints.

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

Kind, funny and safe. A serious thing made small enough to hold.

- **Tell it like a story for a five-year-old.** Something is fine, something goes wrong, something helps.
- **The product is the helper, not the hero.** *Why: people like the house. Then they like who protects it.*
- One to three words per scene. Sounds are welcome: "Uh-oh."

## 3. The look

| | |
|---|---|
| Good day | Background `#ffd9c4` to `#ffb9a3` |
| Bad day | Background `#9fb0c9` to `#7787a6` |
| Good day again | Background `#ffe3b8` to `#ffc08f` |
| Clay | Cream `#fff0dc`, coral `#ff7c5c`, mint `#8fd3a8`, violet `#8b6cf0`, yellow `#ffc845` |
| Words | `#3b2a4a` on light, white on blue. Geist Bold |

- Every shape is round and a little uneven. No straight edges. Fingerprints you only see up close.
- The whole world stands on one small round island in the middle of a plain color.
- One large warm light, soft shadows, no shine.
- **The background color tells the mood.** *Why: you understand the story before you read a word.*

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Faces on everything
- Real disasters. Keep it small and a bit silly
- Promises that the product does not make

## 4. The movement

- 100 beats per minute.
- **The clay moves 15 times a second. The camera moves smoothly.** *Why: this small difference is what makes it look handmade.*
- Things pop up with a squash: wide and low, then tall, then right.
- The camera walks slowly around the island the whole time.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.3 s | The thing people love pops up on its island. Trees follow. | "[THE GOOD THING]." ("Home.") | Small pops, a wooden tune |
| 2.3–5.4 s | Something bad comes. The color turns cold, and it shakes a little. | "Uh-oh." | One thunder, the tune turns sad |
| 5.4–8 s | The helper opens over it. The bad thing can't get in. | "[THE HELP]." ("Covered.") | One big pop, the tune is back |
| 8–12 s | The cold leaves, the sun comes up, the camera goes back | "[NAME]", then "[SLOGAN]" | Bells going up, a warm end |

**6 seconds:** the bad thing, the helper, the name.
**30 seconds:** three bad things, each a little sillier, and the same helper each time.

## 6. The sound

A toy band in C major: wooden notes, finger snaps, a soft bass, a small bell. When the bad thing comes, go to F minor and take the bass away. Give every pop on screen its own pop.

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

- Use three.js. Start from simple round shapes and push their points in and out a little with slow waves.
- Round time down for the poses only: `floor(t * 15) / 15`. Use the real time for the camera and the captions.
- Use one bump picture with fingerprints and small dents on everything.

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

- [ ] Without the words, you can still tell good, bad and good again
- [ ] Nothing looks like plastic. Lower the shine if it does
- [ ] Nobody gets hurt in the story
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

- **A dentist** (Health & fitness): A white clay tooth, a tiny sugar monster, a big soft brush. "Twice a year."
- **A savings app** (Finance): A seed in a pot, rain of small coins, a tree too big for the picture. "Small things grow."
- **A school bus app** (Education & culture): A small bus goes around the island and stops at every door. "Two minutes away."
