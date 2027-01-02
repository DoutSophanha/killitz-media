<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/23-split-screen.md, then run: npm run prompts -->

# Split Screen

Two people get the same job at the same time, and have two very different days.

[![A picture from the Billow sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps, Finance |
| Good for | tools that save time, invoices, bookkeeping, office work, delivery, cleaning |
| Skip it for | products where the difference can't be seen |
| The sample | Billow, a made-up app for invoices |
| Learned from | our own earlier before-and-after ad: put both days next to each other, and nobody has to explain the difference. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Split Screen" style

**The style in one line:** Two people get the same job at the same time, and have two very different days.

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

Funny and a little bit mean, but never to a person. We laugh about the paper.

- **Everything is the same, except one thing.** The same person, desk, window and clock. *Why: then the difference can only come from the product.*
- One side gets worse. The other side gets nicer. The clock is the same for both.
- Don't show what the product does for long. Show the free time after it.

## 3. The look

| | |
|---|---|
| The hard day | `#b9c0cf`, `#6d7589`, `#4f586e`: no color at all |
| The good day | `#ffc93d`, `#ff6a3c`, `#2c5bff` |
| The line and the clock | White |
| Words | White on a dark round bar, `#1d1a22` |
| Font | Geist SemiBold, Bold for the clock |

- **Flat shapes with no lines around them.** Big heads, small mouths, simple hands.
- Wide videos are split left and right. Phone videos are split top and bottom.
- The sky in both windows goes from morning to evening.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- The name or look of a real competitor on the hard side
- Crying, shouting or an angry boss
- A third half
- Two different things to look at in the same second

## 4. The movement

- 110 beats per minute.
- The hard side moves small and fast: one hand that never stops. The good side moves large and slow.
- Paper lands on the beat, and the piles lean a little.
- The head sinks so slowly that you notice it only after a while.
- At the end the good side pushes the line out of the picture.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.7 s | Two halves, the same person, one paper each. 9:00. | "Same job." | A clock |
| 1.7–3.5 s | Left: writing. Right: one tap, and the paper flies out of the window. 9:05. | | Left: a machine. Right: one bell |
| 3.5–6.9 s | Left: paper, paper, paper. Right: coffee, lunch, a plant, sunglasses. | "Very different day." | Both songs at the same time |
| 6.9–8.3 s | The good side takes the whole picture | | Only the sunny song is left |
| 8.3–12 s | The paper plane comes back with the name | "[NAME]", then "[THE PROMISE]" ("Send the invoice. Keep the day.") | A happy end |

**6 seconds:** the first paper, the last pile, the name.
**30 seconds:** the two people meet in the elevator at 18:15.

## 6. The sound

Two songs that fit together. The hard side is a tired machine: ticking, paper, one low note. The good side is a sunny plucked guitar in C. Start with both, end with one.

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

- Canvas 2D. Write one function for a half, and call it twice with other colors. This way they are really the same.
- Cut each half off at the line. Move the line to end the split.
- One clock for both. It starts slow, runs, and ends slow.
- Draw the piles from a list, with a small turn for every paper.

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

- [ ] You understand it with the sound off, in two seconds
- [ ] Both people are treated with respect. Only the work is silly
- [ ] The time that is saved is true for my product, or there is no promise about it
- [ ] The clock is readable and never covers a face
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

- **A washing service** (Home & services): Left: a mountain of socks. Right: somebody reads a book in clean socks. "Same socks."
- **A train** (Travel & transport): Left: a driver in a traffic jam. Right: a passenger asleep. Both arrive. "Same time. Better hair."
- **A meal box** (Food & drink): Left: a cookbook and smoke. Right: two people already eating. "Same hunger."
