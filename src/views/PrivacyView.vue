<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import { linkedInUrl } from '@/content/home'

const router = useRouter()
const title = useTemplateRef<HTMLElement>('title')

// Coming from another page of the site, continue at the title with the keyboard or screen reader.
onMounted(() => {
  if (router.options.history.state.back) title.value?.focus({ preventScroll: true })
})
</script>

<template>
  <article
    class="mx-auto max-w-page px-6 pt-36 pb-24 text-lg leading-relaxed md:px-10 md:pt-48 md:pb-36 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-accent [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-medium [&_h2]:tracking-tight [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
  >
    <div class="max-w-2xl">
      <h1
        ref="title"
        tabindex="-1"
        class="text-4xl font-medium tracking-[-0.03em] outline-none focus:shadow-none md:text-6xl"
      >
        Privacy and cookies
      </h1>
      <p class="text-muted">Last updated: <time datetime="2026-12-30">30 December 2026</time></p>

      <p>
        This is a personal website. It has no accounts, forms or advertising, and it does not use
        cookies to follow you.
      </p>

      <h2>Who is responsible</h2>
      <p>
        Jose Manuel Córdoba Castillo, in Málaga, Spain. For any question about your data,
        <a :href="linkedInUrl">message me on LinkedIn</a>.
      </p>

      <h2>What data is processed, and why</h2>
      <ul>
        <li>
          <strong class="font-medium">Showing you the site and keeping it secure.</strong>
          Cloudflare hosts this site. To deliver a page and block attacks, it processes technical
          data such as your IP address, your browser and the page you ask for.
        </li>
        <li>
          <strong class="font-medium">Counting visits.</strong> Cloudflare Web Analytics shows me
          totals: pages viewed, the site visitors came from, country, type of device, browser,
          operating system and loading speed. Cloudflare says it does not use cookies or browser
          storage for this, or identify individual visitors. I cannot see who you are.
        </li>
      </ul>
      <p>
        The legal basis is legitimate interest: running a secure website and understanding, in
        general terms, how it is used. I do not sell this data or use it for advertising.
      </p>

      <h2>Cookies and browser storage</h2>
      <p>
        This site uses no cookies that need your consent, so there is no cookie banner. If
        Cloudflare has to tell a person from an automated attack, it may set a cookie that is
        strictly necessary for security. Cloudflare describes these in its
        <a
          href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/"
          >list of cookies</a
        >.
      </p>

      <p>
        Your browser remembers how far you scrolled on each page, so the back button returns you to
        the same place. This stays on your device and is deleted when you close the tab.
      </p>

      <h2>How long data is kept</h2>
      <p>
        Cloudflare keeps detailed visit measurements for 7 days and then reduces them to a sample. I
        can see statistics for the last six months. Cloudflare keeps technical records of requests
        for a limited time, as explained in its
        <a href="https://www.cloudflare.com/privacypolicy/">privacy policy</a>.
      </p>

      <h2>Who receives the data</h2>
      <p>
        Cloudflare processes it on my behalf, and may do so outside the European Union, including in
        the United States. For those transfers it relies on the EU-U.S. Data Privacy Framework and
        on the standard contractual clauses approved by the European Commission.
      </p>
      <p>
        Links to other sites, such as LinkedIn, take you to services with their own privacy rules.
        Nothing is sent to them until you follow the link.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to access, correct or delete your data, to limit its use or to receive a copy,
        and you can object to its use. I usually cannot link the data to you, so I may need more
        details to find it. You can also complain to the
        <a href="https://www.aepd.es/">Spanish Data Protection Agency (AEPD)</a>.
      </p>
    </div>
  </article>
</template>
