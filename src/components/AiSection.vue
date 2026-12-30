<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import AiItem from '@/components/AiItem.vue'
import { useInView } from '@/components/inView'
import StreamedText from '@/components/StreamedText.vue'
import { streamText } from '@/components/textStream'
import { ai } from '@/content/home'

// The text appears as if an AI were writing it: the title, the introduction, then the three items.
const title = streamText(ai.title, 200, 80)
const intro = streamText(ai.intro, title.end, 36)

const playing = useInView(useTemplateRef<HTMLElement>('introBlock'), 0.5, '15%', true)
// Far in the past, so nothing waits for an introduction that has not begun.
const introStart = ref(-Infinity)
watch(playing, (now) => {
  if (now) introStart.value = performance.now()
})

// Whoever scrolls on does not want to wait: show the rest at once, instead of an empty section.
const section = useTemplateRef<HTMLElement>('section')
const hurried = ref(false)

function onScroll() {
  const { top } = section.value!.getBoundingClientRect()
  if (top < -120) hurried.value = true
  else if (top > window.innerHeight) hurried.value = false
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <section
    id="ai"
    ref="section"
    :class="{ hurried }"
    data-tone="dark"
    aria-labelledby="ai-title"
    class="overflow-x-clip bg-ink text-white"
  >
    <div class="mx-auto max-w-page px-6 py-24 md:px-10 md:py-36">
      <div ref="introBlock">
        <h2
          id="ai-title"
          class="max-w-[24ch] text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-balance text-highlight md:text-6xl"
        >
          <StreamedText :words="title.words" :playing="playing" underlined />
        </h2>
        <p class="mt-8 max-w-2xl text-xl leading-relaxed">
          <StreamedText :words="intro.words" :playing="playing" />
        </p>
      </div>
      <div class="mt-16 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-12">
        <AiItem
          v-for="item in ai.items"
          :key="item.title"
          :title="item.title"
          :text="item.text"
          :intro-start="introStart"
          :intro-lasts="intro.end"
        />
      </div>
    </div>
  </section>
</template>
