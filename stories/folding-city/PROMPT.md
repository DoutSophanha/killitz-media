<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The City That Folds

The street in front of you lifts up and becomes the sky.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Movies, 3D |
| Good for | property, travel, tech, cars, architects |
| The famous one | [Inception (2010)](https://en.wikipedia.org/wiki/Inception) |

## What the famous one does

1. Start with a street that everybody knows.
2. Bend it slowly along one clean line.
3. Put one small, calm person in front to show the size.

**Why it works:** One impossible move, done slowly, is stronger than a hundred effects.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who is watching | a small person in a yellow coat |
| The city | a clean modern city with a long straight road |
| The colors | white buildings, blue windows, green trees |
| Time of day | early morning |
| Shape of the video | vertical 9:16 |
| Words at the end | Bend the rules. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A small person in a yellow coat stands on the road in a clean modern city with a long straight road. Cars go by.

**Look:** Clean 3D model of a city, simple shapes, neat rows of windows. White buildings, blue windows, green trees.

**Light:** Early morning. Long soft shadows that move over the houses when the street lifts.

**Who is in the film:** A small person in a yellow coat. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** The street in front of you lifts up and becomes the sky.

**Look:** Clean 3D model of a city, simple shapes, neat rows of windows. White buildings, blue windows, green trees.

**Camera:** Low behind the hero, then slowly backward and up, so that we see the whole fold.

**Light:** Early morning. Long soft shadows that move over the houses when the street lifts.

**Shots**

1. **0–2 s:** A small person in a yellow coat stands on the road in a clean modern city with a long straight road. Cars go by.
2. **2–4 s:** Far away, the road starts to lift like a page.
3. **4–6 s:** The street stands straight up, then bends over the hero. The cars keep driving.
4. **6–8 s:** The city is above and below. A small person in a yellow coat looks up at the people who look down.

**Sound:** One deep, slow horn note that grows. Far away, a low rumble. Then silence and a bird.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Broken buildings, dust and fire. People in danger. A shaking camera. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The City That Folds

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** The street in front of you lifts up and becomes the sky.
- **Why it works:** One impossible move, done slowly, is stronger than a hundred effects.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Bend the rules."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A small person in a yellow coat stands on the road in a clean modern city with a long straight road. Cars go by.
2. **2–4 s:** Far away, the road starts to lift like a page.
3. **4–6 s:** The street stands straight up, then bends over the hero. The cars keep driving.
4. **6–8 s:** The city is above and below. A small person in a yellow coat looks up at the people who look down.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Clean 3D model of a city, simple shapes, neat rows of windows. White buildings, blue windows, green trees.
- **Camera:** Low behind the hero, then slowly backward and up, so that we see the whole fold.
- **Light:** Early morning. Long soft shadows that move over the houses when the street lifts.
- **Sound:** One deep, slow horn note that grows. Far away, a low rumble. Then silence and a bird. Write it in code. Don't use a song that exists.
- **Avoid:** Broken buildings, dust and fire. People in danger. A shaking camera.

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
