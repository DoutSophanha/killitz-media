<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/11-one-window.md, then run: npm run prompts -->

# One Window

One lit window in a dark building, and one small kind act that lights the rest.

[![A picture from the Two Cups sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Charity |
| Good for | charities, neighbours, delivery, insurance, health, home services |
| Skip it for | loud sales, sport, anything with many features |
| The sample | Two Cups, a made-up charity that visits people who live alone |
| Learned from | John Lewis "Man on the Moon" (2015), made with Age UK: one lonely person, seen by one other person. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "One Window" style

**The style in one line:** One lit window in a dark building, and one small kind act that lights the rest.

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

Quiet and warm. The film is sad for three seconds, and then it is not.

- **One person, one problem, one small act.** *Why: people help one person, not a number.*
- We look in from outside and we never go in. We are a neighbour, not a camera crew.
- Nobody cries. A head that looks down is enough.
- The small act is something the viewer could do today.

## 3. The look

| | |
|---|---|
| Night sky | `#0a0f2b` to `#2a2b63` |
| Building | `#1b2450` `#222a58`, window frames `#39427e` |
| Light in the window | `#ffd689` in the middle, `#e28a45` at the edge |
| Clothes | One warm `#8d3b5e`, one cool `#2e7480` |
| Words | Warm cream `#ffe9c4`, one word in `#ffb454` |
| Font | Geist SemiBold, or a friendly sans |

- **Only the windows are warm.** Everything else is dark blue. *Why: the eye goes to the light, so you never need an arrow.*
- People are simple flat shapes: a head, a body, one hand. Small eyes, a short line for the mouth.
- Each lit window shines softly on the bricks around it.
- Every other window has its own small life: a cat, books, a plant, two friends.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Tears, rain and sad violins
- A hero who saves somebody
- Numbers about the problem
- More than two people in the main window

## 4. The movement

- 80 beats per minute, like slow walking.
- The camera only moves closer or further away. It never turns.
- The person moves very little: a slow blink, steam from a cup, a head that lifts.
- At the end, the lights go on one after another, starting beside the first window. *Why: kindness spreads from somewhere.*

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.5 s | One lit window. [A PERSON] alone, with [ONE SMALL THING] | "[WHAT THEY DO ALONE]." ("She set one cup.") | One soft piano note at a time |
| 2.5–4.8 s | The camera moves back. A neighbour in the next window looks over. | "Someone noticed." | A second, lower voice |
| 4.8–6 s | A knock. The door opens. The person looks up. | | Two knocks, then silence |
| 6–7.3 s | Two people at the same table. Two cups. Smiles. | "[WHAT CHANGED]." ("Now there are two.") | The first full chord |
| 7.3–8.5 s | Back, and back again. Windows light up across the street. | | A small bell for each window |
| 8.5–12 s | The whole street is warm | "[NAME]", then "[WHAT YOU ASK FOR]" ("Ten minutes is enough.") | The tune ends, warm and low |

**6 seconds:** start at the knock.
**30 seconds:** three evenings with one cup, and then the knock.

## 6. The sound

A soft piano in C major with a lot of space between the notes, a warm pad, no drums. The knock is the only hard sound, so leave a short silence after it. Each window that lights up gets one quiet bell.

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

- Canvas 2D is enough. Draw the whole street once as a grid of windows, then move one camera over it. The close-up and the wide shot are the same drawing.
- Draw the light as a round gradient over the bricks, in "screen" mode.
- Give every window a number, and use it to choose what is inside. Then nothing changes between two pictures.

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

- [ ] You understand the story with the sound off
- [ ] At the start, exactly one window is lit
- [ ] The act is small enough to do today
- [ ] Words sit on dark wall or dark glass, never on a window frame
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

- **A night nurse line** (Health & fitness): One lit window at 3 a.m., a parent and a crying baby. A phone lights up. "Someone is awake with you."
- **A repair service** (Home & services): Every window is lit but one. A torch moves inside it, a click, and the street is whole again. "Back on by dinner."
- **A late bus** (Travel & transport): A dark street, one lit bus that waits for one runner. "We saw you."
