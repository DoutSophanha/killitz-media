<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/17-bento-grid.md, then run: npm run prompts -->

# Bento Grid

Every feature lives in its own box, and the camera visits them one by one.

[![A picture from the Cubby sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | apps with many features, dashboards, launches, "what's new" videos |
| Skip it for | products with only one thing to show |
| The sample | Cubby, a made-up app for small teams |
| Learned from | Buffer's launch video for ten new features on X (2026): many features fit into one short video when each one gets its own moment. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Bento Grid" style

**The style in one line:** Every feature lives in its own box, and the camera visits them one by one.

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

Tidy, friendly and proud. Like opening a lunch box where everything has its place.

- **One box, one feature, one small joke or movement.** *Why: five features in one list are boring. Five tiny films are not.*
- We see the whole box only at the end. First we are so near that we forget there are others.
- Use the three or four features people ask for. Not all twenty.

## 3. The look

| | |
|---|---|
| Background | `#f1eee9` |
| Boxes | White, `#dfe8ff`, `#ff6430`, `#ffe27a`, `#1b1814`, `#d8f3d4` |
| Words | `#1b1814` |
| Round corners | Large, and the same on every box |
| Font | Geist SemiBold for titles, Medium for the rest |

- **Every box has one color, and the space between them is always the same.** That is what makes it look designed.
- One box is dark and one is loud. The others stay quiet.
- Redraw my real interface, large and simple. Three lines instead of thirty.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- More than six boxes
- Boxes that all move at the same time while we should look at one
- Glass, glowing edges and purple gradients
- Made-up numbers in a chart

## 4. The movement

- 112 beats per minute, light and bouncy.
- The camera stays about 1.5 seconds on a box, then moves quickly to the next one. It starts slow, flies, and lands soft.
- **A box only comes alive when the camera is there.** Ticks get ticked, bars grow, messages come in.
- At the end, all boxes slide together and become one.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.7 s | Very near: box one. Something gets done. | The name of the feature ("Tasks") | A wooden "tock" for every tick |
| 1.7–3.5 s | The camera flies to box two | The name of the feature ("Plans") | A soft "whoosh" and a bass |
| 3.5–5 s | Box three, in the loud color | The name of the feature ("Chat") | A "pop" for every message |
| 5–6.1 s | Box four, a short one | The name of the feature ("Focus") | One bell |
| 6.1–8.2 s | The camera goes back. We see all boxes, all moving. | | All instruments together |
| 8.2–12 s | The boxes close into one. It is the logo. | "[NAME]", then "[THE PROMISE]" ("Your team's work, in one place.") | A clear last chord |

**6 seconds:** the whole grid, one box, the name.
**30 seconds:** eight boxes, and one of them has a small story with a person.

## 6. The sound

Round and happy in C: wooden notes, finger snaps, a walking bass. Every box has its own small sound. When we see the whole grid, all of them play together and fit.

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

- Canvas 2D. Put the boxes on a grid with units of 420 and a space of 28. Write where each box is for the wide and for the tall video.
- One camera with x, y and zoom. Give it a list of stops with times.
- Each box is a function that gets its own time. Before the camera arrives, that time is 0.
- On a phone, a long box doesn't fit. Let the camera travel along it.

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

- [ ] Each box can be understood in one second
- [ ] The last picture, with all boxes, looks good as a poster
- [ ] No text is smaller than 2% of the picture height while the camera rests on it
- [ ] The boxes show things my product really does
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

- **A lunch place** (Food & drink): A real lunch box from above. Each part is cooked in front of us, then the lid closes. "All in."
- **A travel app** (Travel & transport): Flight, room, map and weather, one box each. They fold into one ticket. "Packed."
- **A gym** (Health & fitness): Five boxes, five classes, one person sweating in all of them. "Pick a box. Or don't."
