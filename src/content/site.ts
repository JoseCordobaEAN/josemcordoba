import { linkedInUrl } from '@/content/home'

/** The details search engines and link previews use, shared by every page. */
export const site = {
  url: 'https://josemcordoba.com',
  name: 'Jose Manuel Córdoba Castillo',
  // Made from design/share-image.html.
  image: {
    path: '/share.png',
    type: 'image/png',
    width: 1200,
    height: 630,
    alt: 'I lead teams through the shift to AI. Jose Manuel Córdoba Castillo, technology and AI leader in Málaga, Spain.',
  },
  person: {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Jose Manuel Córdoba Castillo',
    jobTitle: 'Technology and AI leader',
    url: 'https://josemcordoba.com/',
    sameAs: [linkedInUrl],
  },
}
