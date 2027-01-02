<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Photo With Depth

An old family photo lies on a table. Then every layer starts to move, and we go inside the moment.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Documentary, 2D |
| Good for | family gifts, charity, museums, companies with a long history, wedding and travel |
| The famous one | [The Ken Burns effect](https://en.wikipedia.org/wiki/Ken_Burns_effect) |

## What the famous one does

1. Move slowly across a still photo, so it feels alive.
2. Start wide and end on a face, or the other way round.
3. Cut the photo into layers, and let the near ones move more than the far ones.

**Why it works:** Everybody has old photos. When one starts to move, it feels like a memory that comes back.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who is in the photo | a parent and a small child next to a bicycle |
| Where they are | a quiet village street with small houses |
| How old the photo looks | like the 1940s |
| Where the photo lies | an old wooden table |
| Shape of the video | vertical 9:16 |
| Words at the end | One photo. A whole life. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** On an old wooden table lies an old photo of a parent and a small child next to a bicycle.

**Look:** One old photo in warm brown tones with a white paper border, soft grain and small scratches. Like the 1940s. The people, the trees, the houses and the hills are separate layers with real space between them.

**Light:** Soft sun from behind the houses. Once, a warm light leak runs over the picture.

**Who is in the film:** A parent and a small child next to a bicycle. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** An old family photo lies on a table. Then every layer starts to move, and we go inside the moment.

**Look:** One old photo in warm brown tones with a white paper border, soft grain and small scratches. Like the 1940s. The people, the trees, the houses and the hills are separate layers with real space between them.

**Camera:** Very slow push forward through the photo. Near layers move fast, far layers almost not at all.

**Light:** Soft sun from behind the houses. Once, a warm light leak runs over the picture.

**Shots**

1. **0–2 s:** On an old wooden table lies an old photo of a parent and a small child next to a bicycle.
2. **2–4 s:** We come closer, and the border of the photo leaves the picture.
3. **4–6 s:** We are inside. In a quiet village street with small houses the layers move apart and dust floats in the sun.
4. **6–8 s:** Grass moves close to the lens, and the camera stops near a parent and a small child next to a bicycle.

**Sound:** One click of an old camera, warm strings or a soft piano, very quiet birds.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Faces that change or melt, people who suddenly walk or talk, strong colors, fast zoom. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Photo With Depth

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** An old family photo lies on a table. Then every layer starts to move, and we go inside the moment.
- **Why it works:** Everybody has old photos. When one starts to move, it feels like a memory that comes back.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "One photo. A whole life."
- **The brand:** My brand name

## The shots

1. **0–2 s:** On an old wooden table lies an old photo of a parent and a small child next to a bicycle.
2. **2–4 s:** We come closer, and the border of the photo leaves the picture.
3. **4–6 s:** We are inside. In a quiet village street with small houses the layers move apart and dust floats in the sun.
4. **6–8 s:** Grass moves close to the lens, and the camera stops near a parent and a small child next to a bicycle.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** One old photo in warm brown tones with a white paper border, soft grain and small scratches. Like the 1940s. The people, the trees, the houses and the hills are separate layers with real space between them.
- **Camera:** Very slow push forward through the photo. Near layers move fast, far layers almost not at all.
- **Light:** Soft sun from behind the houses. Once, a warm light leak runs over the picture.
- **Sound:** One click of an old camera, warm strings or a soft piano, very quiet birds. Write it in code. Don't use a song that exists.
- **Avoid:** Faces that change or melt, people who suddenly walk or talk, strong colors, fast zoom.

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

## Prompt 4: edit your own clips

You already have videos, photos or a recording? Put them in one folder, open an AI coding tool there, such as Claude Code, Codex or Cursor, and paste this. It needs ffmpeg, a free tool for video.

````markdown
# Edit my clips like this: The Photo With Depth

My clips, photos and sound are in this folder: [FOLDER]. Turn them into one short documentary video, vertical 9:16.

## The style

- **Pace:** Very slow. Every photo stays for four to seven seconds. Soft crossfades of half a second, and cut to black only once.
- **Words on the screen:** Few words. A year and a place in small white letters, and one sentence per photo at most.
- **Moves:** Cut people out of the background, fill the hole behind them, and move the layers apart while you push in. Move only 5 to 10 percent. Never change a face.
- **Color:** Keep the color of the old photo. Add warm light, fine grain and a soft dark edge to all of them, so they fit together.
- **Sound:** Piano or strings, one camera click for a new photo, and the quiet sound of the place.
- **The last words:** "One photo. A whole life."
- **The name at the end:** My brand name

## Rules

- Never change my files. Make copies in a new folder, and save the video there.
- Use only what is in my folder. If you need more, ask me. I must have the right to use every picture, sound and song.
- Don't invent facts, dates, names, documents or quotes. If something is played or drawn again, write "reconstruction" on it.
- Don't change what a person says by cutting their words. Hide private names, numbers and addresses.
- Ask me before you download or install anything.

## Work in this order

1. Look at every file with ffprobe, and at one picture every two seconds. Write down all spoken words with their times, if you have a tool for it.
2. Tell me the story in three sentences: the question, the turn, the answer. Then show me a table with time, clip, words and sound for every cut. Wait for my OK.
3. Cut it with ffmpeg, or with a small program that makes the pictures. Put the strongest moment in the first two seconds.
4. Add the moves, the words, the color and the sound. Keep words inside the middle 80 percent of the picture, so no button hides them.
5. Save H.264 with `yuv420p`, 30 pictures per second, 1080x1920 for vertical or 1920x1080 for wide, and the sound at about -14 LUFS.
6. Look at one picture per second of the finished video. Is everything easy to read on a phone? Is the story clear without sound? Is every fact true? Fix it, then tell me honestly what you could not check.
````
