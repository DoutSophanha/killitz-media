import data from "./styles.json"

export type Style = (typeof data.styles)[number]

export const styles: Style[] = data.styles
export const categories: string[] = data.categories

/** The For You feed and the gallery mix the styles, so two neighbours never look alike. */
export const feed = ["17", "22", "23", "16", "21", "25", "13", "19", "20", "24", "18", "11", "03", "05", "14", "01", "15", "09", "12", "10", "06", "02", "08", "07", "04"]
  .map((n) => styles.find((s) => s.id.startsWith(n)))
  .filter((s) => s !== undefined)
  .concat(styles.filter((s) => Number(s.id.slice(0, 2)) > 25))

export const media = (id: string, file: "sample.mp4" | "sample-vertical.mp4" | "card.mp4" | "poster.jpg" | "poster-vertical.jpg" | "start-vertical.jpg") => `/media/${id}/${file}`
