<script setup lang="ts">
import { onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import { useInView } from '@/components/inView'

const {
  text,
  ready,
  delay = 0,
} = defineProps<{
  text: string
  /** Whether the visitor has reached the section. The text stays readable until then. */
  ready: boolean
  /** Milliseconds to wait, so texts that appear together decode one after another. */
  delay?: number
}>()

// Thin letters get thin symbols, so neighbours do not overlap.
const thinLetters = /[fijlrtI.,’']/
const thinSymbols = '1/|!:;'
const symbols = '023457<>{}=+*?#'
const letterMs = 32
const symbolMs = 55

function randomSymbol(letter: string) {
  const set = thinLetters.test(letter) ? thinSymbols : symbols
  return set[Math.floor(Math.random() * set.length)]!
}

let count = 0
const words = text.split(' ').map((word) => [...word].map((letter) => ({ letter, index: count++ })))
const letters = words.flat()

const scrambled = ref(letters.map(({ letter }) => randomSymbol(letter)))
// How many letters, from the start, already show the real text.
const decoded = ref(letters.length)

const inView = useInView(useTemplateRef<HTMLElement>('root'), 0.9, '0%')
let frame = 0

watch([inView, () => ready], () => {
  cancelAnimationFrame(frame)
  decoded.value = letters.length
  if (!inView.value || !ready) return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  decoded.value = 0
  const start = performance.now()
  let lastChange = 0
  function step(time: number) {
    // Let every letter flicker a little before the first one settles.
    decoded.value = Math.max(0, Math.floor((time - start - delay - 250) / letterMs))
    if (time - lastChange > symbolMs) {
      lastChange = time
      scrambled.value = letters.map(({ letter }) => randomSymbol(letter))
    }
    if (decoded.value < letters.length) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <span ref="root" class="block">
    <span class="sr-only">{{ text }}</span>
    <span aria-hidden="true">
      <template v-for="(word, position) in words" :key="position">
        <span class="whitespace-nowrap"
          ><span
            v-for="{ letter, index } in word"
            :key="index"
            class="letter"
            :data-symbol="index < decoded ? undefined : scrambled[index]"
            >{{ letter }}</span
          ></span
        >{{ ' ' }}
      </template>
    </span>
  </span>
</template>

<style scoped>
.letter {
  position: relative;
}

/* The real letter stays in place, unseen, so the text never moves. */
@media (prefers-reduced-motion: no-preference) {
  .letter[data-symbol] {
    color: transparent;
  }

  /* On every letter, also when empty, because adding it later would change the letter spacing. */
  .letter::after {
    content: '';
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    color: var(--color-accent);
    opacity: 0.55;
  }

  .letter[data-symbol]::after {
    content: attr(data-symbol);
  }
}
</style>
