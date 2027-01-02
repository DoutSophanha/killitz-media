<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Clay That Cannot Decide

One ball of clay becomes a fish, a star and a heart, without a cut.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Animation, 3D |
| Good for | creative tools, schools, bakeries, brands that do many things |
| The famous one | [The Sledgehammer music video (1986)](https://en.wikipedia.org/wiki/Sledgehammer_(Peter_Gabriel_song)) |

## What the famous one does

1. One piece of clay, always the same.
2. Press it together before it becomes the next thing.
3. Keep the fingerprints and the small jumps.

**Why it works:** Your eyes wait for the next shape. That keeps people until the end.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| First shape | a round ball |
| Second shape | a blue fish |
| Third shape | a yellow star |
| The last shape | a pink heart that beats |
| Shape of the video | vertical 9:16 |
| Words at the end | Be whatever you want. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A round ball, made of orange clay. It wobbles.

**Look:** Real clay stop-motion. Soft fingerprints, small bumps, 12 pictures each second. Plain cream background.

**Light:** One soft light from the side, like on a small table. Light shadow on the background.

**Who is in the film:** A round ball. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** One ball of clay becomes a fish, a star and a heart, without a cut.

**Look:** Real clay stop-motion. Soft fingerprints, small bumps, 12 pictures each second. Plain cream background.

**Camera:** Locked, straight on. The clay stays in the center.

**Light:** One soft light from the side, like on a small table. Light shadow on the background.

**Shots**

1. **0–2 s:** A round ball, made of orange clay. It wobbles.
2. **2–4 s:** It presses together, stretches and becomes a blue fish. It swims on the spot.
3. **4–6 s:** It folds and becomes a yellow star. It turns.
4. **6–8 s:** It melts together one last time and becomes a pink heart that beats.

**Sound:** Soft, wet clay sounds, a funky bass, a pop for each new shape.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Smooth computer plastic. A cut between two shapes. Faces of real people. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Clay That Cannot Decide

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** One ball of clay becomes a fish, a star and a heart, without a cut.
- **Why it works:** Your eyes wait for the next shape. That keeps people until the end.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Be whatever you want."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A round ball, made of orange clay. It wobbles.
2. **2–4 s:** It presses together, stretches and becomes a blue fish. It swims on the spot.
3. **4–6 s:** It folds and becomes a yellow star. It turns.
4. **6–8 s:** It melts together one last time and becomes a pink heart that beats.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Real clay stop-motion. Soft fingerprints, small bumps, 12 pictures each second. Plain cream background.
- **Camera:** Locked, straight on. The clay stays in the center.
- **Light:** One soft light from the side, like on a small table. Light shadow on the background.
- **Sound:** Soft, wet clay sounds, a funky bass, a pop for each new shape. Write it in code. Don't use a song that exists.
- **Avoid:** Smooth computer plastic. A cut between two shapes. Faces of real people.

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
