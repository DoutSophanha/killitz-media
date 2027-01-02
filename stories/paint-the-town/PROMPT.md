<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Gray Town Gets Its Color

Color explodes over gray apartment blocks, like fireworks in the day.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Ads, 3D |
| Good for | paint, screens, printers, city festivals, design tools |
| The famous one | [Sony Bravia's "Paint" ad (2006)](https://en.wikipedia.org/wiki/Paint_(advertisement)) |

## What the famous one does

1. Use real color in a dull place.
2. Cut the explosions to classical music.
3. Show no people, so that the color is the star.

**Why it works:** It is loud, quick and beautiful, and it feels real.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| The dull place | gray apartment blocks under a gray sky |
| What explodes | fountains of thick paint |
| The colors | pink, orange, yellow, green, blue and purple |
| How it looks after | every building has its own color and the sky is blue |
| Shape of the video | vertical 9:16 |
| Words at the end | Gray had its turn. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** Gray apartment blocks under a gray sky. Silence. A bird flies off.

**Look:** Clean 3D. Everything is gray at first, with thick, shiny paint.

**Light:** Flat gray day. The sun comes out with the color.

**Who is in the film:** Gray apartment blocks under a gray sky. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** Color explodes over gray apartment blocks, like fireworks in the day.

**Look:** Clean 3D. Everything is gray at first, with thick, shiny paint.

**Camera:** Wide and low, slowly round the buildings. Some bursts in slow motion.

**Light:** Flat gray day. The sun comes out with the color.

**Shots**

1. **0–2 s:** Gray apartment blocks under a gray sky. Silence. A bird flies off.
2. **2–4 s:** The first fountains of thick paint goes up from a roof. Then a second.
3. **4–6 s:** Pink, orange, yellow, green, blue and purple, everywhere, in time with the music.
4. **6–8 s:** The last drops fall. Every building has its own color and the sky is blue.

**Sound:** Fast classical music. Each burst lands on a beat, with a deep thump and a splash.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Fire, smoke and broken walls. Anything that looks like a war. A clown, like in the real ad. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Gray Town Gets Its Color

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** Color explodes over gray apartment blocks, like fireworks in the day.
- **Why it works:** It is loud, quick and beautiful, and it feels real.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Gray had its turn."
- **The brand:** My brand name

## The shots

1. **0–2 s:** Gray apartment blocks under a gray sky. Silence. A bird flies off.
2. **2–4 s:** The first fountains of thick paint goes up from a roof. Then a second.
3. **4–6 s:** Pink, orange, yellow, green, blue and purple, everywhere, in time with the music.
4. **6–8 s:** The last drops fall. Every building has its own color and the sky is blue.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Clean 3D. Everything is gray at first, with thick, shiny paint.
- **Camera:** Wide and low, slowly round the buildings. Some bursts in slow motion.
- **Light:** Flat gray day. The sun comes out with the color.
- **Sound:** Fast classical music. Each burst lands on a beat, with a deep thump and a splash. Write it in code. Don't use a song that exists.
- **Avoid:** Fire, smoke and broken walls. Anything that looks like a war. A clown, like in the real ad.

## How to build it

- One web page with three.js. Use soft materials, one main light with soft shadows, and rounded shapes.
- Every picture is a function of time: `draw(t)` always gives the same picture for the same `t`. No clocks and no `Math.random()`.
- Things speed up and slow down. Nothing starts or stops like a machine, unless the story wants it.
- Open the page in headless Chrome, take 30 pictures per second and send them to ffmpeg. Save H.264 with `yuv420p`.
- Write the music with `OfflineAudioContext`, at about -14 LUFS.
- **Ask me before you download or install anything.**

## Work in this order

1. Show me the shots as a table with my words in it. Wait for my OK.
2. Draw one still picture for each shot, in both sizes. Look at them yourself and fix what is wrong.
3. Make the music and the two videos.
4. Look at pictures from the finished videos. Check: is the story clear without sound? Can I read the words twice? Is every claim about the brand true?
5. Say honestly what you checked and what you didn't.
````
