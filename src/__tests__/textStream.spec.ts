import { describe, it, expect } from 'vitest'
import { streamText } from '../components/textStream'

describe('streamText', () => {
  it('shows every word in order, without gaps', () => {
    const { words, end } = streamText('People first, then tools.', 100, 40)
    expect(words.map((word) => word.text).join(' ')).toBe('People first, then tools.')
    let at = 100
    for (const word of words) {
      expect(word.at).toBe(at)
      at += word.lasts
    }
    expect(end).toBe(at)
  })
})
