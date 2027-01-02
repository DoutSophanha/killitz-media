<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/16-command-line.md, then run: npm run prompts -->

# Command Line

Someone types one command, and letters build everything else.

[![A picture from the Ploy sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Length | 12 seconds |
| Good for | developer tools, hosting, APIs, AI for coding, security |
| Skip it for | products for people who are afraid of computers |
| The sample | Ploy, a made-up tool that puts code online |
| Learned from | "Star Wars Asciimation" by Simon Jansen (1997), a whole film told only with typed letters. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Command Line" style

**The style in one line:** Someone types one command, and letters build everything else.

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

Calm, clever and a little bit like a spy film. One person, one line, and the world answers.

- **Every picture is made from letters.** The loading bars, the globe and the name. *Why: one rule makes a simple screen look special.*
- Show a real command that works in my product. Developers notice a fake one at once.
- Start very large and quiet. Get wide and fast. End still.

## 3. The look

| | |
|---|---|
| Background | `#0a0d0b`, with a very soft green light in the middle |
| Words | `#dcefe0` |
| Less important | `#5d6f62` |
| Good, done, live | `#4df08a` |
| Still working | `#ffc24b` |
| Font | A mono font for the machine (Geist Mono), a normal one for the message (Geist SemiBold) |

- **Two colors with two jobs.** Amber means "wait", green means "done". Never mix them.
- Lots of empty black. No window around the text, no fake code rain.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Green letters falling down the screen like in a famous film
- People in hoodies, locks and skulls
- Real-looking keys or passwords on the screen
- "30 cities" or any other number that isn't true for me

## 4. The movement

- 124 beats per minute. One step is finished on every second beat.
- Keys come one by one, not at the same speed. People don't type like machines.
- When the last step is done, the letters leave their lines and fly. Each letter starts a tiny bit later than the one before.
- The globe turns slowly the whole time. The name stands still.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.9 s | A blinking cursor. Someone types the command, as large as the screen. | "$ [COMMAND]" ("$ ploy up") | Only keys |
| 1.9–5.3 s | Enter. The command gets small. Four steps fill up under it, one after the other. | Four words for what my product does ("Read, Build, Test, Send") | The beat starts on Enter |
| 5.3–8 s | All letters fly out and become a globe. Cities light up. | "One command. Live everywhere." | One rising sound, then it opens up |
| 8–12 s | The same letters write the name | "[NAME]", then "[WHAT IT DOES]" ("Your code, online.") | One deep note, then it rests |

**6 seconds:** the command, Enter, the name.
**30 seconds:** something goes wrong in step three. Red letters, a fix, and everybody can go home.

## 6. The sound

Dry electronic music in E minor. Real key clicks at the start, one big low note on Enter, a short tone for every finished step that is higher than the last one.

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

- Canvas 2D. Make a list of about 1,500 letters. Each one knows three places: in the text, on the globe, in the name.
- To write the name, draw it once on a hidden canvas and read which points are filled.
- Draw far letters darker and smaller. That is enough to make the globe look round.
- Every position comes from the time. No random numbers that change from frame to frame.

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

- [ ] The command is real, or I said it may be made up
- [ ] You can read the name when it is made from letters
- [ ] Nothing covers the words in the four steps
- [ ] It still looks good as one small still picture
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

- **An online shop tool** (Beauty & shopping): "$ open shop" and letters become shelves, then shoes, then a queue of people. "You type. They buy."
- **A weather service** (Travel & transport): "$ tomorrow?" and the letters fall as rain on a small city. One umbrella opens. "Ask first."
- **A coding school** (Education & culture): A child types "hello". The letters wave back. "It starts with five letters."
