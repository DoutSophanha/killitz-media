<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/10-dot-field.md, then run: npm run prompts -->

# Dot Field

Thousands of dots, and every picture is made from the same ones.

[![A picture from the Drift sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Health & fitness |
| Good for | data, AI, health, music, science, anything you can't see |
| Skip it for | simple objects that are easy to film |
| The sample | Drift, a made-up sleep tracker |
| Learned from | Sony Bravia "Balls" (2005), one simple thing in a huge number. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Dot Field" style

**The style in one line:** Thousands of dots, and every picture is made from the same ones.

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

Wide, calm and a little like the night sky. Something you could not see becomes clear.

- **Chaos becomes order.** Start with noise, end with a shape you know. *Why: this is exactly what a data product does.*
- **Every dot stays.** No dot appears or disappears. They only move. *Why: then the change feels true, not like a trick.*
- Ask one honest question at the start and answer it.

## 3. The look

| | |
|---|---|
| Background | `#060a18` with one soft blue light `#17224a` in the middle |
| Dots | Cool `#b0cdff`, and about one in five warm `#ffbe70` |
| Words | White, Geist SemiBold. One important word in `#ffcf96` |

- About 7,000 to 8,000 dots, 1 to 5 pixels each. Many small ones, a few large ones.
- Brightness shows depth. Near and lit is bright, far is almost gone.
- A very soft glow over all of it. Dots get darker close to the captions. *Why: the words must win.*

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- A spinning globe with lines between cities
- Made-up charts with numbers on them
- Every color of the rainbow

## 4. The movement

- 80 beats per minute. Slow and breathing.
- **Each dot leaves at its own moment,** spread over about half a second, and flies in a small curve. *Why: if they all go at once, it looks like a slide change.*
- A new picture takes about 1.5 seconds. Then it stays for at least 1.5 seconds and moves gently.
- Change the color with the meaning: cool for searching, warm for the answer.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.3 s | Dots everywhere, restless | "[THE QUESTION]?" ("Was it a good night?") | Small bells without order |
| 2.3–5.2 s | They fall into lines: waves, a chart, a map | "Now you can *see* it." | A chord, a slow pulse |
| 5.2–8.2 s | The lines roll up into one object that turns slowly | "[WHEN OR HOW]." ("Every night.") | The chord opens, a soft tune |
| 8.2–12 s | The same dots spell the name | "[NAME]", then "[SLOGAN]" | One soft deep hit, a long chord |

**6 seconds:** noise, one picture, the name.
**30 seconds:** four pictures, one for each thing your product shows. Each one must mean something real.

## 6. The sound

Slow and wide, in A minor and C major. Almost no drums, only a low pulse like breathing. While the dots are in chaos, play single bells. When they fall into place, the same notes become a tune.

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

- Give every dot a number. Each picture is a function that says where dot number `i` is at time `t`. To change pictures, mix the two places.
- For the name, draw the text once on a hidden canvas and spread the dots evenly over the dark parts.
- For a ball, use the golden angle (2.39996), so the dots are spread evenly.
- Sort the dots by brightness into about 14 groups and draw each group at once. It is much faster.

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

- [ ] You can name every picture in one second
- [ ] The name is clear and easy to read, not a cloud
- [ ] A chart shows real data, or is clearly only a picture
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

- **A music app** (SaaS & apps): The dots jump to a beat, line up as sound waves, then become one pair of headphones. "Hear the small things."
- **A city bus map** (Travel & transport): Dots are people. They flow into streets, then into one bus. "All going your way."
- **A lab** (Health & fitness): A cloud of dots, and one of them turns warm. Everything else steps back. "Found it early."
