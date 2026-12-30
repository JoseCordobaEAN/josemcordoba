import { afterEach, describe, expect, it } from 'vitest'
import { loadAnalytics } from '../analytics'

const scripts = () => document.querySelectorAll('script[data-cf-beacon]')

describe('loadAnalytics', () => {
  afterEach(() => scripts().forEach((script) => script.remove()))

  it('counts visits on the live site', () => {
    loadAnalytics('josemcordoba.com')
    expect(scripts()).toHaveLength(1)
  })

  it.each(['localhost', 'josemcordoba.6wxp74qtpq.workers.dev'])(
    'does nothing on %s',
    (hostname) => {
      loadAnalytics(hostname)
      expect(scripts()).toHaveLength(0)
    },
  )
})
