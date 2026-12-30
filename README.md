# josemcordoba.com — Jose Manuel Córdoba C

This repository contains the source for my personal website: a small Vue 3 + Vite single-page app showcasing my experience, projects and contact information.

About me

- I'm Jose Manuel Córdoba C. I've worked in IT since 2006 across roles including developer, engineering manager, CEO and startup founder. This site surfaces my portfolio, writings, and ways to get in touch.

Project purpose

- Serve as a lightweight, fast personal site built with modern web tooling (Vue 3, Vite, Tailwind).
- Keep the content primarily static with a small SPA shell for navigation and future interactive widgets.

Quick developer guide

- Install dependencies:

```bash
npm install
```

- Run dev server (hot reload):

```bash
npm run dev
```

- Build for production (includes type-check):

```bash
npm run build
```

- Run unit tests (Vitest, `jsdom` environment):

```bash
npm run test:unit
```

- Lint and format:

```bash
npm run lint
npm run format
```

Key files & conventions

- Entry: `src/app.ts` creates the app and router, and `src/main.ts` starts them in the browser.
- Router: `src/router/index.ts` — add route records here, with a title and description in `meta`. The build then writes the page to its own HTML file and adds it to the sitemap.
- Page details for search engines and link previews: `src/pageHead.ts`, with the shared ones in `src/content/site.ts`.
- Prerendering: `src/entry-server.ts` and `scripts/prerender.ts` run at the end of `npm run build`. Components also run there, without a browser, so use `window` and `document` only in `onMounted` or event handlers.
- Home page text: `src/content/home.ts`.
- Privacy notice: `src/views/PrivacyView.vue`.
- Journey photos and clips: `src/assets/journey/`. Clips play on large screens with a mouse; other visitors get a circle transition. Every frame of a clip must be a keyframe, so it can follow the scroll.
- Styles: `src/assets/tailwind.css` and `tailwind.config.js` (Tailwind v4).
- Use `@/` alias for imports (configured in `vite.config.ts`).
- Type checking uses `vue-tsc`; prefer `npm run type-check` for CI-style checks.

Notes for contributors and AI agents

- Keep changes minimal and focused; run `npm run test:unit` and `npm run type-check` after edits.
- Prefer lazy-loaded route components for new pages, e.g. `{ path: '/about', component: () => import('@/views/About.vue') }`.
- Follow existing styling with Tailwind utility classes.
- See `.github/copilot-instructions.md` for AI-specific guidance and conventions.

If you'd like, I can expand the README with deployment instructions, content guidelines, or a summary of site routes and pages.

## Cookies and tracking

Visits are counted with Cloudflare Web Analytics (`src/analytics.ts`), only on the live site. In the Cloudflare dashboard it must stay on "Enable with JS Snippet installation", so the script is not added twice.

The site uses no cookies that need consent, so it has no cookie banner. Before adding an analytics tool, a video, a map or anything else from another company:

- Check what it stores in the browser and what data it sends.
- If it needs consent, block it until the visitor accepts. Rejecting must be as easy as accepting.
- Update the privacy notice and its date in the same change.

## Handwriting

The signature and the font for short notes (`font-hand`, 'Jose Hand') are made by `design/handwriting.py`. To change a letter, edit its points there and run:

```sh
pip install fonttools brotli
python3 design/handwriting.py
```

The font covers English and Spanish: all letters with their accents, digits, punctuation and common symbols. Pairs such as `ll`, `tt` and `th` join by themselves (ligatures), and `->`, `<-`, `<->` and `=>` become arrows. They stop working where CSS `letter-spacing` is set, so use `word-spacing` only.

Open `design/handwriting-sheet.html` in a browser to see every character. The script stops if one is missing.
