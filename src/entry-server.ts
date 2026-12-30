import { createHead, transformHtmlTemplate } from '@unhead/vue/server'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import { createSite } from './app'
import { site } from './content/site'
import { routes } from './router'

export const siteUrl = site.url

/** Every page with a fixed address. */
export const pages = routes
  .filter(({ path }) => !path.includes(':'))
  .map(({ path, meta }) => ({ path, hidden: meta?.hidden ?? false }))

/** The complete HTML of one page, based on the built index.html. */
export async function renderPage(path: string, template: string) {
  const { app, router } = createSite(createMemoryHistory())
  const head = createHead()
  app.use(head)
  await router.push(path)
  const content = await renderToString(app)
  const empty = '<div id="app"></div>'
  if (!template.includes(empty)) throw new Error(`index.html has no ${empty}`)
  return transformHtmlTemplate(
    head,
    template.replace(empty, () => `<div id="app">${content}</div>`),
  )
}
