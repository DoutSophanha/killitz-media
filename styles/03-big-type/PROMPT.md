<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/03-big-type.md, then run: npm run prompts -->

# Big Type

Only words, as large as the screen, one hit on every beat.

[![A picture from the Killitz Media sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | launches, events, sales, services with nothing to film |
| Skip it for | products that people must see to understand |
| The sample | Killitz Media, this project itself |
| Learned from | Apple "Don't Blink" (2016), which uses very short words and keeps changing its speed. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Big Type" style

**The style in one line:** Only words, as large as the screen, one hit on every beat.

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

Fast, bold and funny. The words are the actors.

- **Short words only.** One or two syllables. *Why: at this speed nobody can read "functionality".*
- **Change the speed.** Four fast words, then one slow sentence. *Why: if everything is fast, nothing is.*
- One idea, said in at most 20 words in total.

## 3. The look

| | |
|---|---|
| Backgrounds | Flat and full: `#0b0714`, `#7540fa`, `#d6ff3f`, `#f5f2fd` |
| Words | The color with the most contrast: white on dark and violet, `#0b0714` on lime |
| Font | One family, very heavy (750), letter spacing -0.05em |

- A word is as wide as the picture, with a small edge. *Why: size is the whole idea. Medium size looks like a mistake.*
- No pictures, no icons, no shadows, no gradients.
- Left edges line up from scene to scene.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Two fonts
- Words that fly in from all sides for no reason
- Flashing more than 3 times in one second. It can hurt people with epilepsy

## 4. The movement

- 120 beats per minute. In the fast parts there is one word on every beat (0.5 seconds).
- **Words hit, they don't fade.** They start 16% too big and a little thin, and become heavy in 0.3 seconds. Then they keep growing very slowly.
- The background changes on the same frame as the word.
- Each verb does what it says: "Copy" doubles, "Paste" lands, "Push" pushes the others away.
- Every two bars, one calm moment that is at least 1.5 seconds long.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2 s | Four words, four beats, four colors | "You / need / an / ad." (your four words) | A hit on every word |
| 2–4 s | One calm sentence on black | "Not a [BIG THING]. Not a [BIG THING]." | The drums stop |
| 4–6 s | One line stays. A list rolls past next to it. | "[NUMBER] [THINGS]." | A ticking that gets faster |
| 6–8 s | Three steps, each one pushes the last one away | "[VERB]. [VERB]. [VERB]." | Three drums that go up |
| 8–12 s | Everything goes quiet. The logo turns in, then the name. | "[NAME]", then "[SLOGAN]" | One deep hit, one wide chord |

**6 seconds:** four words, one line, the logo.
**30 seconds:** three rounds of fast and calm. Each round has one new fact.

## 6. The sound

Drums first. A kick and a snap on every word, like hands on a table. A low note follows the words. Leave real silence before the calm line. The last chord is wide and warm, F major with a 9.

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

- Canvas 2D is enough. Use a variable font so the weight can change while the word lands.
- Measure every word and set its size from the width of the picture, so it always fits.
- In vertical, break lines by hand.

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

- [ ] Say the words out loud with the beat. Nothing trips your tongue
- [ ] Pause anywhere: the picture is a good poster
- [ ] No word is cut off in vertical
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

- **A gym** (Health & fitness): "Up. Down. Up. Down." The words go up and down. "That's it. That's the gym."
- **A night sale** (Beauty & shopping): The numbers of a clock fill the screen. "Ends at twelve. Not at one."
- **A cleaning service** (Home & services): A messy pile of letters slides away and leaves "Done."
