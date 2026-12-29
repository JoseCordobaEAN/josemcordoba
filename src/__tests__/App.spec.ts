import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import App from '../App.vue'

describe('App', () => {
  it('renders the site name as the main heading', () => {
    const wrapper = mount(App)
    expect(wrapper.get('h1').text()).toBe('Jose Manuel Córdoba C')
  })

  it('has a matching section for every navigation link', () => {
    const wrapper = mount(App)
    const links = wrapper.findAll('nav a')

    expect(links.map((link) => link.text())).toEqual(['About', 'Projects', 'Writings', 'Contact'])
    for (const link of links) {
      expect(wrapper.find(link.attributes('href')!).exists()).toBe(true)
    }
  })
})
