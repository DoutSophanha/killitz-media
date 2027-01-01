<!-- Made by kit/prompts.mjs. Change kit/prompt/styles/15-shadow-theatre.md, then run: npm run prompts -->

# Shadow Theatre

Black paper puppets in front of a warm lamp, and a story from grandmother.

[![A picture from the Riverlong sample ad](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Category | Travel & transport |
| Good for | travel, hotels, culture, tea and coffee, crafts, festivals |
| Skip it for | software screens, sales, products where color matters |
| The sample | Riverlong, a made-up company with slow river boats |
| Learned from | Lotte Reiniger "The Secret of the Marquise" (1922), a cut-paper shadow film for Nivea. [Sources](../../INSPIRATION.md) |

## Use it

1. Copy the prompt below.
2. Fill in the table in part 1.
3. Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. Open the tool in your project's folder, so it can read your real product.

## The prompt

````markdown
# Make a commercial in the "Shadow Theatre" style

**The style in one line:** Black paper puppets in front of a warm lamp, and a story from grandmother.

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

Old, warm and full of wonder. Somebody tells you a story in a dark room.

- **Somebody tells it.** "Grandmother said" is stronger than "we offer". *Why: we believe people, not companies.*
- Slow is the point. Let one thing cross the whole screen.
- One surprise in the water, one on land, one in the sky.

## 3. The look

| | |
|---|---|
| Lamp light, from the middle out | `#ffe7ab` `#ffc766` `#f2933a` `#b54a1b` `#5c1a0c` |
| Puppets | Black `#000000` |
| Moon | `#fff4c8` |
| Words | `#240b07` on the light, `#ffe7b5` on the dark |
| Font | A soft serif such as Fraunces SemiBold |

- **Everything is a shadow.** Puppets are black, and the light comes through small holes: scales, flowers, patterns on clothes. *Why: the holes show that they were cut by hand.*
- Far hills are lighter, near hills are darker.
- We see a little of the cloth in front of the lamp.
- Draw faces from the side, so the nose and chin are clear.
- Take patterns from a real place only if you know them well. If not, use simple leaves and flowers.

If I gave you a color or font in the table, use mine. Keep the same jobs: background, words, accent.

**Stay away from**

- Grey puppets, or puppets with a color
- Faces from the front
- Copying the holy figures of a real puppet tradition
- Fast cuts

## 4. The movement

- 76 beats per minute, like rowing.
- Puppets turn at their joints. They never bend like rubber.
- The boat rocks a little. Waves slide past each other at different speeds.
- The lamp is alive: its light changes a tiny bit all the time.
- The camera never moves. The world goes past.

## 5. The story

This is the 12 second version. Put my product in the [BRACKETS].

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–3.4 s | A dark cloth, and a lamp goes on. [THE TRAVELLERS] arrive. | "[SOMEONE] said [A PLAIN FACT]." ("Grandmother said the river was long.") | Wooden notes, a small gong, water |
| 3.4–5 s | Something huge passes very close: [WONDER 1] | "She never said" | A low drum |
| 5–6 s | [WONDER 2] stands on the bank. Birds fly. | | The gong, wings |
| 6–8 s | The moon rises behind it all | "it was this beautiful." | The first wide chord |
| 8–12 s | The moon holds the name. The elephant says hello. | "[NAME]", then "[SLOGAN]" ("Take the slow way.") | The tune comes home, one bell |

**6 seconds:** the moon is already up. One wonder, then the name.
**30 seconds:** a full night on the river, with one story for each bend.

## 6. The sound

Wooden notes, small gongs and one low drum. Use five notes only, around D, and end on a bright D major chord. Add water the whole time. Leave holes in the music for the big fish and for the moon. Don't copy a famous folk song.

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

- Canvas 2D. Draw each puppet once on its own small canvas, and cut the holes with "destination-out". Then you only move and turn the finished pieces.
- Draw all puppets on one empty layer. Put the lamp behind it, and give the layer a soft shadow.
- When a dark puppet is in front of something dark, let light in around it with a soft hole. If you don't, nobody will see it.
- Make the cloth once, from thin crossing lines.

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

- [ ] You can name every puppet from its outline
- [ ] Light comes through every hole
- [ ] No puppet sits on top of the words
- [ ] The moon is behind the hills, and the boat is in front of them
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

- **A tea house** (Food & drink): A tiger sits down opposite a tired traveller. Two cups, no words. "Everyone stops here."
- **A museum at night** (Education & culture): The puppets wait until the guard leaves, and then the whales come out. "Open late."
- **A lullaby app** (Health & fitness): The moon pulls a blanket of clouds over a city. "Lights out, everyone."
