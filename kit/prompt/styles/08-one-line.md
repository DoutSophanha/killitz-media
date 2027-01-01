---
name: One Line
line: A single line that never lifts draws the whole story.
good: services, delivery, education, charities, how something works
skip: products where the look is the point
sample: Pedal
about: made-up coffee by bike
category: Food & drink
learned: UPS "Whiteboard" (2007), one person and one marker, explaining a big service
---
## Feeling

Light, clever and human. Like someone explains it to you on a napkin.

- **The line never breaks.** It goes from the first thing to the last. *Why: people follow it with their eyes and want to know where it ends.*
- **The order of the drawing is the story.** Where it starts, how it travels, where it arrives.
- Draw only what you need to know the thing. A bike is two circles and a frame.

## Look

| | |
|---|---|
| Paper | `#faf6ee` |
| Line | `#17202b`, the same width everywhere, round ends |
| One spot of color | `#ff5436` |
| Words | The same dark color as the line, Geist SemiBold |

- At most one flat spot of color for each thing, placed a little off the line, like a cheap print. *Why: it says what matters in the drawing.*
- No fills, no shadows, no second line width.
- A small dot of color shows where the pen is.

## Movement

- 110 beats per minute.
- The pen slows down in corners and runs on straight parts. *Why: a real hand does that.*
- The camera follows the pen, a little behind it. At the end it goes back and shows the whole drawing.
- Finished things move a little: the wheel turns, the steam waves.

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.5 s | The line comes in and draws the first thing | "[WHAT IT IS]." ("Fresh coffee.") | A plucked bass, a pen on paper |
| 2.5–5.2 s | It runs on and becomes the way it travels | "[HOW IT MOVES]." ("On a bike.") | Brushes, a light walk |
| 5.2–8 s | Over a hill, then the place where it arrives | "At your [PLACE]." ("At your door.") | The tune climbs with the hill |
| 8–12 s | The camera goes back: it was one line all the time | "[NAME]", then "[SLOGAN]" | A wide chord, one bell |

**6 seconds:** start with the whole drawing half done. Finish it, then the name.
**30 seconds:** six things on one line. Go back to the whole drawing once in the middle.

## Sound

A light walk in C major: plucked bass, brushes, one small tune. When the line goes up, the tune goes up. Add a very quiet pen sound while it draws.

## Build

- Canvas 2D is enough. Build the whole drawing as **one list of points**, and show the first part of it at time `t`.
- Measure the real length of the line, so the speed of the pen is under your control.
- Plan the path before you draw: some parts must be drawn twice to get to the next one. Make sure the two lines lie exactly on each other.

## Check

- [ ] The line really never breaks, from the first frame to the last
- [ ] A stranger can name every drawing in one second
- [ ] No caption sits on the line

## Avoid

- A drawn hand with a pen. Everyone has seen it
- Small details. If it needs more than 30 points, make it simpler
- Two colors

## More ads

- **A language school** (Education & culture): The line writes "hola", and the last letter becomes a road, a table, two people. "Start with one word."
- **A water charity** (Charity): The line is a long road with a bucket. Then it is a short one, from a well. "4 hours. Now 4 minutes." Use only real numbers.
- **A moving company** (Home & services): The line draws a flat, packs itself into a box, rolls away and unfolds as the same flat. "Same home. New street."
