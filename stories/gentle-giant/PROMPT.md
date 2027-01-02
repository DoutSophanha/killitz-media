<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Big One Is Kind

A very big creature comes up behind a very small one, and brings a flower.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Animation, 3D |
| Good for | big companies that want to sound friendly, toys, insurance, machines |
| The famous one | [The Iron Giant (1999)](https://en.wikipedia.org/wiki/The_Iron_Giant) |

## What the famous one does

1. Make us a little afraid first.
2. Then let the big one do something very small.
3. The size stays, the feeling turns around.

**Why it works:** The surprise is not that it is big. The surprise is that it is gentle.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| The giant | a huge, soft, green creature with small ears |
| The small one | a little round character with a red hat |
| Where | a green meadow with flowers and hills |
| What it brings | one pink flower |
| Shape of the video | vertical 9:16 |
| Words at the end | Big can be gentle. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A little round character with a red hat picks flowers in a green meadow with flowers and hills.

**Look:** Clean 3D animation, soft clay, friendly round shapes, bright spring colors.

**Light:** Sunny. The shadow of the giant falls over the small one first.

**Who is in the film:** A huge, soft, green creature with small ears. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A very big creature comes up behind a very small one, and brings a flower.

**Look:** Clean 3D animation, soft clay, friendly round shapes, bright spring colors.

**Camera:** Low, at the height of the small one. It looks up when the giant comes.

**Light:** Sunny. The shadow of the giant falls over the small one first.

**Shots**

1. **0–2 s:** A little round character with a red hat picks flowers in a green meadow with flowers and hills.
2. **2–4 s:** The ground shakes. A big shadow falls over the grass.
3. **4–6 s:** A huge, soft, green creature with small ears stands there. A little round character with a red hat does not move.
4. **6–8 s:** The giant bends down, very slowly, and holds out one pink flower. A bird sits on its head.

**Sound:** Happy birds. Deep steps that come closer. Silence. Then a soft, warm melody.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Teeth, claws and roaring. A robot, or a gray creature with a belly pattern like the famous ones. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Big One Is Kind

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A very big creature comes up behind a very small one, and brings a flower.
- **Why it works:** The surprise is not that it is big. The surprise is that it is gentle.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Big can be gentle."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A little round character with a red hat picks flowers in a green meadow with flowers and hills.
2. **2–4 s:** The ground shakes. A big shadow falls over the grass.
3. **4–6 s:** A huge, soft, green creature with small ears stands there. A little round character with a red hat does not move.
4. **6–8 s:** The giant bends down, very slowly, and holds out one pink flower. A bird sits on its head.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Clean 3D animation, soft clay, friendly round shapes, bright spring colors.
- **Camera:** Low, at the height of the small one. It looks up when the giant comes.
- **Light:** Sunny. The shadow of the giant falls over the small one first.
- **Sound:** Happy birds. Deep steps that come closer. Silence. Then a soft, warm melody. Write it in code. Don't use a song that exists.
- **Avoid:** Teeth, claws and roaring. A robot, or a gray creature with a belly pattern like the famous ones.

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
