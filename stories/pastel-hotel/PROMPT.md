<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Perfectly Even Picture

A pink hotel where everything is exactly in the middle, and one tiny delivery.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Movies, 2D |
| Good for | hotels, bakeries, gift boxes, beauty, small shops |
| The famous one | [The Grand Budapest Hotel (2014)](https://en.wikipedia.org/wiki/The_Grand_Budapest_Hotel) |

## What the famous one does

1. Put the camera exactly in front, so left and right are the same.
2. Use four soft colors and nothing else.
3. Move everything in straight lines: up, down, left, right.

**Why it works:** A picture that is this tidy feels like a toy box. People stop to look at the details.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who carries it | a small bellhop in a purple uniform |
| What they carry | a tall pile of pink boxes |
| The building | a grand pink hotel with many small windows |
| The four colors | pink, cream, purple and dark red |
| Shape of the video | vertical 9:16 |
| Words at the end | Everything in its place. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A grand pink hotel with many small windows, exactly in the middle of the picture. The windows light up one after another.

**Look:** Flat 2D storybook illustration, perfectly symmetrical. Only pink, cream, purple and dark red. Small, neat details in every window.

**Light:** Even and soft like a painted stage. Almost no shadows.

**Who is in the film:** A small bellhop in a purple uniform. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A pink hotel where everything is exactly in the middle, and one tiny delivery.

**Look:** Flat 2D storybook illustration, perfectly symmetrical. Only pink, cream, purple and dark red. Small, neat details in every window.

**Camera:** Locked exactly in front. It moves only in straight lines, and stops hard. No diagonal moves and no shake.

**Light:** Even and soft like a painted stage. Almost no shadows.

**Shots**

1. **0–2 s:** A grand pink hotel with many small windows, exactly in the middle of the picture. The windows light up one after another.
2. **2–4 s:** A small bellhop in a purple uniform walks in from the left with a tall pile of pink boxes, in a perfectly straight line.
3. **4–6 s:** A lift goes straight up through the middle of the building. We see every floor.
4. **6–8 s:** The top door opens. A small bellhop in a purple uniform stands in the center and hands over a tall pile of pink boxes. Everything is even again.

**Sound:** Plucked strings, a small bell, quick little footsteps on the beat.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Anything off center. Tilted camera. More than four colors. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Perfectly Even Picture

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A pink hotel where everything is exactly in the middle, and one tiny delivery.
- **Why it works:** A picture that is this tidy feels like a toy box. People stop to look at the details.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Everything in its place."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A grand pink hotel with many small windows, exactly in the middle of the picture. The windows light up one after another.
2. **2–4 s:** A small bellhop in a purple uniform walks in from the left with a tall pile of pink boxes, in a perfectly straight line.
3. **4–6 s:** A lift goes straight up through the middle of the building. We see every floor.
4. **6–8 s:** The top door opens. A small bellhop in a purple uniform stands in the center and hands over a tall pile of pink boxes. Everything is even again.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Flat 2D storybook illustration, perfectly symmetrical. Only pink, cream, purple and dark red. Small, neat details in every window.
- **Camera:** Locked exactly in front. It moves only in straight lines, and stops hard. No diagonal moves and no shake.
- **Light:** Even and soft like a painted stage. Almost no shadows.
- **Sound:** Plucked strings, a small bell, quick little footsteps on the beat. Write it in code. Don't use a song that exists.
- **Avoid:** Anything off center. Tilted camera. More than four colors.

## How to build it

- One web page with Canvas 2D. Build the picture from layers that move at different speeds.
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
