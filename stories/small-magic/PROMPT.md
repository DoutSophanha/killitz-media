<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Kid Who Tries Magic

A kid in a cape tries to move things with magic. At the third try, it works.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Ads, 3D |
| Good for | smart lamps, cars, remote controls, apps that do something by themselves |
| The famous one | [Volkswagen's "The Force" ad (2011)](https://en.wikipedia.org/wiki/The_Force_(advertisement)) |

## What the famous one does

1. Three tries. Two fail.
2. The kid is completely serious.
3. The product makes the magic happen, and only we know it.

**Why it works:** We laugh and we hope at the same time.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who tries | a serious kid with a red cape |
| What does not work | a plant, then a sleeping dog |
| What finally works | a floor lamp turns on by itself |
| Who really did it | a parent with a phone in the next room |
| Shape of the video | vertical 9:16 |
| Words at the end | Believe a bit longer. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A serious kid with a red cape lifts both hands toward the first of a plant, then a sleeping dog. Nothing happens.

**Look:** Clean 3D animation, soft clay, a cozy room in blue and warm colors.

**Light:** A dim evening room. Warm light fills it when the lamp goes on.

**Who is in the film:** A serious kid with a red cape. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A kid in a cape tries to move things with magic. At the third try, it works.

**Look:** Clean 3D animation, soft clay, a cozy room in blue and warm colors.

**Camera:** At the height of the kid, from the front. Each try has the same picture, so the joke is clear.

**Light:** A dim evening room. Warm light fills it when the lamp goes on.

**Shots**

1. **0–2 s:** A serious kid with a red cape lifts both hands toward the first of a plant, then a sleeping dog. Nothing happens.
2. **2–4 s:** The next one. Nothing happens. The shoulders go down.
3. **4–6 s:** One last try, with everything. A floor lamp turns on by itself.
4. **6–8 s:** The kid jumps back and looks at their own hands. Behind them: a parent with a phone in the next room, with a small smile.

**Sound:** Big, serious film drums for each try. Silence when nothing happens. A bright bell when it works.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** A black helmet, or any costume or music from a famous space film. A kid who cries. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Kid Who Tries Magic

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A kid in a cape tries to move things with magic. At the third try, it works.
- **Why it works:** We laugh and we hope at the same time.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Believe a bit longer."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A serious kid with a red cape lifts both hands toward the first of a plant, then a sleeping dog. Nothing happens.
2. **2–4 s:** The next one. Nothing happens. The shoulders go down.
3. **4–6 s:** One last try, with everything. A floor lamp turns on by itself.
4. **6–8 s:** The kid jumps back and looks at their own hands. Behind them: a parent with a phone in the next room, with a small smile.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Clean 3D animation, soft clay, a cozy room in blue and warm colors.
- **Camera:** At the height of the kid, from the front. Each try has the same picture, so the joke is clear.
- **Light:** A dim evening room. Warm light fills it when the lamp goes on.
- **Sound:** Big, serious film drums for each try. Silence when nothing happens. A bright bell when it works. Write it in code. Don't use a song that exists.
- **Avoid:** A black helmet, or any costume or music from a famous space film. A kid who cries.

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
