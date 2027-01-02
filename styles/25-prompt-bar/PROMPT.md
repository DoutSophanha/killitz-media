<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/25-prompt-bar.md, then run: npm run prompts -->

# Prompt Bar

One sentence in one box, and the box opens into finished work.

[![A picture from the Maren sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | AI products, search, assistants, design tools, anything you can ask for |
| Skip it for | products without a text box |
| The sample | Maren, a made-up AI helper |
| Learned from | WHOOP's launch post "Stop hunting through dashboards" on X (2026): name the boring thing that people can stop doing. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Prompt Bar" style

**The style in one line:** One sentence in one box, and the box opens into finished work.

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

Light, calm and a little bit magic. Like asking a good friend.

- **Ask for something real.** "Plan our launch for Friday", not "Make me productive".
- The answer is finished work, not a long text. *Why: people have seen enough chat windows.*
- Leave a lot of air. The product is sure of itself.

## 3. The look

| | |
|---|---|
| Background | `#fbf6f4` with slow, soft light in `#b9a2ff`, `#8fc4ff`, `#ffb37f`, `#ff7d95` |
| Box and cards | White, almost solid, large round corners |
| Words | `#1c1730` |
| Small accent | `#7a5cff` |
| Font | A warm serif for the message (Fraunces), Geist for the interface |

- **The light is behind everything and never has an edge.** It is weather, not decoration.
- The box and the cards have the same corners and the same white. They are one family.
- Every card looks different inside: a plan, a poster, a text, a list.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Robots, brains and glowing blue faces
- Sparkles on every button. One star is enough
- The box, colors or logo of a real AI company
- "Done by lunch", if it isn't true for me

## 4. The movement

- 96 beats per minute. Nothing hurries.
- The sentence is typed quickly and evenly, with a rest at the end.
- After "send", the box gets small and a ring of light runs around it. This takes one second, not three.
- The cards come out of the box, one after another, and float a little.
- While a card flies, its content is already being written.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.7 s | A box. A sentence is typed. | "Just ask." and "[A REAL REQUEST]" ("Plan our launch for Friday") | Soft keys, one warm chord |
| 2.7–4 s | Send. The box becomes a small round light. | | One click, then it rises |
| 4–5.3 s | Cards come out of it | The names of the results ("Plan, Poster, Post, List") | One glass bell for each card |
| 5.3–8 s | The cards finish themselves | "Done by lunch." | A slow beat, like breathing |
| 8–12 s | All cards go back into one star | "[NAME]", then "[THE PROMISE]" ("Say it once. See it done.") | Keys that climb up |

**6 seconds:** the sentence, the cards, the name.
**30 seconds:** three people ask three very different things in the same box.

## 6. The sound

Airy, in F: electric keys, glass bells, a soft kick. The typing is quiet and real. Leave a short hole right after the click.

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

- Canvas 2D. Paint the light as five large round gradients that move very slowly.
- The box has a width, a height and round corners. Change only these three to turn it into a circle.
- Each card starts in the middle of the box with a small size and a small turn, and jumps to its place.
- Wide videos show four cards in a row. Phone videos show two by two.
- Break the sentence into two lines on a phone, between words.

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

- [ ] The request is something people really ask my product
- [ ] The results show what my product can really make
- [ ] Words on the soft light have enough contrast everywhere
- [ ] No card is empty for more than half a second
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

- **A flower shop** (Beauty & shopping): "Something for a person who says she doesn't want anything." The box opens into one single tulip. "We understand."
- **A hotel** (Travel & transport): "A quiet room, far from my family." The cards: a sea, a door, a key. "Say no more."
- **A library** (Education & culture): "That blue book I read in 1998." One blue book comes out of the box. "Found it."
