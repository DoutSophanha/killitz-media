<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/06-paper-cut.md, then run: npm run prompts -->

# Paper Cut

A small world of cut paper, with real shadows between the layers.

[![A picture from the Fern sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Food & drink |
| Length | 12 seconds |
| Good for | food, tea, books, children, travel, charities |
| Skip it for | fast tech, sport |
| The sample | Fern, a made-up tea |
| Learned from | Honda "Paper" (2015), made by hand from thousands of drawings on paper. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Paper Cut" style

**The style in one line:** A small world of cut paper, with real shadows between the layers.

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

Warm, slow and made by hand. Like a picture book that opens.

- **Tell where it comes from.** A hill, a hand, a cup.
- **The world is built, not shown.** Layers slide in one after another. *Why: you feel that someone made this for you.*
- Two or three true, simple words per line.

## 3. The look

| | |
|---|---|
| Sky | `#f7e6c8` |
| Hills, light to dark | `#bfd3a4` `#8fb58a` `#5d9473` `#35735c` `#1f5345` |
| One warm color | `#f2793a` |
| Words | Cream `#fff8ea` on dark paper, `#1f3a2d` on light paper |
| Font | A soft serif such as Fraunces SemiBold |

- Every layer is one flat color with a fine paper grain.
- **Every layer has a soft shadow on the one below.** The light always comes from the same side. *Why: the shadow is what makes it paper. Without it, it is only a drawing.*
- Far layers are light, near layers are dark.
- We look through a hole in a few sheets of paper, like a window. Its edge is a little uneven, as if cut by hand.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Gradients inside a layer
- Outlines
- Torn edges and folded corners everywhere

## 4. The movement

- 100 beats per minute, gentle.
- Layers slide up from behind, about 0.15 seconds apart, and go a tiny bit too far.
- Near layers move more than far ones when the camera drifts.
- Small things, such as leaves, move in steps of 12 pictures per second. The camera stays smooth. *Why: it looks moved by hand, but not broken.*

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.5 s | Sheets of paper open like curtains | | Paper sliding, a first note |
| 1.5–4.2 s | Hills come up. The sun rises behind them. | "[WHERE IT STARTS]." ("Grown slowly.") | A music box tune |
| 4.2–7 s | The thing itself appears and begins to move | "[HOW IT IS MADE]." ("Picked by hand.") | The tune gets a second voice |
| 7–8 s | Everything folds down. The small pieces fly into the product. | | Paper sounds, a small lift |
| 8–12 s | The product, large and calm | "[NAME]", then "[SLOGAN]" | A soft low hit, a warm chord |

**6 seconds:** the sheets open and the product is already there.
**30 seconds:** morning, noon and evening on the same hills. Only the colors change.

## 6. The sound

Small and wooden, like a music box on a kitchen table. G major. Wooden notes, soft keys, brushes. Add a real-sounding slide of paper whenever a layer moves. No big drums.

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

- Canvas 2D is enough. Draw every layer as one closed shape and give it a soft shadow.
- Make the grain once, and lay it over the finished picture very lightly.
- Cut the edges with a few slow waves added together. Random points look torn, not cut.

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

- [ ] All shadows fall the same way
- [ ] You can count at least five layers
- [ ] The small words are easy to read on their paper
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

- **A children's book shop** (Education & culture): A book opens and its first page is the next world, with another book in it. "One more page."
- **A farm box** (Food & drink): Carrots, beets and leaves slide up through brown paper soil. "Out of the ground on Monday."
- **An animal shelter** (Charity): A paper street, a paper dog, every window dark. One light goes on. "Someone is home."
