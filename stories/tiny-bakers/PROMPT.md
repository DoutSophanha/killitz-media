<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Tiny Crew on the Doughnut

A doughnut is a building site. A tiny crew paints it with icing.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Social trends, 3D |
| Good for | bakeries, cafés, restaurants, kitchens, building companies |
| The famous one | [The miniature world clips with tilt-shift and stop-motion looks](https://crepal.ai/blog/aivideo/aivideo-ai-stop-motion-generator-trend/) |

## What the famous one does

1. Use food as a landscape.
2. Give the tiny people real jobs.
3. Show the whole thing from start to finished.

**Why it works:** People love to see something get done, and even more when it is delicious.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| The big food | a giant doughnut on a white plate |
| Who works | four tiny bakers with white helmets |
| The big job | roll pink icing over it with paint rollers |
| The last touch | colorful sprinkles fall from the sky |
| Shape of the video | vertical 9:16 |
| Words at the end | Small crew. Big flavor. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A giant doughnut on a white plate, still plain. Four tiny bakers with white helmets arrive with a small truck and a ladder.

**Look:** Miniature 3D with a tilt-shift look. Soft pink background, shiny icing, toy-like tools, ladders and a small truck.

**Light:** Soft bakery light from the side. Shiny spots on the icing.

**Who is in the film:** A giant doughnut on a white plate. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A doughnut is a building site. A tiny crew paints it with icing.

**Look:** Miniature 3D with a tilt-shift look. Soft pink background, shiny icing, toy-like tools, ladders and a small truck.

**Camera:** Slow half circle around the plate, a little from above.

**Light:** Soft bakery light from the side. Shiny spots on the icing.

**Shots**

1. **0–2 s:** A giant doughnut on a white plate, still plain. Four tiny bakers with white helmets arrive with a small truck and a ladder.
2. **2–4 s:** They roll pink icing over it with paint rollers. One holds the ladder.
3. **4–6 s:** Colorful sprinkles fall from the sky. One catches a sprinkle.
4. **6–8 s:** It is done. The crew stands on top and lifts their helmets.

**Sound:** A happy march with small tools: tap, roll, squeak. A bell at the end.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Dirty food or insects. Real logos on the truck. Icing that moves through the people. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Tiny Crew on the Doughnut

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A doughnut is a building site. A tiny crew paints it with icing.
- **Why it works:** People love to see something get done, and even more when it is delicious.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Small crew. Big flavor."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A giant doughnut on a white plate, still plain. Four tiny bakers with white helmets arrive with a small truck and a ladder.
2. **2–4 s:** They roll pink icing over it with paint rollers. One holds the ladder.
3. **4–6 s:** Colorful sprinkles fall from the sky. One catches a sprinkle.
4. **6–8 s:** It is done. The crew stands on top and lifts their helmets.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Miniature 3D with a tilt-shift look. Soft pink background, shiny icing, toy-like tools, ladders and a small truck.
- **Camera:** Slow half circle around the plate, a little from above.
- **Light:** Soft bakery light from the side. Shiny spots on the icing.
- **Sound:** A happy march with small tools: tap, roll, squeak. A bell at the end. Write it in code. Don't use a song that exists.
- **Avoid:** Dirty food or insects. Real logos on the truck. Icing that moves through the people.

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
