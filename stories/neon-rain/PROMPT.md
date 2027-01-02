<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# Warm Light in a Wet City

A dark, wet city of the future. One small noodle shop is still open.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Movies, 2D |
| Good for | restaurants, coffee, night shops, games, music |
| The famous one | [Blade Runner (1982)](https://en.wikipedia.org/wiki/Blade_Runner) |

## What the famous one does

1. Night, rain and neon. The wet street doubles every light.
2. Put the future far away and a small human place close.
3. Let steam and rain fill the air.

**Why it works:** The big, cold city makes the small, warm place feel like home.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who walks there | a person with a see-through umbrella |
| The warm place | a tiny noodle shop with a red lamp |
| The city | very tall dark towers with pink and blue neon signs |
| What is in the air | thin rain and steam |
| Shape of the video | vertical 9:16 |
| Words at the end | Still open. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** Very tall dark towers with pink and blue neon signs at night, thin rain and steam. A flying light crosses far away.

**Look:** Detailed 2D illustration, deep blue and purple night, pink and cyan neon, strong reflections on the ground.

**Light:** Only signs and windows. Cold pink and blue far away, warm orange from the shop.

**Who is in the film:** A person with a see-through umbrella. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A dark, wet city of the future. One small noodle shop is still open.

**Look:** Detailed 2D illustration, deep blue and purple night, pink and cyan neon, strong reflections on the ground.

**Camera:** Slow, level move from left to right. Something dark passes close to the lens now and then.

**Light:** Only signs and windows. Cold pink and blue far away, warm orange from the shop.

**Shots**

1. **0–2 s:** Very tall dark towers with pink and blue neon signs at night, thin rain and steam. A flying light crosses far away.
2. **2–4 s:** A person with a see-through umbrella walks past closed shops. The signs mirror on the wet ground.
3. **4–6 s:** A warm light falls on a person with a see-through umbrella. It is a tiny noodle shop with a red lamp.
4. **6–8 s:** A person with a see-through umbrella sits down. Steam comes up from a bowl. The city goes on behind.

**Sound:** Rain, a far train, a slow synth melody. A small bell when the shop door opens.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Readable brand names on the signs. Guns and police. Daylight. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: Warm Light in a Wet City

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A dark, wet city of the future. One small noodle shop is still open.
- **Why it works:** The big, cold city makes the small, warm place feel like home.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Still open."
- **The brand:** My brand name

## The shots

1. **0–2 s:** Very tall dark towers with pink and blue neon signs at night, thin rain and steam. A flying light crosses far away.
2. **2–4 s:** A person with a see-through umbrella walks past closed shops. The signs mirror on the wet ground.
3. **4–6 s:** A warm light falls on a person with a see-through umbrella. It is a tiny noodle shop with a red lamp.
4. **6–8 s:** A person with a see-through umbrella sits down. Steam comes up from a bowl. The city goes on behind.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Detailed 2D illustration, deep blue and purple night, pink and cyan neon, strong reflections on the ground.
- **Camera:** Slow, level move from left to right. Something dark passes close to the lens now and then.
- **Light:** Only signs and windows. Cold pink and blue far away, warm orange from the shop.
- **Sound:** Rain, a far train, a slow synth melody. A small bell when the shop door opens. Write it in code. Don't use a song that exists.
- **Avoid:** Readable brand names on the signs. Guns and police. Daylight.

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
