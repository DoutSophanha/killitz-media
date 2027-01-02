<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/19-flow-wires.md, then run: npm run prompts -->

# Flow Wires

Small blocks, one cable, and a light that runs through all of them.

[![A picture from the Threadle sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | automation, integrations, APIs, AI agents, payments, logistics |
| Skip it for | products with only one step |
| The sample | Threadle, a made-up tool that connects your apps |
| Learned from | ComfyUI's launch post for its Comfy API on X (2026): blocks and wires show in one picture how the work moves. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Flow Wires" style

**The style in one line:** Small blocks, one cable, and a light that runs through all of them.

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

Clever, smooth and very satisfying. Like the first domino that falls.

- **One plug starts everything.** The person does one thing. The rest runs alone.
- Follow the light. *Why: people can't look at five things, but they can follow one.*
- The steps come from one real day: an order, a bill, a message.

## 3. The look

| | |
|---|---|
| Background | `#e9e6df`, like paper, with small dots |
| Blocks | `#fffdf8`, round corners, a soft shadow |
| Words and sleeping cables | `#1d1b18` |
| Each step has a color | `#ff4b2e`, `#2f6bff`, `#f5b81f`, `#17a56b`, `#8b5cf6` |
| Font | Geist SemiBold |

- **Cables are thick and soft.** They hang a little, like real ones.
- A block shows one picture, one name and "Done". Nothing else.
- The color comes only after the light was there. Before that everything is black and white.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Logos of other companies, unless I have the right to show them
- Straight lines with arrows, like in a school book
- More than five blocks
- Glowing blue lines on black

## 4. The movement

- 116 beats per minute. The light reaches a new block on the beat.
- The cable swings once when it is plugged in. Then it is calm.
- The camera follows the light, a little late, like a person who runs behind it.
- At the end the camera flies back, and we see many of these lines at work.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.5 s | Two blocks. A hand pulls a cable from one to the other. | "Plug it in once." | Two notes, and a cable that stretches |
| 2.5–3.3 s | Click. It fits. The cable swings. | | One loud click |
| 3.3–6.1 s | A light runs. Each block does its job and gets its color. | The steps ("New order, Invoice, Stock, Message, Report"), each with "Done" | One higher note for every block |
| 6.1–8.2 s | The camera goes far back. Many lines are running. | "It runs by itself." | The full song |
| 8.2–12 s | One cable comes in, and the name hangs on it | "[NAME]", then "[WHAT IT CONNECTS]" ("Your apps, on one wire.") | A soft landing |

**6 seconds:** plug, light, name.
**30 seconds:** one cable falls out. A hand puts it back, and we see what it saves.

## 6. The sound

Bright and clean in D: one plucked note for every block, always going up. The click of the plug is the loudest sound in the ad.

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

- Canvas 2D. A cable is one curve between two points, with two helper points that hang lower.
- To color a part of the cable, draw the curve only up to the place of the light.
- Write the blocks as a list with name, color and place. Wide videos go to the right, phone videos go down.
- On a phone, cables leave at the bottom of a block and arrive at the top of the next one.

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

- [ ] Every cable ends exactly in a plug, in both sizes
- [ ] The light is always inside the picture
- [ ] Each step is something my product really does
- [ ] The words never touch a block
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

- **A parcel service** (Travel & transport): The cable is a street. The light is a small van, and each block is a door. "Ring."
- **A coffee farm** (Food & drink): Bean, roast, cup, smile. The cable is steam. "Four stops to you."
- **A lamp maker** (Home & services): One cable runs through a whole house and wakes up each room. "Good evening."
