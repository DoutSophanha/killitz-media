<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# One Color in a Gray World

Everything is gray except one person, who walks against the crowd.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Movies, 2D |
| Good for | fashion, umbrellas and bags, personal brands, any product with one strong color |
| The famous one | [Schindler's List (1993)](https://en.wikipedia.org/wiki/Schindler's_List) |

## What the famous one does

1. Take the color out of the whole picture, and leave it on one thing.
2. Keep that one thing small at first, so people have to find it.
3. Let it move against everybody else.

**Why it works:** The eye goes to the only color by itself. You never have to say "look here".

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| The one in color | a person in a red coat with a red umbrella |
| The only color | bright red |
| Where it happens | a wet city street with tall gray buildings |
| Everybody else | gray people with gray umbrellas |
| Shape of the video | vertical 9:16 |
| Words at the end | Be the one they see. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A wet city street with tall gray buildings in the rain. Gray people with gray umbrellas all walk to the left. Nothing has color.

**Look:** Clean, flat 2D illustration with soft paper grain. Everything is in shades of gray. Only a person in a red coat with a red umbrella has color, and that color is bright red.

**Light:** Overcast, soft, no hard shadows. The wet ground mirrors everybody, and the one color shines in it.

**Who is in the film:** A person in a red coat with a red umbrella. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** Everything is gray except one person, who walks against the crowd.

**Look:** Clean, flat 2D illustration with soft paper grain. Everything is in shades of gray. Only a person in a red coat with a red umbrella has color, and that color is bright red.

**Camera:** Level and calm, from the side. It slides along with the hero at walking speed and comes a little closer in every shot.

**Light:** Overcast, soft, no hard shadows. The wet ground mirrors everybody, and the one color shines in it.

**Shots**

1. **0–2 s:** A wet city street with tall gray buildings in the rain. Gray people with gray umbrellas all walk to the left. Nothing has color.
2. **2–4 s:** Far away, between them, a person in a red coat with a red umbrella appears and walks to the right.
3. **4–6 s:** The camera follows. People pass close to the lens and hide the hero for a moment.
4. **6–8 s:** The crowd opens. A person in a red coat with a red umbrella stands out alone, and the color spreads into the reflection on the ground.

**Sound:** Soft rain, slow piano, footsteps. One warm string note when the crowd opens.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** A second color anywhere, even on signs or lights. A sad face. Fast cuts. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: One Color in a Gray World

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** Everything is gray except one person, who walks against the crowd.
- **Why it works:** The eye goes to the only color by itself. You never have to say "look here".
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Be the one they see."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A wet city street with tall gray buildings in the rain. Gray people with gray umbrellas all walk to the left. Nothing has color.
2. **2–4 s:** Far away, between them, a person in a red coat with a red umbrella appears and walks to the right.
3. **4–6 s:** The camera follows. People pass close to the lens and hide the hero for a moment.
4. **6–8 s:** The crowd opens. A person in a red coat with a red umbrella stands out alone, and the color spreads into the reflection on the ground.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Clean, flat 2D illustration with soft paper grain. Everything is in shades of gray. Only a person in a red coat with a red umbrella has color, and that color is bright red.
- **Camera:** Level and calm, from the side. It slides along with the hero at walking speed and comes a little closer in every shot.
- **Light:** Overcast, soft, no hard shadows. The wet ground mirrors everybody, and the one color shines in it.
- **Sound:** Soft rain, slow piano, footsteps. One warm string note when the crowd opens. Write it in code. Don't use a song that exists.
- **Avoid:** A second color anywhere, even on signs or lights. A sad face. Fast cuts.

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
