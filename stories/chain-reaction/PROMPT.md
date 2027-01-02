<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# One Push Starts It All

Dominoes, a ball, a seesaw and a lamp. One touch, one shot.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Ads, 3D |
| Good for | machines, software with many steps, cars, tools, science |
| The famous one | [Honda's "Cog" ad (2003)](https://en.wikipedia.org/wiki/Cog_(advertisement)) |

## What the famous one does

1. One thing starts the next. Never cut.
2. Use different moves: fall, roll, tip, fly.
3. Almost fail one time.

**Why it works:** Nobody can leave before the last piece falls.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| The first touch | one finger pushes a domino |
| What it runs through | colored wooden dominoes, a ball on a ramp, a seesaw |
| Where it nearly stops | the ball gets slow at the edge |
| What happens last | a lamp turns on |
| Shape of the video | vertical 9:16 |
| Words at the end | One push is enough. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** One finger pushes a domino. The row starts to fall.

**Look:** Clean 3D with real wood and painted toys, on a plain, warm floor.

**Light:** Soft daylight. When a lamp turns on, the room gets darker and warm.

**Who is in the film:** One finger pushes a domino. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** Dominoes, a ball, a seesaw and a lamp. One touch, one shot.

**Look:** Clean 3D with real wood and painted toys, on a plain, warm floor.

**Camera:** One long shot from the side. It goes along with the action, and it is never late.

**Light:** Soft daylight. When a lamp turns on, the room gets darker and warm.

**Shots**

1. **0–2 s:** One finger pushes a domino. The row starts to fall.
2. **2–4 s:** Colored wooden dominoes, a ball on a ramp, a seesaw. Each one starts the next, in one shot.
3. **4–6 s:** The ball gets slow at the edge. Silence. Then it tips over.
4. **6–8 s:** A lamp turns on.

**Sound:** No music at first, only the real sounds: clack, roll, tip. The sounds turn into a rhythm. A warm chord at the end.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** A cut. Parts that move without a reason. Car parts, like the real ad. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: One Push Starts It All

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** Dominoes, a ball, a seesaw and a lamp. One touch, one shot.
- **Why it works:** Nobody can leave before the last piece falls.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "One push is enough."
- **The brand:** My brand name

## The shots

1. **0–2 s:** One finger pushes a domino. The row starts to fall.
2. **2–4 s:** Colored wooden dominoes, a ball on a ramp, a seesaw. Each one starts the next, in one shot.
3. **4–6 s:** The ball gets slow at the edge. Silence. Then it tips over.
4. **6–8 s:** A lamp turns on.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Clean 3D with real wood and painted toys, on a plain, warm floor.
- **Camera:** One long shot from the side. It goes along with the action, and it is never late.
- **Light:** Soft daylight. When a lamp turns on, the room gets darker and warm.
- **Sound:** No music at first, only the real sounds: clack, roll, tip. The sounds turn into a rhythm. A warm chord at the end. Write it in code. Don't use a song that exists.
- **Avoid:** A cut. Parts that move without a reason. Car parts, like the real ad.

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
