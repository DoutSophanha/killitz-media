<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/01-dark-studio.md, then run: npm run prompts -->

# Dark Studio

Solid, glossy things in a dark room, with one colored light.

[![A picture from the Killitz sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Length | 12 seconds |
| Good for | apps, developer tools, tech products, launches |
| Skip it for | food, children, health |
| The sample | Killitz, a real product by the makers of this project |
| Learned from | Honda "Cog" (2003), which takes a car apart to show how well its parts work together. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Dark Studio" style

**The style in one line:** Solid, glossy things in a dark room, with one colored light.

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

Sure of itself, calm and a little dramatic. Like a product launch in a dark hall.

- **One object, one light, one sentence.** *Why: in the dark, people look where the light is. Two lights split the attention.*
- **Take the product apart.** Show the pieces it is made of. *Why: pieces you can count are easier to believe than big words.*
- My real screens and my real logo are the 3D objects. Never generic shapes.

## 3. The look

| | |
|---|---|
| Background | Almost black with a little of the main color in it: `#0b0714` for violet |
| Light | One soft glow of the main color behind the object: `#7540fa` |
| Light version, for one important word | `#b09bff` |
| Words | White, Geist SemiBold, letter spacing -0.035em |
| All other color | Only from the product's own screens |

- Objects are thick slabs with real edges and round corners, slightly glossy, with soft shadows.
- The lens is narrow, about 26°. *Why: a wide lens makes products look like toys.*
- Only bright edges glow. Put a dark fade behind the captions so they are always easy to read.
- The name is made of solid 3D letters: white on the front, main color on the sides.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- More than one glow color, or a rainbow gradient
- Floating shapes that are not part of the product
- Glowing text

## 4. The movement

- 120 beats per minute. Every cut and every hit lands on a beat (0.5 seconds).
- The camera never stops. It slides along the wall, goes straight at the object, then walks around to its side.
- Things arrive fast and settle softly. Use `expo.out` to arrive and `power2.in` to leave.
- The pieces move apart along one line, toward the camera, with the same space between them. *Why: it stays one object in your head.*

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–3 s | The camera slides along a wall of beautiful cards. They are what the customer wants. | "You see [WHAT THEY WANT]." | A soft chord, a quiet pulse |
| 3–5.3 s | One card comes forward. Four corners grab it. The others fall back. | "[THE ONE ACTION]." | A whoosh, one click |
| 5.3–7.6 s | The camera walks around it. The card comes apart into its pieces, and small tags name the real values. | "[WHAT YOU REALLY GET]." | Four small pops, a rising sound |
| 7.6–8 s | Everything is pulled into one point | | Silence |
| 8–12 s | **The drop.** The logo turns to the front and the name flies in behind it. | "[SLOGAN]" | A deep hit, then the full beat |

**6 seconds:** the card comes forward, comes apart, then the logo.
**30 seconds:** start with the problem (4 s), then take apart three things instead of one, 5 seconds each.

## 6. The sound

Dark and warm, then wide open. Four chords, one per bar: Dm9, B♭maj9, Fmaj9, Cadd9. Soft pads and a quiet plucked pattern at first. A rising sound, then **half a second of silence before the drop**. After it: kick on every beat, clap on 2 and 4, deep bass.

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

- Use three.js. Draw each screen on a canvas and put it on the front of a slab.
- Make the soft shadow by moving the light a little in each of the moments you average.
- Light the scene with a few large glowing panels, so the glossy edges have something to reflect.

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

- [ ] You can name every piece when the object is apart
- [ ] The logo ends facing the front, and is never stretched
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

- **A code editor** (SaaS & apps): A file comes forward and splits into its changes. One of them clicks back into place. "Ship the small fix."
- **Headphones** (Beauty & shopping): They come apart into cushion, speaker and battery, then close around the name. "Hear every layer."
- **A bank card** (Finance): The card turns, its chip lifts out, and the last three payments hang behind it. "Know where it went."
