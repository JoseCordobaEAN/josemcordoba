import { describe, it, expect } from 'vitest'

import { flushPromises, mount } from '@vue/test-utils'
import App from '../App.vue'
import router from '../router'

async function mountHome() {
  await router.push('/')
  return mount(App, { global: { plugins: [router] } })
}

describe('App', () => {
  it('shows the home page headline', async () => {
    const wrapper = await mountHome()
    expect(wrapper.get('h1').text()).toBe('I lead teams through the shift to AI.')
  })

  it('has a matching section for every navigation link', async () => {
    const wrapper = await mountHome()
    const links = wrapper.findAll('nav a')

    expect(links.map((link) => link.text())).toEqual([
      'AI',
      'Impact',
      'Leadership',
      'Background',
      'Contact',
    ])
    for (const link of links) {
      const hash = new URL(link.attributes('href')!, 'http://localhost').hash
      expect(wrapper.find(hash).exists()).toBe(true)
    }
  })

  it('links to the privacy notice from the footer', async () => {
    const wrapper = await mountHome()
    expect(wrapper.get('footer a').attributes('href')).toBe('/privacy')

    await router.push('/privacy')
    await flushPromises()
    expect(wrapper.get('h1').text()).toBe('Privacy and cookies')
    expect(document.title).toContain('Privacy and cookies')
  })

  it('sends unknown addresses to the home page', async () => {
    await router.push('/does-not-exist')
    expect(router.currentRoute.value.path).toBe('/')
  })
})
