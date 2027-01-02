<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/20-old-desktop.md, then run: npm run prompts -->

# Old Desktop

A loud retro computer with far too many windows, and then just one.

[![A picture from the Onepane sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | office apps, "all in one" tools, websites, games, apps for people who remember the 90s |
| Skip it for | luxury, health |
| The sample | Onepane, a made-up office app |
| Learned from | Wabi's launch post for Windows on X (2026): an old computer screen makes a new app feel friendly. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Old Desktop" style

**The style in one line:** A loud retro computer with far too many windows, and then just one.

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

Funny first, calm at the end. We laugh about the mess because it is our own.

- **Everybody has a file called "final_2".** Small true details are the jokes. Hide five of them.
- The mess must be fun to look at, not ugly.
- One click ends it. *Why: the bigger the mess, the better the click.*

## 3. The look

| | |
|---|---|
| The old computer | `#9b8cff` with a checked pattern |
| The windows | `#fffaf0` with thick edges in `#1a1330` |
| Window bars | `#ff7ac2`, `#7cc7ff`, `#7be3b4`, `#ffd84a` |
| The calm end | `#fff3d6` |
| Font | A pixel font for the old part, Geist Bold for the new one |

- **Draw your own old computer.** Thick lines, hard shadows, square buttons. Not a copy of a real one.
- The last window is the same shape, but clean: thin, round and quiet.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Logos, icons or start buttons of real computer systems
- Flashing lights. Not more than three flashes in a second
- Broken-TV effects everywhere
- Jokes about old people

## 4. The movement

- 126 beats per minute. A new window opens on every beat, then twice as fast.
- Windows open in hard steps, like an old machine. The clean part moves softly.
- A window that gets dragged leaves a trail of copies.
- At the click, all windows close to a thin line, like an old TV. Then half a second of nothing.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2 s | One window, then two, then four | File names ("report_final", "report_final_2") | One "pop" for each window |
| 2–4 s | Far too many. Some of them complain. | "Oops", "Oops again", "do not delete" | Faster, and a silly "bonk" |
| 4–4.9 s | A hand finds one button | "[THE WISH]" ("Just one, please") | The music hangs on one note |
| 4.9–6 s | All windows close. Calm. One window opens. | | A click, silence, one warm note |
| 6–8.2 s | Everything is inside, and it fits | "One window. All your work." | A clean little tune |
| 8.2–12 s | The window becomes the sign | "[NAME]", then "[THE PROMISE]" ("The office, without the mess.") | The same tune, slower |

**6 seconds:** the mess, the click, the name.
**30 seconds:** we follow one lost file through all the windows.

## 6. The sound

A cheerful old computer: short, square notes in C major. They trip over each other until the click. After that, the same tune comes back with soft keys.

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

- Canvas 2D. One function draws a window: bar, title, close button, and a small drawing inside.
- Write the windows as a list with place, size and title. The order in the list is the order in time.
- Let the old part move at 15 pictures per second, and the new part at 60. You feel the difference without knowing why.
- Keep the button inside the middle of a phone video. Windows may leave the picture, the button may not.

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

- [ ] You can read at least three jokes
- [ ] The button is easy to find in the mess
- [ ] No real system, icon or sound is copied
- [ ] The calm part is really calm: three colors, not seven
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

- **A delivery kitchen** (Food & drink): Twelve windows say "What do you want to eat?" A plate opens as window thirteen and closes all others. "This."
- **A museum** (Education & culture): An old paint program draws a famous kind of sunset, pixel by pixel. "Come and see the big one."
- **A tax helper** (Finance): A form opens a form that opens a form. One button: "No." "We do the forms."
