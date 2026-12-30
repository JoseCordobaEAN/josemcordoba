import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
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
    const names = wrapper.findAll('h2').map((heading) => heading.text())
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
    expect(wrapper.findAll('h2').map((heading) => heading.text())).toEqual([
      'Expending',
      'LionCoder',
      'Independent projects',
    ])
    expect(wrapper.get('[role="status"]').text()).toBe(`Showing 3 of ${roles.length} roles`)
  })

  it('only lets roles with more detail open', () => {
    const wrapper = mountView()
    const detailed = roles.filter(({ details }) => details?.length)
    expect(detailed.length).toBeGreaterThan(0)
    expect(wrapper.findAll('details')).toHaveLength(detailed.length)
    expect(wrapper.get('details').text()).toContain('2026 launch')
  })

  it('has additions for exactly the roles on the home page', () => {
    expect(Object.keys(additions).sort()).toEqual(roles.map(({ name }) => name).sort())
  })
})
