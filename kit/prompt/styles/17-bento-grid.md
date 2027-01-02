---
name: Bento Grid
line: Every feature lives in its own box, and the camera visits them one by one.
good: apps with many features, dashboards, launches, "what's new" videos
skip: products with only one thing to show
sample: Cubby
about: a made-up app for small teams
category: SaaS & apps
learned: Buffer's launch video for ten new features on X (2026): many features fit into one short video when each one gets its own moment
---
## Feeling

Tidy, friendly and proud. Like opening a lunch box where everything has its place.

- **One box, one feature, one small joke or movement.** *Why: five features in one list are boring. Five tiny films are not.*
- We see the whole box only at the end. First we are so near that we forget there are others.
- Use the three or four features people ask for. Not all twenty.

## Look

| | |
|---|---|
| Background | `#f1eee9` |
| Boxes | White, `#dfe8ff`, `#ff6430`, `#ffe27a`, `#1b1814`, `#d8f3d4` |
| Words | `#1b1814` |
| Round corners | Large, and the same on every box |
| Font | Geist SemiBold for titles, Medium for the rest |

- **Every box has one color, and the space between them is always the same.** That is what makes it look designed.
- One box is dark and one is loud. The others stay quiet.
- Redraw my real interface, large and simple. Three lines instead of thirty.

## Movement

- 112 beats per minute, light and bouncy.
- The camera stays about 1.5 seconds on a box, then moves quickly to the next one. It starts slow, flies, and lands soft.
- **A box only comes alive when the camera is there.** Ticks get ticked, bars grow, messages come in.
- At the end, all boxes slide together and become one.

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.7 s | Very near: box one. Something gets done. | The name of the feature ("Tasks") | A wooden "tock" for every tick |
| 1.7–3.5 s | The camera flies to box two | The name of the feature ("Plans") | A soft "whoosh" and a bass |
| 3.5–5 s | Box three, in the loud color | The name of the feature ("Chat") | A "pop" for every message |
| 5–6.1 s | Box four, a short one | The name of the feature ("Focus") | One bell |
| 6.1–8.2 s | The camera goes back. We see all boxes, all moving. | | All instruments together |
| 8.2–12 s | The boxes close into one. It is the logo. | "[NAME]", then "[THE PROMISE]" ("Your team's work, in one place.") | A clear last chord |

**6 seconds:** the whole grid, one box, the name.
**30 seconds:** eight boxes, and one of them has a small story with a person.

## Sound

Round and happy in C: wooden notes, finger snaps, a walking bass. Every box has its own small sound. When we see the whole grid, all of them play together and fit.

## Build

- Canvas 2D. Put the boxes on a grid with units of 420 and a space of 28. Write where each box is for the wide and for the tall video.
- One camera with x, y and zoom. Give it a list of stops with times.
- Each box is a function that gets its own time. Before the camera arrives, that time is 0.
- On a phone, a long box doesn't fit. Let the camera travel along it.

## Check

- [ ] Each box can be understood in one second
- [ ] The last picture, with all boxes, looks good as a poster
- [ ] No text is smaller than 2% of the picture height while the camera rests on it
- [ ] The boxes show things my product really does

## Avoid

- More than six boxes
- Boxes that all move at the same time while we should look at one
- Glass, glowing edges and purple gradients
- Made-up numbers in a chart

## More ads

- **A lunch place** (Food & drink): A real lunch box from above. Each part is cooked in front of us, then the lid closes. "All in."
- **A travel app** (Travel & transport): Flight, room, map and weather, one box each. They fold into one ticket. "Packed."
- **A gym** (Health & fitness): Five boxes, five classes, one person sweating in all of them. "Pick a box. Or don't."
