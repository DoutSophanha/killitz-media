<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/05-clear-glass.md, then run: npm run prompts -->

# Clear Glass

Light bends through the product, and the words live behind it.

[![A picture from the Vell sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Beauty & shopping |
| Length | 12 seconds |
| Good for | perfume, drinks, skincare, calm apps, anything clear or fresh |
| Skip it for | loud sales, busy products |
| The sample | Vell, a made-up perfume |
| Learned from | the long-running Absolut Vodka campaign, which kept one bottle and gave it very few words. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Clear Glass" style

**The style in one line:** Light bends through the product, and the words live behind it.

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

Fresh, soft and a little magic. You want to touch it.

- **Show a feeling you can't film.** A smell, a taste, a clear head. Use something from nature that everyone knows.
- **Words are part of the world.** They stand behind the glass and it bends them. *Why: this is the moment people watch twice.*
- Slow is fine. Empty is fine.

## 3. The look

| | |
|---|---|
| Background | Four soft colors that slowly move: lilac `#b8a8fa`, sky `#9ed6ff`, peach `#ffc4a8`, cream `#ffedd6` |
| Words | Very dark violet `#1d1a33`. *Why: glass needs something dark behind it, or you can't see it bend.* |
| Product | Clear glass with a little of its own color inside |

- The glass bends light like the real thing: index of refraction 1.33 for water, about 1.45 for glass.
- Red and blue split a little at the edges of the glass. Only there.
- Long thin reflections from tall lights on both sides. They draw the shape of the glass.
- One font, SemiBold and tight. Small lines are medium weight.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Frosted glass cards. Everyone has seen them
- Rainbow light on everything
- Gray shadows under the drops

## 4. The movement

- 90 beats per minute. Everything floats.
- Drops rise or fall slowly, each at its own speed.
- One big drop crosses the word once, in about 3 seconds. Don't repeat it.
- The product comes up while it turns, then almost stops with its front to us.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.3 s | Soft color and slow drops | "You know that [FEELING]." | Single water drops, a soft chord |
| 2.3–5.3 s | One large word. A big drop slides over it and bends the letters. | "After the [WORD]" | Bells, a long whoosh |
| 5.3–8 s | The product rises out of the color and turns | "We [PUT IT IN HERE]." | The beat comes in, very quiet |
| 8–12 s | The name stands large behind the glass, and you read it through the product | "[NAME]", then "[SLOGAN]" | Full chord, bells going up |

**6 seconds:** the word with the drop, then the name through the glass.
**30 seconds:** three words, three drops, and each one leaves its color in the bottle.

## 6. The sound

Water and bells with a lot of room. Small drops in C sharp minor, not exactly on the beat. Brushes instead of hats. In the second half the chords open to A major.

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

- Use three.js with `MeshPhysicalMaterial`: `transmission: 1`, `thickness`, `ior`, and a little `dispersion`.
- **Important:** three.js glass only bends things that are not marked as transparent. Keep `transparent: false` on the words and mix them with `CustomBlending`, or they vanish behind the glass.
- Keep the product's own glass thin (`thickness` about 0.35), so the name stays readable. Make the big drop thick, so it bends a lot.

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

- [ ] You can read the name through the glass, in both sizes
- [ ] The glass has clear edges and is not a gray blob
- [ ] At one moment, a word is really bent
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

- **Sparkling water** (Food & drink): Bubbles rise through the word "tired" and turn it upside down. "Wake up cold."
- **An eye clinic** (Health & fitness): A blurry line of letters. One lens slides over it and it is sharp. "Oh. There you are."
- **A weather app** (SaaS & apps): Rain runs down the screen and bends tomorrow's sun. "Clear by noon."
