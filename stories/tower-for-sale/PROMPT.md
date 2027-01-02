<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Tower for Sale

A very elegant person sells something very big. It does not belong to them.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | 2.5D stories, 2.5D |
| Good for | banks and finance, contracts and law apps, security, real estate, schools |
| The true story | [Victor Lustig and the Eiffel Tower, 1925](https://en.wikipedia.org/wiki/Victor_Lustig) |

**What really happened:** In 1925 Victor Lustig came to Paris, said that he worked for the government, and sold the Eiffel Tower to a dealer as old metal. Then he left the country. Later he tried it a second time.

## What makes it work

1. Put the thing that is sold in the middle, behind both people, in every shot.
2. Show the deal with two simple things: a paper and a bag.
3. Let one person run away while the other is still happy.

**Why it works:** We see the trick before the buyer does. It is funny, and everybody remembers the lesson.

Our clip is a short cartoon of it, not a record. Check the facts again before you make your own. The characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who sells | a thin person with a top hat, a dark suit and a red tie |
| Who buys | a round, happy person with a brown hat and a mustard coat |
| What is sold | a very tall iron tower |
| The words we hear | it was not his tower |
| Shape of the video | vertical 9:16 |
| Words at the end | Read before you sign. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A thin person with a top hat, a dark suit and a red tie points up at a very tall iron tower. A round, happy person with a brown hat and a mustard coat looks up with big eyes.

**Look:** 2.5D cartoon. A thin person with a top hat, a dark suit and a red tie and a round, happy person with a brown hat and a mustard coat are flat 2D drawings like paper dolls, with a thick dark outline and big round eyes. A very tall iron tower stands in a real 3D park with two rows of round trees, soft clay colors and real shadows.

**Light:** Clear morning sun from the left, green grass, light blue sky.

**Who is in the film:** A thin person with a top hat, a dark suit and a red tie. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A very elegant person sells something very big. It does not belong to them.

**Look:** 2.5D cartoon. A thin person with a top hat, a dark suit and a red tie and a round, happy person with a brown hat and a mustard coat are flat 2D drawings like paper dolls, with a thick dark outline and big round eyes. A very tall iron tower stands in a real 3D park with two rows of round trees, soft clay colors and real shadows.

**Camera:** Low at the start, so the tower looks huge. Then a slow half circle, and back until the buyer looks very small. It never stops.

**Light:** Clear morning sun from the left, green grass, light blue sky.

**Shots**

1. **0–2 s:** A thin person with a top hat, a dark suit and a red tie points up at a very tall iron tower. A round, happy person with a brown hat and a mustard coat looks up with big eyes.
2. **2–4 s:** They trade: a paper for a bag full of money. A sign that says SOLD falls from above.
3. **4–6 s:** The seller tiptoes away with the bag and then runs. The words appear: it was not his tower.
4. **6–8 s:** The buyer stands alone under the huge tower, reads the paper again, and the eyes get bigger.

**Sound:** Small street band with a light beat, a pen on paper, a cash bell, quick little steps.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** Real money notes, real company names, 3D people, violence, a mean laugh. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Tower for Sale

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A very elegant person sells something very big. It does not belong to them.
- **Why it works:** We see the trick before the buyer does. It is funny, and everybody remembers the lesson.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Read before you sign."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A thin person with a top hat, a dark suit and a red tie points up at a very tall iron tower. A round, happy person with a brown hat and a mustard coat looks up with big eyes.
2. **2–4 s:** They trade: a paper for a bag full of money. A sign that says SOLD falls from above.
3. **4–6 s:** The seller tiptoes away with the bag and then runs. The words appear: it was not his tower.
4. **6–8 s:** The buyer stands alone under the huge tower, reads the paper again, and the eyes get bigger.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** 2.5D cartoon. A thin person with a top hat, a dark suit and a red tie and a round, happy person with a brown hat and a mustard coat are flat 2D drawings like paper dolls, with a thick dark outline and big round eyes. A very tall iron tower stands in a real 3D park with two rows of round trees, soft clay colors and real shadows.
- **Camera:** Low at the start, so the tower looks huge. Then a slow half circle, and back until the buyer looks very small. It never stops.
- **Light:** Clear morning sun from the left, green grass, light blue sky.
- **Sound:** Small street band with a light beat, a pen on paper, a cash bell, quick little steps. Write it in code. Don't use a song that exists.
- **Avoid:** Real money notes, real company names, 3D people, violence, a mean laugh.

## How to build it

- One web page with three.js for the place, with soft materials and one main light. Draw every person on a Canvas 2D, put it on a flat plane that turns toward the camera, and let it throw a shadow.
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
