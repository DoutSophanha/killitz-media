<!-- Made by kit/prompts.mjs. Change story.json, then run: npm run prompts -->

# The Runner Who Took a Car

A tired runner on a hot road sees a car, and has a very bad idea.

[![A picture from our clip](poster.jpg)](sample.mp4)

[Watch it wide](sample.mp4) · [Watch it vertical](sample-vertical.mp4) · [See the code](film.js)

| | |
|---|---|
| Group | 2.5D stories, 2.5D |
| Good for | sport, cars and transport, delivery, fitness, energy drinks, apps that save time |
| The true story | [Fred Lorz and the marathon of 1904](https://en.wikipedia.org/wiki/Fred_Lorz) |

**What really happened:** At the Olympic marathon in St. Louis in 1904, the runner Fred Lorz stopped after about nine miles and rode in his manager's car. Later he ran again, and crossed the finish line first. People found out, and Thomas Hicks became the winner.

## What makes it work

1. Show the problem with the whole body: red face, heavy legs, big eyes.
2. Let the eyes move first, then the head, then the body.
3. Let the joke happen without a word. The voice says only the dry facts.

**Why it works:** Everybody knows the feeling of wanting to cheat a little. We laugh because we know it from ourselves.

Our clip is a short cartoon of it, not a record. Check the facts again before you make your own. The characters and the music here are our own.

## Make it yours

The prompts below work as they are. To make your own, change these words:

| Part | In the prompt |
|---|---|
| Who is tired | a marathon runner in a red shirt with a white headband |
| The easy way | a very early open car with big wheels |
| The road | a hot, dusty country road with round trees |
| The words we hear | so he took a car |
| Shape of the video | vertical 9:16 |
| Words at the end | Nice try, runner. |
| Your brand | my brand name |

## Prompt 1: the first picture

Paste it into an AI picture tool. Make pictures until you like one.

````markdown
Make one still picture, vertical 9:16. It is the first frame of a short film.

**What we see:** A hot, dusty country road with round trees. A marathon runner in a red shirt with a white headband runs slower and slower, with the mouth wide open.

**Look:** 2.5D cartoon. A marathon runner in a red shirt with a white headband is a flat 2D drawing like a paper doll, with a thick dark outline and big round eyes. A very early open car with big wheels, the road and the hills are real 3D with soft clay colors and real shadows. Dust clouds are soft and round.

**Light:** Hot midday sun, warm sand colors, blue sky with small clouds.

**Who is in the film:** A marathon runner in a red shirt with a white headband. Show them clearly, so that I can use this picture as a reference for the other shots.

Leave empty space at the top. No words, no logos, no watermark.
````

## Prompt 2: the video

Paste it into an AI video tool, such as Veo, Kling, Runway or Seedance, together with your first picture. If your tool makes only short clips, make one shot at a time and use the last frame of one shot as the first frame of the next.

Every tool draws a bit differently, and no two results are the same. Our clip is drawn in code, so yours will look different from it.

````markdown
Make an 8 second video, vertical 9:16.

**Idea:** A tired runner on a hot road sees a car, and has a very bad idea.

**Look:** 2.5D cartoon. A marathon runner in a red shirt with a white headband is a flat 2D drawing like a paper doll, with a thick dark outline and big round eyes. A very early open car with big wheels, the road and the hills are real 3D with soft clay colors and real shadows. Dust clouds are soft and round.

**Camera:** It runs next to the hero, drops low when the car arrives, and then drives along with it. It never stops.

**Light:** Hot midday sun, warm sand colors, blue sky with small clouds.

**Shots**

1. **0–2 s:** A hot, dusty country road with round trees. A marathon runner in a red shirt with a white headband runs slower and slower, with the mouth wide open.
2. **2–4 s:** A very early open car with big wheels comes from behind. First the eyes of the hero go to the car, then the head.
3. **4–6 s:** One jump, and the hero sits in the back seat. The words appear: so he took a car.
4. **6–8 s:** They drive on together. The hero waves at us like a winner.

**Sound:** Funny brass and plucked strings, heavy steps and breath, an old horn, a rattling motor.

**Keep the same** in every shot: the characters, their clothes, the colors and the drawing style.

**Keep the top third calm** in the last two seconds. I will put words there later. Don't write any words in the picture.

**Avoid:** 3D people, real sport logos or rings, accidents, modern cars, a hero who looks mean. Extra fingers, warped faces, flicker, watermarks.
````

## Prompt 3: drawn in code

Paste it into an AI coding tool that can run code, such as Claude Code, Codex or Cursor. This is the way our clip was made.

````markdown
# Make a short story ad: The Runner Who Took a Car

Draw this film completely in code. No stock video, no photos, no AI video.

## The film

- **Idea:** A tired runner on a hot road sees a car, and has a very bad idea.
- **Why it works:** Everybody knows the feeling of wanting to cheat a little. We laugh because we know it from ourselves.
- **Length:** 8 seconds. Make vertical 9:16 first. Then make the other one (16:9 or 9:16) with its own layout, not a crop.
- **The words at the end:** "Nice try, runner."
- **The brand:** My brand name

## The shots

1. **0–2 s:** A hot, dusty country road with round trees. A marathon runner in a red shirt with a white headband runs slower and slower, with the mouth wide open.
2. **2–4 s:** A very early open car with big wheels comes from behind. First the eyes of the hero go to the car, then the head.
3. **4–6 s:** One jump, and the hero sits in the back seat. The words appear: so he took a car.
4. **6–8 s:** They drive on together. The hero waves at us like a winner.

In the last two seconds the words come in at the top, and the brand name at the bottom. Nothing busy behind them.

## The look

- **Style:** 2.5D cartoon. A marathon runner in a red shirt with a white headband is a flat 2D drawing like a paper doll, with a thick dark outline and big round eyes. A very early open car with big wheels, the road and the hills are real 3D with soft clay colors and real shadows. Dust clouds are soft and round.
- **Camera:** It runs next to the hero, drops low when the car arrives, and then drives along with it. It never stops.
- **Light:** Hot midday sun, warm sand colors, blue sky with small clouds.
- **Sound:** Funny brass and plucked strings, heavy steps and breath, an old horn, a rattling motor. Write it in code. Don't use a song that exists.
- **Avoid:** 3D people, real sport logos or rings, accidents, modern cars, a hero who looks mean.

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
