<script setup lang="ts">
import HandMark from '@/components/HandMark.vue'
import type { StreamedWord } from '@/components/textStream'

const { words } = defineProps<{
  words: StreamedWord[]
  playing: boolean
  /** Underline the last word by hand, once it is written. */
  underlined?: boolean
}>()
</script>

<template>
  <span class="sr-only">{{ words.map((word) => word.text).join(' ') }}</span>
  <span aria-hidden="true" :class="{ playing }">
    <template v-for="(word, index) in words" :key="index">
      <span class="word" :style="{ '--at': `${word.at}ms`, '--lasts': `${word.lasts}ms` }"
        ><span class="text">{{ word.text }}</span
        ><HandMark
          v-if="underlined && index === words.length - 1"
          shape="underline"
          :drawn="playing"
          :delay="word.at + 500"
          class="top-full left-0 h-[0.24em] w-full text-white" /></span
      >{{ ' ' }}
    </template>
  </span>
</template>

<style scoped>
.word {
  position: relative;
}

/* `--wait` holds back a whole block until the one before it is done. */
@media (prefers-reduced-motion: no-preference) {
  /* `js` is on the page while its script works. Without it the text must stay readable. */
  :root.js .text {
    opacity: 0;
  }

  .playing .text {
    animation: word 0.4s ease-out calc(var(--at) + var(--wait, 0ms)) forwards;
  }

  :global(.hurried .text) {
    opacity: 1 !important;
    animation: none !important;
  }

  :global(.hurried .word::after) {
    display: none;
  }

  /* The yellow circle marks the place where the text is being written. */
  .playing .word::after {
    content: '';
    position: absolute;
    bottom: 0.18em;
    left: calc(100% + 0.16em);
    width: 0.46em;
    height: 0.46em;
    border-radius: 50%;
    background: var(--color-highlight);
    opacity: 0;
    animation: cursor var(--lasts) step-end calc(var(--at) + var(--wait, 0ms));
  }
}

@keyframes word {
  from {
    color: var(--color-highlight);
    opacity: 0;
  }
  40% {
    color: var(--color-highlight);
  }
  to {
    opacity: 1;
  }
}

@keyframes cursor {
  from,
  to {
    opacity: 1;
  }
}
</style>
