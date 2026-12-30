import { nextTick } from 'vue'
import {
  createRouter,
  START_LOCATION,
  type RouteRecordRaw,
  type RouterHistory,
  type RouterScrollBehavior,
} from 'vue-router'
import HomeView from '@/views/HomeView.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      description:
        'Jose Manuel Córdoba is a technology and AI leader in Málaga, Spain, who helps organizations adopt AI in the way they plan, build and deliver products.',
      shareTitle: 'Jose Manuel Córdoba Castillo · Technology and AI leader',
    },
  },
  {
    path: '/experience',
    name: 'experience',
    component: () => import('@/views/ExperienceView.vue'),
    meta: {
      title: 'Experience',
      description:
        'The roles of Jose Manuel Córdoba Castillo since 2006: engineering management, software development, startups and teaching, from Bogotá to Málaga.',
    },
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('@/views/PrivacyView.vue'),
    meta: {
      title: 'Privacy and cookies',
      description:
        'What data the website of Jose Manuel Córdoba Castillo processes, why and for how long, which cookies it uses, and what your rights are.',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Page not found', description: '', hidden: true },
  },
]

// Go straight to the target with a short cross-fade. Scrolling there would rush through the
// whole journey at the top of the page.
const scrollBehavior: RouterScrollBehavior = (to, from, savedPosition) => {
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
}

export function createAppRouter(history: RouterHistory) {
  const router = createRouter({ history, routes, scrollBehavior })

  // Move the keyboard and screen readers along with the page.
  router.afterEach(async (to, from) => {
    if (!to.hash || from === START_LOCATION) return
    // Coming from another page, the section is only there after the next render.
    await nextTick()
    const target = document.querySelector<HTMLElement>(to.hash)
    if (!target) return
    target.tabIndex = -1
    target.focus({ preventScroll: true })
  })

  return router
}
