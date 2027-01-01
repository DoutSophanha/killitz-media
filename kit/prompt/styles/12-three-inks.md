---
name: Three Inks
line: A poster printed in three colors that slowly grows up in front of you.
good: schools, books, museums, festivals, children, coffee, local shops
skip: luxury, medicine, screens with small details
sample: Inchling
about: a made-up children's library
category: Education & culture
learned: Extra Gum "Origami" (2013): one small thing, kept over the years, shows how a child grows
---
## Feeling

Friendly, honest and a little imperfect, like a poster from a small print shop.

- **Show years in seconds.** The same place, the same person, a bigger number.
- One thing grows together with the person. *Why: two things that grow side by side say "because of this" without a word.*
- The ending is the start again, with someone new.

## Look

| | |
|---|---|
| Paper | `#f7f0e1` |
| Ink 1 | Blue `#2449c8` |
| Ink 2 | Coral red `#ff5a4e` |
| Ink 3 | Yellow `#ffc928` |
| Words | Dark blue `#1d2f86` |
| Font | A heavy, simple sans such as Geist Bold |

- **Only three inks, and they mix.** Blue over yellow makes dark green, red over blue makes a dark plum. Draw everything in "multiply" mode. *Why: the mixed colors are what makes it look printed.*
- Each ink sits a few pixels out of place.
- Small white spots where the ink did not reach the paper.
- For a lighter color, use dots of the same ink. Never a fourth color.
- No outlines. Shapes only.

## Movement

- 110 beats per minute, light steps.
- **The camera never moves.** *Why: when the place stays the same, people see the time.*
- Things land: a book drops, squashes a tiny bit and is still.
- The person jumps, and is taller when they come down.
- Big numbers slide up behind a straight edge, like paper in a press.

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2 s | A small [PERSON] next to a small pile of [THE PRODUCT]. A pencil line shows they are equally tall. | "Age [4]" | A toy piano, a walking bass |
| 2–3.8 s | More pieces land. The person jumps and is taller. | "Age [7]" | Wooden knocks, the tune goes one step higher |
| 3.8–5.5 s | Again, and the person has changed a little | "Age [12]" | One step higher |
| 5.5–7 s | As tall as they will get, with a bag. They wave. | "Age [18]" | The highest step |
| 7–8 s | They walk away. The tall pile stays. | | Almost silence, small steps |
| 8–12 s | A new small person comes and looks up at the pile | "[NAME]", then "[SLOGAN]" ("Grow a book taller.") | The tune begins again, warmer |

**6 seconds:** two ages and the new small person.
**30 seconds:** eight ages, and one small story in the window for each.

## Sound

A toy piano or plucked notes in C major, a walking bass, finger snaps. Each age moves the tune up one step, so you can hear the growing. Every piece that lands makes a wooden knock. No big drums.

## Build

- Canvas 2D, with `globalCompositeOperation = "multiply"` for everything that is ink.
- One function draws a shape in one ink and moves it by that ink's small mistake. Use it for every shape.
- Draw the person from numbers: how tall, how big the head is, which ink the shirt has. Children have big heads, adults have small ones.
- Make the paper spots once and lay them over the finished picture.

## Check

- [ ] You can count exactly three inks, and every other color is a mix
- [ ] The person and the pile have the same height at each age
- [ ] The floor, the pile and the window never move
- [ ] The words are easy to read over the print

## Avoid

- Gradients, soft shadows and glow
- Black. Use the dark blue
- A camera that moves
- So much dirt that it looks broken

## More ads

- **A bakery** (Food & drink): The same counter in 1994, 2004 and 2024. The bread gets better, the baker gets grey hair. "Same oven. More practice."
- **A savings account** (Finance): A jar and a child grow together until the jar becomes a door key. "It started with a coin."
- **A bicycle shop** (Travel & transport): One small bicycle, then a bigger one, then two next to each other. "Room to grow."
