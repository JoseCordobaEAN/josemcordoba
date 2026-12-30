<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { useInView } from '@/components/inView'
import StreamedText from '@/components/StreamedText.vue'
import { streamText } from '@/components/textStream'

const { title, text, introStart, introLasts } = defineProps<{
  title: string
  text: string
  /** When the introduction above last began, and how long it takes, in milliseconds. */
  introStart: number
  introLasts: number
}>()

const titleStream = streamText(title, 0, 50)
const textStream = streamText(text, titleStream.end, 30)

const playing = useInView(useTemplateRef<HTMLElement>('root'), 0.5, '15%', true)
const start = ref(0)
watch(playing, (now) => {
  if (now) start.value = performance.now()
})
// Wait for the introduction, unless it began again later, after the visitor scrolled back up.
const wait = computed(() =>
  introStart > start.value + 100 ? 0 : Math.max(0, introStart + introLasts - start.value),
)
</script>

<template>
  <div ref="root" class="max-w-md" :style="{ '--wait': `${wait}ms` }">
    <h3 class="text-2xl font-medium tracking-tight">
      <StreamedText :words="titleStream.words" :playing="playing" />
    </h3>
    <p class="mt-3 text-lg leading-relaxed text-white/80">
      <StreamedText :words="textStream.words" :playing="playing" />
    </p>
  </div>
</template>
