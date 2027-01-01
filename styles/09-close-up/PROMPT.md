<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/09-close-up.md, then run: npm run prompts -->

# Close-Up

The camera lives inside the screen, and buttons are as big as buildings.

[![A picture from the Hush sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Good for | apps, websites, anything that happens on a screen |
| Skip it for | products without a screen |
| The sample | Hush, a made-up app that stops notifications |
| Learned from | Google "Parisian Love" (2010), a whole love story told only with a search box. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Close-Up" style

**The style in one line:** The camera lives inside the screen, and buttons are as big as buildings.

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

Near, clear and satisfying. You almost feel the click.

- **Never show the whole screen.** Show one button, one line, one switch. *Why: a full screen is a picture of an app. One huge button is a moment.*
- **One action changes everything.** Build the whole ad around that click.
- Make the problem a little too much, so the quiet after it feels good.

## 3. The look

| | |
|---|---|
| Before | One loud flat color: `#ff5533` |
| After | One calm flat color: `#0d3b31`, with `#c8f5dd` for what is active |
| Cards | White, big round corners, soft shadow |
| Words | White, Geist SemiBold, letter spacing -0.035em |

- Use my real interface: the same corners, font, icons and words. Draw it again in code, very sharp, at 3 to 6 times its size.
- No phone, no laptop, no browser window around it.
- Keep only 2 or 3 parts of the interface. Leave the rest away.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Names or logos of real apps that are not mine
- A cursor that moves in a straight line at one speed
- Zooming in and out again and again

## 4. The movement

- 120 beats per minute.
- The cursor moves like a hand: fast at first, slow near the button, in a small curve. It waits a moment before it clicks.
- **The click happens in three steps.** The button goes down (0.08 s), the change starts from that point, and the whole picture follows. *Why: this is what makes a click feel real.*
- After the click, everything that was in the way leaves in one direction.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–3 s | The problem drops on us, one more on every beat | "[PROBLEM]. [PROBLEM]. [PROBLEM]." ("Ping. Ping. Ping.") | A new sound each time, too many of them |
| 3–4.5 s | One huge control. The cursor comes. | "One [CONTROL]." | Everything gets thinner |
| 4.5–6.4 s | **Click.** The calm color grows out of the button and sweeps the mess away. | | One big click, a deep hit, then air |
| 6.4–8.2 s | The result, small and quiet | "[THE RESULT]." | One soft chord |
| 8.2–12 s | The name | "[NAME]", then "[SLOGAN]" | The chord opens, a slow pulse |

**6 seconds:** start at the control. Click, result, name.
**30 seconds:** three clicks for three real features, each with its own color. The last one is the biggest.

## 6. The sound

The first half is too much on purpose: many short sounds that don't fit together. At the click, stop all of it. Then one warm chord and a slow pulse. *Why: the silence sells it better than any word.*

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

- Canvas 2D is enough for flat screens. Draw at the final size. Never blow up a small screenshot.
- Put the time of the click in one constant, and let everything else count from it.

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

- [ ] You know where to look in every picture
- [ ] The interface is really mine, or the made-up parts are agreed with me
- [ ] You can feel the click with the sound off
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

- **An invoice app** (SaaS & apps): One huge field types a number. One huge button. The word "Sent" lands. "Paid by Friday." Only if that is true.
- **A photo app** (SaaS & apps): A slider as wide as the picture goes from night to noon. "You were there. Now they see it."
- **A booking site** (Travel & transport): Two huge dates are picked, the days between them fill like water. "Seven nights. Two clicks."
