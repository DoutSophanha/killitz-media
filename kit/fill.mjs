/**
 * Puts the words of a person into the {SLOTS} of a prompt. An empty slot gets its example.
 * A word at the start of a sentence gets a capital letter.
 * @param {string} text
 * @param {{ slot: string, example: string }[]} fields
 * @param {Record<string, string>} [words]
 * @returns {string}
 */
export const fill = (text, fields, words = {}) =>
  text.replace(/(^|\n|[.!?] |\*\* )?\{([A-Z]+)\}/g, (whole, start, slot, at) => {
    const field = fields.find((f) => f.slot === slot)
    if (!field) return whole
    const word = words[slot]?.trim() || field.example
    return start === undefined && at > 0 ? word : (start ?? "") + word[0].toUpperCase() + word.slice(1)
  })
