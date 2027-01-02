<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Fruit Soap Opera

A strawberry, a banana and a lime in a very serious love story.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Social trends, 3D |
| Good for | food shops, juice, snacks, series for your page, restaurants |
| The famous one | [The 2026 fruit drama series](https://en.wikipedia.org/wiki/Fruit_Love_Island) |

## What the famous one does

1. Play it completely straight. Nobody laughs.
2. Quick, hard zooms on each face.
3. Stop at the worst moment: to be continued.

**Why it works:** The feelings are real and the actors are fruit. People come back for the next part.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who is hurt | a strawberry with long eyelashes |
| Who did it | a banana with a red rose |
| Who walks in | a lime with an eyebrow up |
| Where | a terrace by the sea at sunset |
| Shape of the video | vertical 9:16 |
| Words at the end | To be continued. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A terrace by the sea at sunset. A banana with a red rose gives a strawberry with long eyelashes a flower. They look into each other's eyes.

**Look:** Glossy 3D cartoon. Fruit with faces, small arms and legs. Rich sunset colors, like a TV drama.

**Light:** Golden sunset. White flash at every shock.

**Who is in the film:** A strawberry with long eyelashes. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A strawberry, a banana and a lime in a very serious love story.

**Look:** Glossy 3D cartoon. Fruit with faces, small arms and legs. Rich sunset colors, like a TV drama.

**Camera:** Calm two-shot first. Then very fast zooms onto one face after another. Tilted a little.

**Light:** Golden sunset. White flash at every shock.

**Shots**

1. **0–2 s:** A terrace by the sea at sunset. A banana with a red rose gives a strawberry with long eyelashes a flower. They look into each other's eyes.
2. **2–4 s:** A lime with an eyebrow up walks in. Fast zoom on the first face: shock.
3. **4–6 s:** Fast zoom on the third: a cold smile. Fast zoom on the second: panic.
4. **6–8 s:** One tear rolls down. The color goes away. Everything stops.

**Sound:** Romantic piano, then a loud, dramatic chord for each zoom. A long, sad note at the end.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Kissing, fighting or hitting. Names or faces of real TV people. Copying a series that exists. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Fruit Soap Opera

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A strawberry, a banana and a lime in a very serious love story.
- **Why it works:** The feelings are real and the actors are fruit. People come back for the next part.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "To be continued."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A terrace by the sea at sunset. A banana with a red rose gives a strawberry with long eyelashes a flower. They look into each other's eyes.
2. **2–4 s:** A lime with an eyebrow up walks in. Fast zoom on the first face: shock.
3. **4–6 s:** Fast zoom on the third: a cold smile. Fast zoom on the second: panic.
4. **6–8 s:** One tear rolls down. The color goes away. Everything stops.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Glossy 3D cartoon. Fruit with faces, small arms and legs. Rich sunset colors, like a TV drama.
- **Camera:** Calm two-shot first. Then very fast zooms onto one face after another. Tilted a little.
- **Light:** Golden sunset. White flash at every shock.
- **Sound:** Romantic piano, then a loud, dramatic chord for each zoom. A long, sad note at the end. Write it in code. Don't use a song that exists.
- **Avoid:** Kissing, fighting or hitting. Names or faces of real TV people. Copying a series that exists.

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
