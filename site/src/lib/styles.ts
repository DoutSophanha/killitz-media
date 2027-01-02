import stories from "./stories.json"
import styles from "./styles.json"

// The full prompts. Only pages that are built ahead of time read this file, so the browser never downloads all of them.
export type Style = (typeof styles)[number]
export type Story = (typeof stories)[number]
export { stories, styles }
