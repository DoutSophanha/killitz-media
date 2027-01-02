<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Line on the Map

A red line travels over an old map, with a small plane in front.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Movies, Paper |
| Good for | travel, shipping, coffee and food with a long way behind it, events on tour |
| The famous one | [Raiders of the Lost Ark (1981)](https://en.wikipedia.org/wiki/Raiders_of_the_Lost_Ark) |

## What the famous one does

1. Show a long trip as one moving line.
2. Put pictures of the real places on top of the map.
3. Stop for a moment in every place.

**Why it works:** Ten hours of travel become five seconds, and nobody is lost.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| What travels | a small old propeller plane |
| The start | a harbor town |
| On the way | mountains, a desert with a camel, a green island |
| The end | a small beach with one palm tree |
| Shape of the video | vertical 9:16 |
| Words at the end | The long way is the story. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A finger taps a harbor town on the map. A small old propeller plane takes off and a red line starts behind it.

**Look:** Old paper map in warm brown and cream, folded lines, ink drawings of mountains and waves, one bold red line.

**Light:** Warm lamp light over a table. Soft shadow under the vehicle.

**Who is in the film:** A small old propeller plane. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A red line travels over an old map, with a small plane in front.

**Look:** Old paper map in warm brown and cream, folded lines, ink drawings of mountains and waves, one bold red line.

**Camera:** From above, close to the paper. It follows the vehicle and turns a little with it.

**Light:** Warm lamp light over a table. Soft shadow under the vehicle.

**Shots**

1. **0–2 s:** A finger taps a harbor town on the map. A small old propeller plane takes off and a red line starts behind it.
2. **2–4 s:** The line crosses mountains, a desert with a camel, a green island. Small paper pictures stand up where it goes by.
3. **4–6 s:** A storm cloud made of cotton. The plane shakes and comes through.
4. **6–8 s:** The line stops at a small beach with one palm tree, with a small red cross.

**Sound:** A brave march on small drums and a flute. A propeller. Paper that moves.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Real country borders and names, unless they are right. A hat and a whip. A modern map app. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Line on the Map

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A red line travels over an old map, with a small plane in front.
- **Why it works:** Ten hours of travel become five seconds, and nobody is lost.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "The long way is the story."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A finger taps a harbor town on the map. A small old propeller plane takes off and a red line starts behind it.
2. **2–4 s:** The line crosses mountains, a desert with a camel, a green island. Small paper pictures stand up where it goes by.
3. **4–6 s:** A storm cloud made of cotton. The plane shakes and comes through.
4. **6–8 s:** The line stops at a small beach with one palm tree, with a small red cross.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Old paper map in warm brown and cream, folded lines, ink drawings of mountains and waves, one bold red line.
- **Camera:** From above, close to the paper. It follows the vehicle and turns a little with it.
- **Light:** Warm lamp light over a table. Soft shadow under the vehicle.
- **Sound:** A brave march on small drums and a flute. A propeller. Paper that moves. Write it in code. Don't use a song that exists.
- **Avoid:** Real country borders and names, unless they are right. A hat and a whip. A modern map app.

## How to build it

- One web page with Canvas 2D. Draw every piece of paper once, with grain, a light edge and a soft shadow, and then only move the pieces.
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
