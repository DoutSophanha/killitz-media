<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/13-comic-strip.md, then run: npm run prompts -->

# Comic Strip

Four comic drawings come alive, and one of them is a monster.

[![A picture from the Grumble sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Food & drink |
| Good for | food, snacks, delivery, games, apps for young people, events |
| Skip it for | banks that want to look calm, medicine, luxury |
| The sample | Grumble, a made-up noodle bar that is open till 3 a.m. |
| Learned from | Snickers "You're Not You When You're Hungry" (2010): show the problem as a different person, and the product brings the real one back. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Comic Strip" style

**The style in one line:** Four comic drawings come alive, and one of them is a monster.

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

Loud, fast and silly. The joke comes first, and the food fixes it.

- **The problem is a character.** Hungry Mia is not sad. Hungry Mia is a monster.
- Four drawings: normal, problem, product, normal again. *Why: everybody already knows how to read a comic.*
- The last line is small and polite. That is the joke.

## 3. The look

| | |
|---|---|
| Lines | `#17111f`, thick and even |
| Loud colors | Red `#ee3b2f`, yellow `#ffd02b`, blue `#2c3f9e`, teal `#14b8a6` |
| The monster | `#8a4be8`, a color nobody else has |
| Page | `#fbf5e6` |
| Font | Geist Black, slanted, with a thick dark edge |

- **Every drawing has one background color of its own.** *Why: you feel the mood change before you read a word.*
- Printed dots over every large area. Rays behind the important thing.
- The monster keeps one small thing from the person, like the yellow hair clip. Then everybody knows who it is.
- Yellow boxes tell the story. Big, crooked letters are the sounds.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Real comic heroes, or anything that looks like them
- More than one joke
- Long speech bubbles
- A monster that is truly scary

## 4. The movement

- 130 beats per minute, swinging, then loud.
- The camera jumps from drawing to drawing in a third of a second, then almost stands still.
- A drawing is empty until the camera arrives. It stops when the camera leaves.
- Pages shake only when the monster shouts.
- Lines and rays change 12 times a second, like drawings. The camera stays smooth.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.7 s | Drawing 1: [A PERSON] with [THE PROBLEM] | "[WHEN]." ("11:58 P.M."), then "grrr", bigger each time | A sneaky bass, brushes |
| 1.7–3.6 s | Drawing 2: the person is now a monster | "RAAAARGH!" and "[NAME] WAS NOT [NAME]." | Everything at once |
| 3.6–5.4 s | Drawing 3: [THE PRODUCT], huge and beautiful | "THEN, [PRODUCT]." and its sound ("SLUUURP!") | A clean happy beat, a slurp |
| 5.4–7.3 s | Drawing 4: the person is back, a bit shy. Something behind them is broken. | "OH. HI, [NAME]." and a small sorry | A bright little bell |
| 7.3–8.4 s | The camera moves back. It was one comic page. | | Paper, a fast drum |
| 8.4–12 s | The page flies up. The product and the name. | "[NAME]", then "[WHEN OR WHERE]" ("Noodles till 3 a.m.") | The happy beat, a clear end |

**6 seconds:** monster, product, sorry.
**30 seconds:** two pages. On the second one, the boss becomes a monster too.

## 6. The sound

Swinging and cheeky in A minor: bass, brushes, finger snaps. The monster gets heavy drums and a very low note. When the product comes, the noise stops in one moment, and a clean beat starts. That change is the whole ad.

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

- Canvas 2D. Draw every drawing in its own box of 1000 × 960, cut off at the edges. One camera looks at the whole page.
- Write one function for each thing you use twice: the person with a mood, the bowl, the sound letters.
- The dots are one small picture, repeated. Keep them the same size in every drawing.
- Each letter of a sound gets its own size and angle. Draw a thick dark edge first, and the color on top.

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

- [ ] The joke works with the sound off
- [ ] No letter is cut by the edge of a drawing
- [ ] You can see that the monster and the person are the same
- [ ] The product is the cleanest and brightest drawing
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

- **A coffee van** (Food & drink): At 7 a.m. a whole office of zombies waits in line. One sip, one person. "Morning, humans."
- **A cleaning service** (Home & services): The laundry pile opens one eye. A doorbell rings and the pile runs away. "It knows our name."
- **A budget app** (Finance): The phone bill grows teeth in every drawing, until it fits in a pocket. "Small again."
