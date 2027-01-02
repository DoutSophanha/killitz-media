<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Dark Case File

One lamp, one dark desk, one file. The camera finds the small thing that everybody missed.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Documentary, Paper |
| Good for | true stories, news channels, podcasts, lawyers, security products, history |
| The famous one | [Making a Murderer (2015)](https://en.wikipedia.org/wiki/Making_a_Murderer) |

## What the famous one does

1. Show the papers, not only the people who talk about them.
2. Give the viewer one new piece at a time, and let them guess.
3. Stay quiet and slow, so every small thing feels important.

**Why it works:** People love to solve a puzzle. When they see the proof with their own eyes, they stay until the end.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| What the file is about | a missing slice of birthday cake |
| The words that matter | the kitchen light was still on |
| The photo on the desk | a cake on a plate with one piece gone |
| Color of the marks | yellow marker and red pen |
| Shape of the video | vertical 9:16 |
| Words at the end | Every file has a secret. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A dark desk. The lamp swings and shows a file about a missing slice of birthday cake.

**Look:** Real paper on a dark wooden desk, seen from above. Old typed pages, a brown folder, instant photos, a paper note. Dark brown and black, with yellow marker and red pen as the only strong colors. Fine film grain.

**Light:** One warm desk lamp that swings a little. Everything outside its round pool of light is almost black. Dust floats in the light.

**Who is in the film:** A missing slice of birthday cake. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** One lamp, one dark desk, one file. The camera finds the small thing that everybody missed.

**Look:** Real paper on a dark wooden desk, seen from above. Old typed pages, a brown folder, instant photos, a paper note. Dark brown and black, with yellow marker and red pen as the only strong colors. Fine film grain.

**Camera:** Straight from above, slow and heavy. It glides close over the page, stops on the words, then slides to the photo.

**Light:** One warm desk lamp that swings a little. Everything outside its round pool of light is almost black. Dust floats in the light.

**Shots**

1. **0–2 s:** A dark desk. The lamp swings and shows a file about a missing slice of birthday cake.
2. **2–4 s:** Very close to the page. A marker slowly goes over the words that say: the kitchen light was still on.
3. **4–6 s:** The camera slides to a photo: a cake on a plate with one piece gone. A red pen draws a ring around the important part.
4. **6–8 s:** The camera pulls back. File, photo and note lie together in the light, and the top of the picture goes dark.

**Sound:** Low, dark drone, a clock, paper sliding, a marker on paper, one soft deep hit for each clue.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Blood, weapons, real people, real court papers. Shaky camera. Fast cuts. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Dark Case File

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** One lamp, one dark desk, one file. The camera finds the small thing that everybody missed.
- **Why it works:** People love to solve a puzzle. When they see the proof with their own eyes, they stay until the end.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Every file has a secret."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A dark desk. The lamp swings and shows a file about a missing slice of birthday cake.
2. **2–4 s:** Very close to the page. A marker slowly goes over the words that say: the kitchen light was still on.
3. **4–6 s:** The camera slides to a photo: a cake on a plate with one piece gone. A red pen draws a ring around the important part.
4. **6–8 s:** The camera pulls back. File, photo and note lie together in the light, and the top of the picture goes dark.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** Real paper on a dark wooden desk, seen from above. Old typed pages, a brown folder, instant photos, a paper note. Dark brown and black, with yellow marker and red pen as the only strong colors. Fine film grain.
- **Camera:** Straight from above, slow and heavy. It glides close over the page, stops on the words, then slides to the photo.
- **Light:** One warm desk lamp that swings a little. Everything outside its round pool of light is almost black. Dust floats in the light.
- **Sound:** Low, dark drone, a clock, paper sliding, a marker on paper, one soft deep hit for each clue. Write it in code. Don't use a song that exists.
- **Avoid:** Blood, weapons, real people, real court papers. Shaky camera. Fast cuts.

## How to build it

- One web page with Canvas 2D. Draw every piece of paper once, with grain, a light edge and a soft shadow, and then only move the pieces.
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
# Edit my clips like this: The Dark Case File

My clips, photos and sound are in this folder: [FOLDER]. Turn them into one short documentary video, vertical 9:16.

## The style

- **Pace:** Slow. One cut every 3 to 5 seconds. Hold on the important thing one second longer than feels normal.
- **Words on the screen:** Small white words at the bottom. The name of a place and the date come in like a typewriter.
- **Moves:** Slow push in on every still picture. A yellow marker goes over the words that matter, and a red ring around the important part of a photo.
- **Color:** Dark and a little cold. Take out 30 percent of the color, lower the shadows, add a soft dark edge and fine grain. Keep faces natural.
- **Sound:** A low drone under everything, one soft deep hit for a new fact, and two seconds of silence before the biggest one.
- **The last words:** "Every file has a secret."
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
