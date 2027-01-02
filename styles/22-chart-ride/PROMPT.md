<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/22-chart-ride.md, then run: npm run prompts -->

# Chart Ride

The line in a chart becomes a road, and somebody small rides on it.

[![A picture from the Rideline sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | analytics, sales tools, finance, sport apps, anything with a line that goes up and down |
| Skip it for | products without numbers |
| The sample | Rideline, a made-up app that shows your sales |
| Learned from | "Line Rider" by Boštjan Čadež (2006), a small game where one drawn line is enough for a whole adventure. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Chart Ride" style

**The style in one line:** The line in a chart becomes a road, and somebody small rides on it.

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

Brave and funny. A normal week becomes a wild ride.

- **The line has hills, because weeks have hills.** Show a bad day too. *Why: people don't believe a chart that only goes up.*
- Name the days, not the numbers. "Tuesday fell." Everybody knows a Tuesday like that.
- The rider feels what the owner feels.

## 3. The look

| | |
|---|---|
| Background | `#101214` |
| The line | `#d6ff3d`, thick, with soft light under it |
| Words | `#f6f7f2` |
| The future | A dotted line in `#353a40` |
| The rider | `#ff5c38`, `#5b7bff` and white. The only other colors |
| Font | Geist SemiBold |

- **One bright line on almost black.** Everything else whispers.
- The rider is simple: a helmet, two arms, a board. You can read the mood from far away.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Promising that my product makes the line go up. It shows the line
- Arrows, coins and rockets
- A rider who gets hurt
- More than one line

## 4. The movement

- 128 beats per minute.
- **Downhill is fast and uphill is slow.** Really change the speed. This makes it feel real.
- The rider bends the knees before a hill and stretches the arms in the air.
- The camera looks a little ahead. At the top, the rider jumps and turns once.
- Then the camera goes back, and we see that the road was a chart.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.7 s | Somebody rides on a bright line | "Monday was okay." | A dry beat, wheels |
| 1.7–3.3 s | A steep hill down | "Tuesday fell." | A falling "whoosh" |
| 3.3–4.2 s | Flat and slow. Almost stopped. | | Bass only |
| 4.2–6.4 s | The line goes up and up. A jump at the top. | "Then came Friday." | The song opens up |
| 6.4–8.2 s | The camera goes back. It is a chart in my product. | "See it while it happens." | One big low note |
| 8.2–12 s | The rider crosses over the name | "[NAME]", then "[THE PROMISE]" ("Your week, as it happens.") | Warm chords |

**6 seconds:** the fall, the jump, the chart.
**30 seconds:** two riders, two shops, one street. They meet at the top.

## 6. The sound

A dry skate beat in E minor with a low, plucked guitar. On the way up, higher notes join one by one. The jump has a second without drums.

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

- Canvas 2D. Write the line as a list of points and make it smooth between them.
- Work out the place of the rider once, in tiny steps, before the video starts. Then every frame is always the same.
- Turn the rider with the angle of the line. In a jump, turn around the middle of the body, not around the feet.
- Use the same line for the ride and for the chart at the end.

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

- [ ] The wheels always touch the line, except in the jump
- [ ] The chart at the end has the same shape as the ride
- [ ] There is no real-looking sales number, unless I gave it
- [ ] The words never cover the rider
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

- **A running app** (Health & fitness): The line is a heartbeat, and a runner jumps from peak to peak. "You did that."
- **A savings bank** (Finance): A very slow snail on a line that goes up just a little every day. At the end we see ten years. "Slow is fine."
- **A mountain train** (Travel & transport): The line is the real route. The passenger looks out of the window of the chart. "Sit on the left side."
