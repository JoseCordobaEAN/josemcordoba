<script setup lang="ts">
import { useId, useTemplateRef } from 'vue'
import { useInView } from '@/components/inView'
import { strokes, viewBox } from '@/components/signatureStrokes'

const written = useInView(useTemplateRef<HTMLElement>('root'), 0.6)
const id = useId()

// One stroke after the other, with a short lift of the pen in between.
const pace = 0.75
let start = 0
const timed = strokes.map((stroke) => {
  const lasts = 60 + stroke.length * pace
  const at = start
  start += lasts + 30
  return { ...stroke, at, lasts }
})
</script>

<template>
  <div ref="root" role="img" aria-label="Signature of Jose Córdoba">
    <svg :viewBox="viewBox" class="w-full" :class="{ written }" aria-hidden="true">
      <!-- The ink is always there. Each mask follows the pen and uncovers it. -->
      <g v-for="(stroke, index) in timed" :key="index">
        <mask
          :id="`${id}-${index}`"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="100%"
          height="100%"
        >
          <path
            class="track"
            :d="stroke.track"
            :stroke-width="stroke.length > 200 ? 13 : 9"
            pathLength="1"
            :style="{ '--at': `${stroke.at}ms`, '--lasts': `${stroke.lasts}ms` }"
          />
        </mask>
        <path :d="stroke.shape" fill="currentColor" :mask="`url(#${id}-${index})`" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.track {
  fill: none;
  stroke: white;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 1 2;
  stroke-dashoffset: 1;
  opacity: 0;
}

.written .track {
  stroke-dashoffset: 0;
  opacity: 1;
}

:root:not(.js) .track {
  stroke-dashoffset: 0;
  opacity: 1;
}

@media (prefers-reduced-motion: no-preference) {
  .written .track {
    transition:
      stroke-dashoffset var(--lasts) ease-in-out var(--at),
      opacity 0s var(--at);
  }
}
</style>
