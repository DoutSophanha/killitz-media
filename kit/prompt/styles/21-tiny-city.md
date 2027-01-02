---
name: Tiny City
line: The software is a small toy city, and every feature is a building.
good: shop systems, platforms, banks, maps, real estate, anything with many parts
skip: very small products with one feature
sample: Blockwell
about: a made-up system for shops
category: SaaS & apps
learned: our own earlier 3D map ad: a small model of a place explains a big system in seconds
---
## Feeling

Warm, playful and proud. Like a child who built something big.

- **You build it in front of us.** First one shop on an empty floor. At the end a whole city.
- Each building is one thing my product does. *Why: people forget features, but they remember places.*
- The line under it is an order, in two or three words.

## Look

| | |
|---|---|
| Floor and sky | `#ffd9c0`, one color with no line between them |
| Main building | `#fff6ea` with a roof in `#2f55ff` |
| Other colors | `#ff5f45`, `#ffc12e`, `#62cfa8`, `#a594ff` |
| Words | `#2a1a3e` |
| Material | Smooth painted wood, round edges, no shine |
| Font | Geist SemiBold |

- **Everything looks like a toy you could hold.** Few details, but the right ones: a striped roof, boxes at the door, keys on the card reader.
- One big soft light from the right. Long, warm shadows.
- The camera is far away with a long lens. Lines stay almost parallel.

## Movement

- 118 beats per minute.
- Buildings jump out of the floor. They get a bit too tall, then settle.
- Small things land one after another: boxes, a coin, trees.
- The camera turns very slowly all the time and glides to the next building.
- At the end the city grows from the middle to the outside, like a wave.

## Story

| Time | What we see | Words | Sound |
|---|---|---|---|
| 0–1.9 s | A small shop jumps out of an empty floor | An order ("Open your shop.") | A wooden "tock", then the song starts |
| 1.9–3.6 s | A store house. Boxes fall into place. | ("Fill the shelves.") | One note for each box |
| 3.6–5.3 s | A card reader as tall as a house. A coin falls in. | ("Get paid.") | A bell |
| 5.3–6.6 s | Vans drive past all three | ("Send it out.") | A light rhythm |
| 6.6–8.2 s | The camera flies up, and a city grows around the shop | | A wave of small notes |
| 8.2–12 s | The city stays alive below the name | "[NAME]", then "[THE PROMISE]" ("Your whole business, in one small city.") | A bright last chord |

**6 seconds:** the shop, the city, the name.
**30 seconds:** we follow one box from the store house to a customer's door.

## Sound

Toy music in C: a marimba, bells and a bouncing bass. Every building adds one instrument. When the city is there, all of them play.

## Build

- three.js. Build everything from a few boxes with round edges. No downloaded models.
- A camera with a small angle, about 13 degrees, and far away.
- The floor only catches shadows. Draw the background color behind it, so there is no horizon.
- To let a building grow, put its feet at 0 and change its height.
- Draw the windows of all houses once as a picture, and use it again and again.

## Check

- [ ] Each building can be understood without its words
- [ ] Nothing floats: every box, van and tree touches the floor
- [ ] The words never lie on a building
- [ ] On a phone, the main building is large and in the middle

## Avoid

- Real places, flags or brands on the buildings
- Small text on the houses
- Grey streets with many lines. Light strips are enough
- A camera that spins

## More ads

- **A bakery** (Food & drink): The city is bread. Steam comes from the chimneys, and the sun is an egg. "The town wakes up at four."
- **A real estate site** (Home & services): Houses jump up and down like piano keys until one fits exactly between two trees. "That one."
- **A bus company** (Travel & transport): One small bus draws the streets as it drives. "We make the way."
