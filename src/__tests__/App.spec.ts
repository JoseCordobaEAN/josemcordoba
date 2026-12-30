import { describe, it, expect, vi } from 'vitest'

import { createHead } from '@unhead/vue/client'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory } from 'vue-router'
import App from '../App.vue'
import { pages, renderPage } from '../entry-server'
import { createAppRouter } from '../router'

const router = createAppRouter(createMemoryHistory())

async function mountHome() {
  await router.push('/')
  return mount(App, { global: { plugins: [router, createHead()] } })
}

describe('App', () => {
  it('shows the home page headline', async () => {
    const wrapper = await mountHome()
    expect(wrapper.get('h1').text()).toBe('I lead teams through the shift to AI.')
  })

  it('has a matching section or page for every navigation link', async () => {
    const wrapper = await mountHome()
    const links = wrapper.findAll('nav a')

    expect(links.map((link) => link.text())).toEqual([
      'AI',
      'Impact',
      'Leadership',
      'Experience',
      'Contact',
    ])
    for (const link of links) {
      const { hash, pathname } = new URL(link.attributes('href')!, 'http://localhost')
      const exists = hash
        ? wrapper.find(hash).exists()
        : pages.some(({ path }) => path === pathname)
      expect(exists).toBe(true)
    }
  })

  it('links to the privacy notice from the footer', async () => {
    const wrapper = await mountHome()
    expect(wrapper.get('footer a').attributes('href')).toBe('/privacy')

    await router.push('/privacy')
    await flushPromises()
    expect(wrapper.get('h1').text()).toBe('Privacy and cookies')
    await vi.waitFor(() => expect(document.title).toContain('Privacy and cookies'))
  })

  it('shows a not-found page for unknown addresses', async () => {
    const wrapper = await mountHome()
    await router.push('/does-not-exist')
    await flushPromises()
    expect(wrapper.get('h1').text()).toBe('This page does not exist')
  })
})

describe('built pages', () => {
  const template =
    '<!DOCTYPE html><html lang="en"><head></head><body><div id="app"></div></body></html>'
  const build = async (path: string) =>
    new DOMParser().parseFromString(await renderPage(path, template), 'text/html')

  it('lists every page with a fixed address', () => {
    expect(pages.map(({ path }) => path)).toEqual(['/', '/experience', '/privacy'])
  })

  it.each(pages)('has the text and its own details at $path', async ({ path }) => {
    const page = await build(path)
    const only = (selector: string) => {
      const found = page.querySelectorAll(selector)
      expect(found).toHaveLength(1)
      return found[0]!
    }
    const url = `https://josemcordoba.com${path}`

    expect(only('h1').textContent).not.toBe('')
    expect(only('title').textContent).toContain('Jose Manuel Córdoba Castillo')
    expect(only('meta[name="author"]').getAttribute('content')).toBe('Jose Manuel Córdoba Castillo')
    const description = only('meta[name="description"]').getAttribute('content')!
    expect(description.length).toBeGreaterThanOrEqual(100)
    expect(only('meta[property="og:description"]').getAttribute('content')).toBe(description)
    expect(only('link[rel="canonical"]').getAttribute('href')).toBe(url)
    expect(only('meta[property="og:url"]').getAttribute('content')).toBe(url)
    expect(only('meta[property="og:image"]').getAttribute('content')).toMatch(/^https:/)
    expect(JSON.parse(only('script[type="application/ld+json"]').textContent!)).toMatchObject({
      '@type': 'Person',
    })
  })

  it('keeps the not-found page out of search engines', async () => {
    const page = await build('/404')
    expect(page.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex')
    expect(page.querySelector('link[rel="canonical"]')).toBeNull()
  })
})
