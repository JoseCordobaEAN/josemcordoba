import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { site } from '@/content/site'

declare module 'vue-router' {
  interface RouteMeta {
    /** Goes before the site name in the browser tab. */
    title?: string
    /** For search engines and link previews. LinkedIn asks for at least 100 characters. */
    description: string
    /** A different title for link previews. */
    shareTitle?: string
    /** Keep the page out of search engines and the sitemap. */
    hidden?: boolean
  }
}

/**
 * Fills the `<head>` from the `meta` of the current route. A page that knows more, such as a blog
 * post, can call `useHead` itself: its tags replace these.
 */
export function usePageHead() {
  const route = useRoute()

  useHead(() => {
    const { title, description, shareTitle, hidden } = route.meta
    const fullTitle = title ? `${title} · ${site.name}` : site.name
    if (hidden) return { title: fullTitle, meta: [{ name: 'robots', content: 'noindex' }] }

    const url = site.url + route.path
    return {
      title: fullTitle,
      link: [{ rel: 'canonical', href: url }],
      meta: [
        { name: 'description', content: description },
        { name: 'author', content: site.name },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: site.name },
        { property: 'og:url', content: url },
        { property: 'og:title', content: shareTitle ?? title ?? site.name },
        { property: 'og:description', content: description },
        { property: 'og:image', content: site.url + site.image.path },
        { property: 'og:image:type', content: site.image.type },
        { property: 'og:image:width', content: String(site.image.width) },
        { property: 'og:image:height', content: String(site.image.height) },
        { property: 'og:image:alt', content: site.image.alt },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      script: [
        {
          key: 'person',
          type: 'application/ld+json',
          innerHTML: JSON.stringify(site.person),
        },
      ],
    }
  })
}
