<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/02-white-studio.md, then run: npm run prompts -->

# White Studio

One object, a lot of empty space, and soft daylight.

[![A picture from the Olo sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Beauty & shopping |
| Good for | gadgets, furniture, skincare, anything you can hold |
| Skip it for | products with nothing to look at |
| The sample | Olo, a made-up small speaker |
| Learned from | Volkswagen "Think Small" (1959), a tiny car on an almost empty page. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "White Studio" style

**The style in one line:** One object, a lot of empty space, and soft daylight.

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

Quiet, honest and sure of itself. The product does not need to shout.

- **Start with too much empty space.** *Why: everyone else fills the screen. A small thing on an empty page is what people stop for.*
- **Say the plain truth.** If it is small, say "Small."
- One fact per scene, 1 to 3 words.

## 3. The look

| | |
|---|---|
| Background | Warm white, a little darker at the top: `#dedbd4` to `#f8f7f4` |
| Product | Its own real colors and materials |
| Words | `#171614`, Geist SemiBold, letter spacing -0.035em |
| One accent, taken from a part you can touch | `#ff6a1f` |

- The floor is invisible. You only see the soft shadow on it. *Why: with no floor line, the product seems to stand in endless space.*
- One large soft light from the upper left. No colored light.
- Show what it is made of: the weave of the cloth, the soft edge of the plastic.
- The top of the background must be a little darker than a white product, or its edge disappears.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Pure white `#ffffff` everywhere. It looks like a missing background
- Extra props such as plants, hands or tables
- Words on top of the product

## 4. The movement

- 120 beats per minute, but only the big moments land on a beat.
- There are four camera places: far away, close from above, low on the floor, and back. Between them, one smooth move of about 0.9 seconds. No cuts.
- While the camera rests, it still drifts a little.
- Parts move like real parts. A knob turns in steps, goes a little too far, and comes back.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.4 s | The product, tiny, in the middle of nothing | "[ONE HONEST WORD]." | A ticking, one or two notes |
| 2.4–5.6 s | The camera dives to it. The one part you touch moves, and something answers. | "One [PART]." | A click for each step, each one higher |
| 5.7–8.3 s | Low on the floor, the product looks huge. We see what it does. | "Big [RESULT]." | The beat starts for real |
| 8.3–12 s | The camera goes back. Two more colors slide in beside it. | "[NAME]", then "[SLOGAN]" | A bright chord that fades out |

**6 seconds:** tiny, dive, name.
**30 seconds:** after "One [PART]", show three uses, 5 seconds each, each from a new camera place.

## 6. The sound

Almost nothing until someone touches the product. Then every step adds one layer: first kick, then hat, then bass, then a simple tune on soft keys in E minor. End on E major. *Why: the change from minor to major feels like the sun coming in.*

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

- Use three.js. Turn a line around the middle (`LatheGeometry`) for round products.
- For the invisible floor, use a large plane with `ShadowMaterial`.
- Make cloth with a small repeating bump picture, not with a photo.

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

- [ ] At 1.5 seconds, at least 90% of the picture is empty
- [ ] The edge of the product is clear against the background in every scene
- [ ] The shadow is soft and always falls the same way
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

- **A water bottle** (Beauty & shopping): One bottle, one drop runs down it. "Cold." Then the sun crosses the whole scene. "Still cold."
- **A chair** (Home & services): Flat parts lie on the floor and stand up into a chair. "Four parts. No tools."
- **A face cream** (Beauty & shopping): A jar on white. The lid turns, one finger of cream. "Three ingredients."
