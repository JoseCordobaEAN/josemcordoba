<script setup lang="ts">
const { shape } = defineProps<{
  shape: 'circle' | 'underline'
  /** Turn on to draw the mark, off to take it away again. */
  drawn: boolean
  /** Milliseconds before the pen starts. */
  delay?: number
}>()

const shapes = {
  circle: {
    viewBox: '0 0 200 100',
    width: 4,
    path: 'M150 11C108 1 42 5 15 35-6 62 38 93 102 94c60 1 96-20 93-49C192 17 138 4 82 9 68 11 55 15 45 20',
  },
  underline: {
    viewBox: '0 0 200 20',
    width: 4.5,
    path: 'M3 11C52 5 128 3 196 6 146 8 92 11 54 17',
  },
}
</script>

<template>
  <!-- Stretched over the text it marks. The parent sets the place, size and colour. -->
  <svg
    :viewBox="shapes[shape].viewBox"
    preserveAspectRatio="none"
    aria-hidden="true"
    class="mark pointer-events-none absolute overflow-visible"
    :class="{ drawn }"
    :style="{ '--delay': `${delay ?? 0}ms` }"
    fill="none"
    stroke="currentColor"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path :d="shapes[shape].path" :stroke-width="shapes[shape].width" pathLength="1" />
  </svg>
</template>

<style scoped>
/* Tailwind keeps images inside their parent, but a circle is wider than its text. */
.mark {
  max-width: none;
}

path {
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1;
  opacity: 0;
}

.drawn path {
  stroke-dashoffset: 0;
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .drawn path {
    transition:
      stroke-dashoffset 0.9s cubic-bezier(0.5, 0.1, 0.3, 1) var(--delay),
      opacity 0.05s var(--delay);
  }
}
</style>
