import type { MouseEvent } from "react"

/** An open For You page listens to this, and mixes the videos again. */
export const AGAIN = "for-you-again"

/** For a link to For You: when that page is already open, it gives a new order, like a refresh. */
export const again = (event: MouseEvent) => {
  event.preventDefault()
  dispatchEvent(new Event(AGAIN))
}
