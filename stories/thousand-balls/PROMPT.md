<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# A Street Full of Color

Thousands of colored balls jump down a quiet street.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Ads, 3D |
| Good for | screens, paint, toys, candy, holidays |
| The famous one | [Sony Bravia's "Balls" ad (2005)](https://en.wikipedia.org/wiki/Bravia_(brand)) |

## What the famous one does

1. One simple thing, a thousand times.
2. Slow motion and a soft song.
3. A normal place makes it magic.

**Why it works:** There is no story to follow. It is just beautiful, so people look again.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| What jumps | thousands of small bouncing balls |
| The colors | red, blue, yellow, green, pink and white |
| Where | a steep, sunny street with pale houses |
| A small detail | a frog jumps out of a drain pipe |
| Shape of the video | vertical 9:16 |
| Words at the end | Color, let loose. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A steep, sunny street with pale houses. It is quiet. One ball jumps over the top.

**Look:** Bright, clean 3D. Pale street and houses, so that red, blue, yellow, green, pink and white stand out.

**Light:** Clear morning sun with a small shadow under each ball.

**Who is in the film:** Thousands of small bouncing balls. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** Thousands of colored balls jump down a quiet street.

**Look:** Bright, clean 3D. Pale street and houses, so that red, blue, yellow, green, pink and white stand out.

**Camera:** Low on the street, looking up the hill. Slow motion. Thousands of small bouncing balls fly past the lens.

**Light:** Clear morning sun with a small shadow under each ball.

**Shots**

1. **0–2 s:** A steep, sunny street with pale houses. It is quiet. One ball jumps over the top.
2. **2–4 s:** Then ten, then thousands of small bouncing balls, in red, blue, yellow, green, pink and white.
3. **4–6 s:** They come toward us in slow motion, over cars and under trees. A frog jumps out of a drain pipe.
4. **6–8 s:** The last ball rolls slowly to our feet and stops.

**Sound:** One quiet guitar and a soft voice without words. Hundreds of small, soft bounces.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Broken windows and people who get hit. Fast motion. San Francisco, as in the real ad. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: A Street Full of Color

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** Thousands of colored balls jump down a quiet street.
- **Why it works:** There is no story to follow. It is just beautiful, so people look again.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Color, let loose."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A steep, sunny street with pale houses. It is quiet. One ball jumps over the top.
2. **2–4 s:** Then ten, then thousands of small bouncing balls, in red, blue, yellow, green, pink and white.
3. **4–6 s:** They come toward us in slow motion, over cars and under trees. A frog jumps out of a drain pipe.
4. **6–8 s:** The last ball rolls slowly to our feet and stops.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Bright, clean 3D. Pale street and houses, so that red, blue, yellow, green, pink and white stand out.
- **Camera:** Low on the street, looking up the hill. Slow motion. Thousands of small bouncing balls fly past the lens.
- **Light:** Clear morning sun with a small shadow under each ball.
- **Sound:** One quiet guitar and a soft voice without words. Hundreds of small, soft bounces. Write it in code. Don't use a song that exists.
- **Avoid:** Broken windows and people who get hit. Fast motion. San Francisco, as in the real ad.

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
