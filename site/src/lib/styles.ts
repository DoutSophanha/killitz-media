import data from "./styles.json"

export type Style = (typeof data.styles)[number]

export const styles: Style[] = data.styles
export const categories: string[] = data.categories

/** The For You feed mixes the styles, so two neighbours never look alike. */
export const feed = ["03", "05", "01", "09", "06", "10", "02", "08", "07", "04"]
  .map((n) => styles.find((s) => s.id.startsWith(n)))
  .filter((s) => s !== undefined)
  .concat(styles.filter((s) => Number(s.id.slice(0, 2)) > 10))

export const media = (id: string, file: "sample.mp4" | "sample-vertical.mp4" | "card.mp4" | "poster.jpg") => `/media/${id}/${file}`
