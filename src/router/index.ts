import { nextTick } from 'vue'
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const homeTitle = document.title

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('@/views/PrivacyView.vue'),
      meta: { title: 'Privacy and cookies' },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  // Go straight to the target with a short cross-fade. Scrolling there would rush through the
  // whole journey at the top of the page.
  scrollBehavior(to, from, savedPosition) {
    const target = savedPosition ?? (to.hash ? { el: to.hash } : { top: 0 })
    const position = { ...target, behavior: 'instant' as const }
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (from === START_LOCATION || reducedMotion || !document.startViewTransition) return position

    return new Promise((resolve) => {
      const transition = document.startViewTransition(async () => {
        resolve(position)
        // The router scrolls right after this, before the new view is captured.
        await new Promise((done) => setTimeout(done))
      })
      // The browser may skip the fade, for example in a hidden tab. The jump still happens.
      transition.ready.catch(() => {})
    })
  },
})

// Move the keyboard and screen readers along with the page.
router.afterEach(async (to, from) => {
  document.title = to.meta.title ? `${to.meta.title} · ${homeTitle}` : homeTitle
  if (!to.hash || from === START_LOCATION) return
  // Coming from another page, the section is only there after the next render.
  await nextTick()
  const target = document.querySelector<HTMLElement>(to.hash)
  if (!target) return
  target.tabIndex = -1
  target.focus({ preventScroll: true })
})

export default router
