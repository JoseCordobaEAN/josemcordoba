import { describe, it, expect } from 'vitest'
import { nextScene, settleScene, nextStop } from '../components/sceneScroll'

describe('nextScene', () => {
  it('moves one scene from anywhere a scene holds still', () => {
    for (const position of [1.9, 2, 2.1]) {
      expect(nextScene(position, 1)).toBe(3)
      expect(nextScene(position, -1)).toBe(1)
    }
  })

  it('finishes a change of scene that was left halfway', () => {
    expect(nextScene(2.5, 1)).toBe(3)
    expect(nextScene(2.5, -1)).toBe(2)
  })
})

describe('settleScene', () => {
  it('leaves a scene after a small push', () => {
    expect(settleScene(2.1, 1, 2)).toBe(3)
    expect(settleScene(1.9, -1, 2)).toBe(1)
  })

  it('ignores a touch of the wheel', () => {
    expect(settleScene(2.03, 1, 2)).toBe(2)
  })

  it('rests on a scene that a longer scroll has just passed', () => {
    expect(settleScene(3.1, 1, 2)).toBe(3)
    expect(settleScene(2.9, -1, 4)).toBe(3)
  })

  it('follows a change of direction', () => {
    expect(settleScene(2.4, -1, 2)).toBe(2)
  })
})

describe('nextStop', () => {
  const starts = [1000, 1700, 2400, 5000]

  it('stops at the next section, even if a page would go further', () => {
    expect(nextStop(1000, 1, starts, 1200, 1400)).toBe(1700)
    expect(nextStop(1700, -1, starts, 1200, 1400)).toBe(1000)
  })

  it('moves by a page inside a section taller than the screen', () => {
    expect(nextStop(2400, 1, starts, 1200, 1400)).toBe(3600)
    expect(nextStop(5000, -1, starts, 1200, 1400)).toBe(3800)
  })

  it('leaves the rest to the browser after the last section', () => {
    expect(nextStop(5000, 1, starts, 1200, 1400)).toBeUndefined()
  })
})
