<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Garden Camera at 3 a.m.

A garden camera films what the animals do when nobody is there.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Social trends, 3D |
| Good for | cameras and smart homes, pet food, gardens, toys, hotels |
| The famous one | [The fake security camera clips, such as the bunnies on a trampoline](https://kenerateai.com/blogs/viral-ai-video-trends) |

## What the famous one does

1. Make it look like a cheap camera: high, still, gray-green, with a clock.
2. Nothing happens for one second.
3. The animals stop and look at the camera.

**Why it works:** It feels as if we found it ourselves.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who comes | two rabbits and a fox |
| What they find | a big round trampoline |
| Where | a garden with a wooden fence |
| Who watches | a raccoon that claps |
| Shape of the video | vertical 9:16 |
| Words at the end | What happens when you sleep? |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A garden with a wooden fence at 03:12. Nothing moves.

**Look:** Night camera picture in gray-green, grainy, a bit too bright in the middle, dark corners, fine lines.

**Light:** Flat light from the camera itself. The eyes of the animals shine.

**Who is in the film:** Two rabbits and a fox. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A garden camera films what the animals do when nobody is there.

**Look:** Night camera picture in gray-green, grainy, a bit too bright in the middle, dark corners, fine lines.

**Camera:** Locked, high on the wall, wide lens, tilted a little. It never moves.

**Light:** Flat light from the camera itself. The eyes of the animals shine.

**Shots**

1. **0–2 s:** A garden with a wooden fence at 03:12. Nothing moves.
2. **2–4 s:** Two rabbits and a fox walk in from the side and look at a big round trampoline.
3. **4–6 s:** They jump, higher and higher. One does a flip. A raccoon that claps.
4. **6–8 s:** They all stop and look right at us.

**Sound:** Quiet night hum and crickets. Springs of the trampoline. No music.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Telling people that it is real: add "made with AI". Hurt animals. Moving the camera. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Garden Camera at 3 a.m.

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A garden camera films what the animals do when nobody is there.
- **Why it works:** It feels as if we found it ourselves.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "What happens when you sleep?"
- **The brand:** My brand name

## The shots

1. **0–2 s:** A garden with a wooden fence at 03:12. Nothing moves.
2. **2–4 s:** Two rabbits and a fox walk in from the side and look at a big round trampoline.
3. **4–6 s:** They jump, higher and higher. One does a flip. A raccoon that claps.
4. **6–8 s:** They all stop and look right at us.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Night camera picture in gray-green, grainy, a bit too bright in the middle, dark corners, fine lines.
- **Camera:** Locked, high on the wall, wide lens, tilted a little. It never moves.
- **Light:** Flat light from the camera itself. The eyes of the animals shine.
- **Sound:** Quiet night hum and crickets. Springs of the trampoline. No music. Write it in code. Don't use a song that exists.
- **Avoid:** Telling people that it is real: add "made with AI". Hurt animals. Moving the camera.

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
