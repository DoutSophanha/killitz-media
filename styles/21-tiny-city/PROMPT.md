<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/21-tiny-city.md, then run: npm run prompts -->

# Tiny City

The software is a small toy city, and every feature is a building.

[![A picture from the Blockwell sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | shop systems, platforms, banks, maps, real estate, anything with many parts |
| Skip it for | very small products with one feature |
| The sample | Blockwell, a made-up system for shops |
| Learned from | our own earlier 3D map ad: a small model of a place explains a big system in seconds. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Tiny City" style

**The style in one line:** The software is a small toy city, and every feature is a building.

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

Warm, playful and proud. Like a child who built something big.

- **You build it in front of us.** First one shop on an empty floor. At the end a whole city.
- Each building is one thing my product does. *Why: people forget features, but they remember places.*
- The line under it is an order, in two or three words.

## 3. The look

| | |
|---|---|
| Floor and sky | `#ffd9c0`, one color with no line between them |
| Main building | `#fff6ea` with a roof in `#2f55ff` |
| Other colors | `#ff5f45`, `#ffc12e`, `#62cfa8`, `#a594ff` |
| Words | `#2a1a3e` |
| Material | Smooth painted wood, round edges, no shine |
| Font | Geist SemiBold |

- **Everything looks like a toy you could hold.** Few details, but the right ones: a striped roof, boxes at the door, keys on the card reader.
- One big soft light from the right. Long, warm shadows.
- The camera is far away with a long lens. Lines stay almost parallel.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Real places, flags or brands on the buildings
- Small text on the houses
- Grey streets with many lines. Light strips are enough
- A camera that spins

## 4. The movement

- 118 beats per minute.
- Buildings jump out of the floor. They get a bit too tall, then settle.
- Small things land one after another: boxes, a coin, trees.
- The camera turns very slowly all the time and glides to the next building.
- At the end the city grows from the middle to the outside, like a wave.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.9 s | A small shop jumps out of an empty floor | An order ("Open your shop.") | A wooden "tock", then the song starts |
| 1.9–3.6 s | A store house. Boxes fall into place. | ("Fill the shelves.") | One note for each box |
| 3.6–5.3 s | A card reader as tall as a house. A coin falls in. | ("Get paid.") | A bell |
| 5.3–6.6 s | Vans drive past all three | ("Send it out.") | A light rhythm |
| 6.6–8.2 s | The camera flies up, and a city grows around the shop | | A wave of small notes |
| 8.2–12 s | The city stays alive below the name | "[NAME]", then "[THE PROMISE]" ("Your whole business, in one small city.") | A bright last chord |

**6 seconds:** the shop, the city, the name.
**30 seconds:** we follow one box from the store house to a customer's door.

## 6. The sound

Toy music in C: a marimba, bells and a bouncing bass. Every building adds one instrument. When the city is there, all of them play.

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

- three.js. Build everything from a few boxes with round edges. No downloaded models.
- A camera with a small angle, about 13 degrees, and far away.
- The floor only catches shadows. Draw the background color behind it, so there is no horizon.
- To let a building grow, put its feet at 0 and change its height.
- Draw the windows of all houses once as a picture, and use it again and again.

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

- [ ] Each building can be understood without its words
- [ ] Nothing floats: every box, van and tree touches the floor
- [ ] The words never lie on a building
- [ ] On a phone, the main building is large and in the middle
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

- **A bakery** (Food & drink): The city is bread. Steam comes from the chimneys, and the sun is an egg. "The town wakes up at four."
- **A real estate site** (Home & services): Houses jump up and down like piano keys until one fits exactly between two trees. "That one."
- **A bus company** (Travel & transport): One small bus draws the streets as it drives. "We make the way."
