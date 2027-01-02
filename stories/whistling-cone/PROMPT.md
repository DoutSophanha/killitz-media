<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The 1930s Cartoon Walk

An ice cream cone with rubber legs walks through a town where everything bounces.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Animation, 2D |
| Good for | ice cream, snacks, candy, barbers, music |
| The famous one | [The Skeleton Dance (1929)](https://en.wikipedia.org/wiki/The_Skeleton_Dance) |

## What the famous one does

1. Arms and legs like rubber hoses, without elbows.
2. Everything moves up and down on the beat, houses too.
3. Black, white, film scratches and a round opening.

**Why it works:** It is silly and old, so it looks new between all the polished videos.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who walks | an ice cream cone with a face, white gloves and big shoes |
| What bounces | small houses and trees with faces |
| What it does | whistles, with small music notes |
| The little joke | it eats its own cherry |
| Shape of the video | vertical 9:16 |
| Words at the end | A walk worth whistling. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A black picture opens in a circle. An ice cream cone with a face, white gloves and big shoes walks in place.

**Look:** Black and white cartoon from about 1930. Thick ink lines, big round eyes, film grain, scratches, a small shake.

**Light:** Flat. Darker corners like an old projector.

**Who is in the film:** An ice cream cone with a face, white gloves and big shoes. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** An ice cream cone with rubber legs walks through a town where everything bounces.

**Look:** Black and white cartoon from about 1930. Thick ink lines, big round eyes, film grain, scratches, a small shake.

**Camera:** Straight from the side. The background goes by and repeats.

**Light:** Flat. Darker corners like an old projector.

**Shots**

1. **0–2 s:** A black picture opens in a circle. An ice cream cone with a face, white gloves and big shoes walks in place.
2. **2–4 s:** Small houses and trees with faces go by and bounce to the beat.
3. **4–6 s:** The hero whistles, with small music notes. A house whistles back.
4. **6–8 s:** It eats its own cherry, and winks at us.

**Sound:** Old, scratchy jazz with a whistle, a wood block for each step, a slide whistle for the joke.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Round mouse ears. Old, hurtful jokes about people. Color. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The 1930s Cartoon Walk

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** An ice cream cone with rubber legs walks through a town where everything bounces.
- **Why it works:** It is silly and old, so it looks new between all the polished videos.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "A walk worth whistling."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A black picture opens in a circle. An ice cream cone with a face, white gloves and big shoes walks in place.
2. **2–4 s:** Small houses and trees with faces go by and bounce to the beat.
3. **4–6 s:** The hero whistles, with small music notes. A house whistles back.
4. **6–8 s:** It eats its own cherry, and winks at us.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Black and white cartoon from about 1930. Thick ink lines, big round eyes, film grain, scratches, a small shake.
- **Camera:** Straight from the side. The background goes by and repeats.
- **Light:** Flat. Darker corners like an old projector.
- **Sound:** Old, scratchy jazz with a whistle, a wood block for each step, a slide whistle for the joke. Write it in code. Don't use a song that exists.
- **Avoid:** Round mouse ears. Old, hurtful jokes about people. Color.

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
