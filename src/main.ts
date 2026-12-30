import { createHead } from '@unhead/vue/client'
import { createWebHistory, START_LOCATION } from 'vue-router'
import { loadAnalytics } from './analytics'
import { createSite } from './app'
import './assets/tailwind.css'

const { app, router } = createSite(createWebHistory(import.meta.env.BASE_URL))
app.use(createHead())

// After a new release, the files of the version still open in this tab are gone. Load the page from
// the server instead, which brings the new version.
router.onError((_error, to, from) => {
  if (from !== START_LOCATION) window.location.assign(to.fullPath)
})

// The page is already in the HTML. Wait for its component, so Vue finds what it expects.
router.isReady().then(
  () => {
    app.mount('#app')
    loadAnalytics(window.location.hostname)
  },
  () => window.dispatchEvent(new Event('site-failed')),
)
