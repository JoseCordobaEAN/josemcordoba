export interface StreamedWord {
  text: string
  /** When the word appears, and how long until the next one, in milliseconds. */
  at: number
  lasts: number
}

/**
 * Times the words of a text as if it were being generated: longer words take longer, and there is a
 * short pause after punctuation. `pace` is the usual time per word, in milliseconds.
 */
export function streamText(text: string, start: number, pace: number) {
  let end = start
  const words = text.split(' ').map((word): StreamedWord => {
    const at = end
    const lasts = Math.round(pace * (0.5 + word.length / 10) * (/[.,]$/.test(word) ? 2.5 : 1))
    end += lasts
    return { text: word, at, lasts }
  })
  return { words, end }
}
