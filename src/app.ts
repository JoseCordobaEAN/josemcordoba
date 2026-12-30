import { createSSRApp } from 'vue'
import type { RouterHistory } from 'vue-router'
import App from './App.vue'
import { createAppRouter } from './router'

/** The same app for the browser and for the build, which writes each page to an HTML file. */
export function createSite(history: RouterHistory) {
  const app = createSSRApp(App)
  const router = createAppRouter(history)
  app.use(router)
  return { app, router }
}
