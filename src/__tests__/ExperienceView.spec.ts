import { nextTick } from 'vue'
import { describe, it, expect, vi } from 'vitest'

import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { newest } from '../components/tapes'
import { additions, roles } from '../content/experience'
import ExperienceView from '../views/ExperienceView.vue'

function mountView() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: ExperienceView }],
  })
  return mount(ExperienceView, { global: { plugins: [router] } })
}

describe('ExperienceView', () => {
  it('lists every role, newest first', () => {
    const wrapper = mountView()
    const names = wrapper.findAll('h3').map((heading) => heading.text())
    expect(names).toEqual(roles.map(({ name }) => name))
    expect(names[0]).toBe('Moodle')
    expect(names[names.length - 1]).toBe('Corpoica')
  })

  it('filters by type and announces the count', async () => {
    const wrapper = mountView()
    const button = wrapper.findAll('button').find((item) => item.text() === 'Startup')!
    await button.trigger('click')

    expect(button.attributes('aria-pressed')).toBe('true')
    expect(wrapper.findAll('button[aria-pressed="true"]')).toHaveLength(1)
    expect(wrapper.findAll('h3').map((heading) => heading.text())).toEqual([
      'Expending',
      'LionCoder',
      'Independent projects',
    ])
    expect(wrapper.get('[role="status"]').text()).toBe(`Showing 3 of ${roles.length} roles`)
  })

  it('tells more about every role', () => {
    expect(roles.filter(({ details }) => !details?.length)).toEqual([])
    expect(mountView().get('details').text()).toContain('2026 launch')
  })

  it('moves along the shelf and starts again after the last tape', async () => {
    const wrapper = mountView()
    const caption = () => wrapper.get('.caption h2').text()
    const next = wrapper.get('button[aria-label="Next tape"]')
    expect(caption()).toBe('Moodle')
    await next.trigger('click')
    expect(caption()).toBe('What comes next?')
    await next.trigger('click')
    expect(caption()).toBe('Corpoica')

    await wrapper.get('input[type="range"]').setValue(newest)
    expect(caption()).toBe('Moodle')
  })

  it('opens the story of the tape in the middle', async () => {
    // The test browser has no dialogs of its own.
    HTMLDialogElement.prototype.close = function () {
      this.dispatchEvent(new Event('close'))
    }
    const wrapper = mountView()
    await wrapper.get('button[aria-haspopup="dialog"]').trigger('click')
    expect(wrapper.get('dialog').text()).toContain('2026 launch')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }))
    await nextTick()
    expect(wrapper.get('dialog h2').text()).toBe('Imagina Formación')

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await vi.waitFor(() => expect(wrapper.find('dialog').exists()).toBe(false))
  })

  it('links to the organizations over a secure connection', () => {
    const wrapper = mountView()
    const linked = roles.flatMap(({ link }) => link ?? [])
    expect(wrapper.findAll('li a').map((a) => a.attributes('href'))).toEqual(
      linked.map(({ url }) => url),
    )
    expect(linked.every(({ url }) => url.startsWith('https://'))).toBe(true)
  })

  it('has additions for exactly the roles on the home page', () => {
    expect(Object.keys(additions).sort()).toEqual(roles.map(({ name }) => name).sort())
  })
})
