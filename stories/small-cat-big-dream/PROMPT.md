<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Hard-Working Little Cat

A wet kitten finds work, and brings a fish home to its mother.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Social trends, 3D |
| Good for | food, family brands, banks, pet shops, charity |
| The famous one | [The AI cat family stories, the biggest story type on TikTok in 2026](https://www.revid.ai/case-studies/tiktok-2026-year-in-review) |

## What the famous one does

1. Start with a sad picture that everybody understands.
2. Show the work in quick, short scenes.
3. End with a gift for somebody else, not for the hero.

**Why it works:** We want the small one to win. And it wins for somebody it loves.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who works | a small orange kitten |
| The bad start | alone in a cardboard box in the rain |
| The job | cooks bowl after bowl in a tiny noodle shop, with a chef hat |
| What it brings home | a big fish with a red ribbon |
| Shape of the video | vertical 9:16 |
| Words at the end | Small steps. Big love. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A small orange kitten, alone in a cardboard box in the rain. It shakes.

**Look:** Soft, warm 3D cartoon with big eyes. Cold blue at the start, warm orange at the end.

**Light:** Cold street light, then warm kitchen light, then a golden lamp at home.

**Who is in the film:** A small orange kitten. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A wet kitten finds work, and brings a fish home to its mother.

**Look:** Soft, warm 3D cartoon with big eyes. Cold blue at the start, warm orange at the end.

**Camera:** At the height of the kitten. Slow in the sad and happy parts, quick in the work part.

**Light:** Cold street light, then warm kitchen light, then a golden lamp at home.

**Shots**

1. **0–2 s:** A small orange kitten, alone in a cardboard box in the rain. It shakes.
2. **2–4 s:** It cooks bowl after bowl in a tiny noodle shop, with a chef hat. The bowls go out faster and faster.
3. **4–6 s:** Evening. The kitten walks home with a big fish with a red ribbon, which is bigger than itself.
4. **6–8 s:** The mother cat opens the door. They hug. A heart goes up.

**Sound:** A sad piano, then a quick, cheerful rhythm, then the same piano melody, but warm.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** A hurt animal. Too much crying. A cat that changes its color between the scenes: use one picture as a reference. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Hard-Working Little Cat

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A wet kitten finds work, and brings a fish home to its mother.
- **Why it works:** We want the small one to win. And it wins for somebody it loves.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Small steps. Big love."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A small orange kitten, alone in a cardboard box in the rain. It shakes.
2. **2–4 s:** It cooks bowl after bowl in a tiny noodle shop, with a chef hat. The bowls go out faster and faster.
3. **4–6 s:** Evening. The kitten walks home with a big fish with a red ribbon, which is bigger than itself.
4. **6–8 s:** The mother cat opens the door. They hug. A heart goes up.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Soft, warm 3D cartoon with big eyes. Cold blue at the start, warm orange at the end.
- **Camera:** At the height of the kitten. Slow in the sad and happy parts, quick in the work part.
- **Light:** Cold street light, then warm kitchen light, then a golden lamp at home.
- **Sound:** A sad piano, then a quick, cheerful rhythm, then the same piano melody, but warm. Write it in code. Don't use a song that exists.
- **Avoid:** A hurt animal. Too much crying. A cat that changes its color between the scenes: use one picture as a reference.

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
