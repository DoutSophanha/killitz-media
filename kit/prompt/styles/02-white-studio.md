---
name: White Studio
line: One object, a lot of empty space, and soft daylight.
good: gadgets, furniture, skincare, anything you can hold
skip: products with nothing to look at
sample: Olo
about: a made-up small speaker
category: Beauty & shopping
learned: Volkswagen "Think Small" (1959), a tiny car on an almost empty page
---
## Feeling

Quiet, honest and sure of itself. The product does not need to shout.

- **Start with too much empty space.** *Why: everyone else fills the screen. A small thing on an empty page is what people stop for.*
- **Say the plain truth.** If it is small, say "Small."
- One fact per scene, 1 to 3 words.

## Look

| | |
|---|---|
| Background | Warm white, a little darker at the top: `#dedbd4` to `#f8f7f4` |
| Product | Its own real colors and materials |
| Words | `#171614`, Geist SemiBold, letter spacing -0.035em |
| One accent, taken from a part you can touch | `#ff6a1f` |

- The floor is invisible. You only see the soft shadow on it. *Why: with no floor line, the product seems to stand in endless space.*
- One large soft light from the upper left. No colored light.
- Show what it is made of: the weave of the cloth, the soft edge of the plastic.
- The top of the background must be a little darker than a white product, or its edge disappears.

## Movement

- 120 beats per minute, but only the big moments land on a beat.
- There are four camera places: far away, close from above, low on the floor, and back. Between them, one smooth move of about 0.9 seconds. No cuts.
- While the camera rests, it still drifts a little.
- Parts move like real parts. A knob turns in steps, goes a little too far, and comes back.

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–2.4 s | The product, tiny, in the middle of nothing | "[ONE HONEST WORD]." | A ticking, one or two notes |
| 2.4–5.6 s | The camera dives to it. The one part you touch moves, and something answers. | "One [PART]." | A click for each step, each one higher |
| 5.7–8.3 s | Low on the floor, the product looks huge. We see what it does. | "Big [RESULT]." | The beat starts for real |
| 8.3–12 s | The camera goes back. Two more colors slide in beside it. | "[NAME]", then "[SLOGAN]" | A bright chord that fades out |

**6 seconds:** tiny, dive, name.
**30 seconds:** after "One [PART]", show three uses, 5 seconds each, each from a new camera place.

## Sound

Almost nothing until someone touches the product. Then every step adds one layer: first kick, then hat, then bass, then a simple tune on soft keys in E minor. End on E major. *Why: the change from minor to major feels like the sun coming in.*

## Build

- Use three.js. Turn a line around the middle (`LatheGeometry`) for round products.
- For the invisible floor, use a large plane with `ShadowMaterial`.
- Make cloth with a small repeating bump picture, not with a photo.

## Check

- [ ] At 1.5 seconds, at least 90% of the picture is empty
- [ ] The edge of the product is clear against the background in every scene
- [ ] The shadow is soft and always falls the same way

## Avoid

- Pure white `#ffffff` everywhere. It looks like a missing background
- Extra props such as plants, hands or tables
- Words on top of the product

## More ads

- **A water bottle** (Beauty & shopping): One bottle, one drop runs down it. "Cold." Then the sun crosses the whole scene. "Still cold."
- **A chair** (Home & services): Flat parts lie on the floor and stand up into a chair. "Four parts. No tools."
- **A face cream** (Beauty & shopping): A jar on white. The lid turns, one finger of cream. "Three ingredients."
