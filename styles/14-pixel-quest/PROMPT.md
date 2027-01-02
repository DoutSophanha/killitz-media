<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/14-pixel-quest.md, then run: npm run prompts -->

# Pixel Quest

A tiny old video game where the customer is the hero.

[![A picture from the Killitz Media sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | SaaS & apps |
| Length | 12 seconds |
| Good for | apps, developer tools, courses, games, launches, team products |
| Skip it for | luxury, food, health, older audiences who never played |
| The sample | Killitz Media, this project |
| Learned from | Coca-Cola "Video Game" (2006): a tough game hero does kind things, and the whole city changes. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Pixel Quest" style

**The style in one line:** A tiny old video game where the customer is the hero.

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

Playful and clever. It feels like a game from a shelf, but it tells a real story.

- **The customer is the hero. The product is what they pick up.**
- Every thing the hero takes makes the world better. *Why: you see what each feature is for.*
- The boss at the end is the real enemy, such as a deadline or a mess. The hero wins by being nice or smart, not with a sword.

## 3. The look

| | |
|---|---|
| The hero and the brand | Violet `#6e3ff3` |
| Night sky, top to bottom | `#1b1147` `#3f2590` `#8557ea` `#ff9ecb` `#ffc7a8` |
| Ground | `#3ddc97` on dark `#120b26` |
| Things to take | Yellow `#ffe66b`, blue `#3fb8ff`, pink `#ff7ab8` |
| The angry boss | `#ff4d5e`, and green when it is happy |
| Font | Your own letters, 5 by 7 pixels |

- **One pixel size for everything.** The game is 384 × 216, made exactly five times bigger with no smoothing. *Why: two sizes of pixels look fake at once.*
- About sixteen colors. Mix two colors with a checkered row, not with a gradient.
- Start on an empty white page. The colors arrive with the first thing the hero takes.
- Words are in a dark box with a white line, like in an old adventure game.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Characters, sounds or levels from real games
- Blur, glow and smooth gradients
- Lives, points and bars all over the screen
- Flashing the full screen

## 4. The movement

- 140 beats per minute, and the game runs at 30 pictures per second.
- The hero runs in two drawings. The world moves, the hero stays.
- New colors spread out from the hero in big square steps.
- Letters arrive one by one.
- Far things move slowly, near things move fast.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.75 s | An empty white page. A tiny hero runs. | "[HOW IT STARTS WITHOUT YOU]." ("EVERY AD STARTS EMPTY.") | Short, lonely notes |
| 1.75–3 s | The hero takes [FEATURE 1]. The sky gets color. | "+[FEATURE 1]" | A prize sound, drums start |
| 3–4.25 s | [FEATURE 2]. A city grows. | "THEN YOU PICK THINGS UP." | A prize sound, one step higher |
| 4.25–5 s | [FEATURE 3]. The ground dances to the music. | "+[FEATURE 3]" | The full tune |
| 5–6.35 s | The boss: [THE CUSTOMER'S ENEMY], big and angry | "OH NO. THE [ENEMY]!" | Low, ticking |
| 6.35–7.5 s | The hero gives it [SOMETHING NICE]. It smiles. | "IT ONLY WANTED [THAT]." | One pop, a happy run of notes |
| 7.5–8.3 s | A star flies out and fills the screen | | A long rise |
| 8.3–12 s | The logo builds itself from pixels | "[WHAT TO DO NOW]", and "PRESS START" blinks | The winning tune |

**6 seconds:** one thing to take, the boss, the logo.
**30 seconds:** three small levels, and the boss comes back as a friend.

## 6. The sound

An old game console: short square notes, a bass that jumps between low and high, small drums. A minor at the start, F major at the end. Every thing the hero takes plays the same three notes, each time a little higher.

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

- Draw on a small canvas first. Then copy it to the big one with `imageSmoothingEnabled = false`.
- Round every position to a whole pixel.
- Write the hero as rows of letters, one letter for each color. It is easy to read and to change.
- Turn your logo into pixels once: draw it small, then keep each pixel that is more than half full.
- Only the signature at the very end is drawn sharp.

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

- [ ] All pixels have the same size
- [ ] You can see what each thing is when it is 2 cm wide
- [ ] Every word stays long enough to read
- [ ] The hero never fights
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

- **A language course** (Education & culture): The hero opens doors with new words, and the last door speaks back. "Say it. It opens."
- **A walking app** (Health & fitness): The hero's map only grows when you walk. "Go and see the next screen."
- **An invoice tool** (Finance): A dragon sleeps on unpaid bills. The hero sends one polite note, and it gives them back. "Paid. No swords."
