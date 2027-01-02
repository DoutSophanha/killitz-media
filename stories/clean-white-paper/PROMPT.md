<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Clean White Page

A very clean page explains one thing. A marker shows what to read, and a small drawing shows what it means.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | Documentary, Paper |
| Good for | schools, SaaS and apps, health, food, finance, anyone who has to explain something |
| The famous one | [Vox explainer videos](https://en.wikipedia.org/wiki/Vox_(website)) |

## What the famous one does

1. Ask one simple question at the start, and answer only that.
2. Mark the words on the page, so the eye knows where to look.
3. Turn the words into one small moving drawing.

**Why it works:** Clean pictures feel honest. People understand one idea fast, and they remember the drawing.

We took the idea, not the pictures. The clip, the characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| The question | why does bread rise |
| The words to mark | makes tiny bubbles of gas |
| The small drawing | a round dough that fills with bubbles and grows |
| Marker colors | soft yellow, light blue and pink |
| Shape of the video | vertical 9:16 |
| Words at the end | Make it simple. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A clean white page with the question: why does bread rise.

**Look:** A white page on a very light gray background. Big black serif title, lots of empty space, soft yellow, light blue and pink as marker lines. The drawing is flat and simple with one strong accent color.

**Light:** Bright and even, like a white studio. Only one very soft shadow under the page.

**Who is in the film:** Why does bread rise. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A very clean page explains one thing. A marker shows what to read, and a small drawing shows what it means.

**Look:** A white page on a very light gray background. Big black serif title, lots of empty space, soft yellow, light blue and pink as marker lines. The drawing is flat and simple with one strong accent color.

**Camera:** Straight in front and perfectly calm. It moves from the page to the drawing in one soft slide.

**Light:** Bright and even, like a white studio. Only one very soft shadow under the page.

**Shots**

1. **0–2 s:** A clean white page with the question: why does bread rise.
2. **2–4 s:** A marker goes over the words: makes tiny bubbles of gas.
3. **4–6 s:** The page slides away to the left and a round dough that fills with bubbles and grows comes in.
4. **6–8 s:** The drawing finishes its move. Much empty space above it.

**Sound:** Light, friendly music with soft piano notes, a small pop for every marker line, one page turn.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Dark colors, grain, more than one idea, small text, busy backgrounds. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Clean White Page

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A very clean page explains one thing. A marker shows what to read, and a small drawing shows what it means.
- **Why it works:** Clean pictures feel honest. People understand one idea fast, and they remember the drawing.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Make it simple."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A clean white page with the question: why does bread rise.
2. **2–4 s:** A marker goes over the words: makes tiny bubbles of gas.
3. **4–6 s:** The page slides away to the left and a round dough that fills with bubbles and grows comes in.
4. **6–8 s:** The drawing finishes its move. Much empty space above it.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** A white page on a very light gray background. Big black serif title, lots of empty space, soft yellow, light blue and pink as marker lines. The drawing is flat and simple with one strong accent color.
- **Camera:** Straight in front and perfectly calm. It moves from the page to the drawing in one soft slide.
- **Light:** Bright and even, like a white studio. Only one very soft shadow under the page.
- **Sound:** Light, friendly music with soft piano notes, a small pop for every marker line, one page turn. Write it in code. Don't use a song that exists.
- **Avoid:** Dark colors, grain, more than one idea, small text, busy backgrounds.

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
# Edit my clips like this: The Clean White Page

My clips, photos and sound are in this folder: [FOLDER]. Turn them into one short documentary video, vertical 9:16.

## The style

- **Pace:** Calm and even. One idea for each shot, one cut every 2 to 4 seconds, always on the start of a new sentence.
- **Words on the screen:** Big black words on a light background, never more than six at a time. Mark the important word with a soft color.
- **Moves:** Put people and things on a clean light background when you can. Slide from one idea to the next, all in the same direction.
- **Color:** Bright and clean. White that is really white, soft contrast, one accent color in the whole video.
- **Sound:** Light music at a low volume, small pops for words, and a clear voice in front.
- **The last words:** "Make it simple."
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
