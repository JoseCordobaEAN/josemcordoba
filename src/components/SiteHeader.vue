<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import JcMark from '@/components/JcMark.vue'

const links: { label: string; to: { path: string; hash?: string } }[] = [
  { label: 'AI', to: { path: '/', hash: '#ai' } },
  { label: 'Impact', to: { path: '/', hash: '#impact' } },
  { label: 'Leadership', to: { path: '/', hash: '#leadership' } },
  { label: 'Experience', to: { path: '/experience' } },
  { label: 'Contact', to: { path: '/', hash: '#contact' } },
]

// Match the section behind the header: sections marked data-tone="dark" get light text.
const dark = ref(false)
// Fully transparent at the very top, tinted once anything can pass behind the text.
const scrolled = ref(false)

function update() {
  scrolled.value = window.scrollY > 8
  const line = 32
  const section = [...document.querySelectorAll<HTMLElement>('main > section')].find((element) => {
    const { top, bottom } = element.getBoundingClientRect()
    return top <= line && bottom > line
  })
  dark.value = section?.dataset.tone === 'dark'
}

// The journey changes tone while it stays in place, and the page itself renders after the header.
let observer: MutationObserver | undefined

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  observer = new MutationObserver(update)
  observer.observe(document.querySelector('main') ?? document.body, {
    subtree: true,
    childList: true,
    attributeFilter: ['data-tone'],
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
  observer?.disconnect()
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-20 transition-colors duration-150 zoomed:absolute"
    :class="dark ? 'text-white' : 'text-ink'"
  >
    <!-- Taller than the header, so the tint fades out below the text instead of ending in a line. -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 h-[150%] mask-b-from-55% backdrop-blur-md transition-[opacity,background-color] duration-150"
      :class="[dark ? 'bg-ink/75' : 'bg-paper/85', scrolled ? 'opacity-100' : 'opacity-0']"
    />
    <div
      class="relative mx-auto flex w-full max-w-page flex-wrap items-center justify-between gap-x-3 px-6 transition-[padding] duration-300 max-[24rem]:px-4 md:px-10"
      :class="scrolled ? 'py-2' : 'py-6 zoomed:py-0'"
    >
      <RouterLink to="/" class="py-1">
        <span
          class="font-hand text-4xl leading-none [word-spacing:0.12em] whitespace-nowrap max-lg:sr-only"
          >Jose Manuel Córdoba Castillo</span
        >
        <JcMark class="h-9 w-auto zoomed:h-6 lg:hidden" />
      </RouterLink>
      <nav aria-label="Main navigation">
        <ul class="flex flex-wrap gap-x-2 text-[0.8125rem] sm:gap-x-6 sm:text-base">
          <li v-for="link in links" :key="link.label">
            <RouterLink
              :to="link.to"
              class="inline-block py-2.5 transition-colors zoomed:py-1"
              :class="[
                dark ? 'hover:text-highlight' : 'hover:text-accent',
                {
                  'underline decoration-2 underline-offset-8':
                    $route.path === link.to.path && !link.to.hash,
                },
              ]"
              >{{ link.label }}</RouterLink
            >
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
