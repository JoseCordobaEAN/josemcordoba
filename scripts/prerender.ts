// Writes every page to its own HTML file in dist, after both Vite builds. Part of `npm run build`.
import { readFile, rm, writeFile } from 'node:fs/promises'

/** What src/entry-server.ts exports. */
interface Built {
  siteUrl: string
  pages: { path: string; hidden: boolean }[]
  renderPage: (path: string, template: string) => Promise<string>
}

const root = new URL('../', import.meta.url)
const dist = new URL('dist/', root)

const { pages, renderPage, siteUrl } = (await import(
  new URL('dist-ssr/entry-server.js', root).href
)) as Built

// With the styles inside the page, it looks right even when a file is missing during a release.
let template = await readFile(new URL('index.html', dist), 'utf8')
const stylesheet = /<link rel="stylesheet"[^>]* href="\/(assets\/[^"]+\.css)"[^>]*>/
const css = template.match(stylesheet)?.[1]
if (!css) throw new Error('The built index.html has no stylesheet')
const styles = await readFile(new URL(css, dist), 'utf8')
template = template.replace(stylesheet, () => `<style>${styles.trim()}</style>`)
await rm(new URL(css, dist))

for (const { path } of pages) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  await writeFile(new URL(file, dist), await renderPage(path, template))
  console.log(`${path} -> dist/${file}`)
}
// Cloudflare answers unknown addresses with this page and status 404.
await writeFile(new URL('404.html', dist), await renderPage('/404', template))

const urls = pages.filter(({ hidden }) => !hidden).map(({ path }) => siteUrl + path)
await writeFile(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${url}</loc>\n  </url>`).join('\n')}
</urlset>
`,
)
await rm(new URL('dist-ssr', root), { recursive: true })
