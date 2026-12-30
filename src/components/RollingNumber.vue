<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useInView } from '@/components/inView'

const { value, ready } = defineProps<{
  /** A figure as text, such as "2,400+". Only its digits roll. */
  value: string
  /** Whether the visitor has reached the section, so it does not roll at the edge of the screen. */
  ready: boolean
}>()

// Each digit rolls on a strip from itself, through all the others, back to itself. So the figure is
// right before, during and after. Digits further right turn more, as on an odometer.
let column = 0
const characters = [...value].map((text) => {
  if (!/\d/.test(text)) return { text }
  const turns = Math.min(++column, 3)
  const rows = Array.from({ length: turns * 10 + 1 }, (_, row) => (Number(text) + row) % 10)
  return { text, rows, delay: (column - 1) * 90 }
})

const root = useTemplateRef<HTMLElement>('root')
const inView = useInView(root, 0.9, '0%')
const rolled = computed(() => ready && inView.value)
</script>

<template>
  <span ref="root" class="inline-block">
    <span class="sr-only">{{ value }}</span>
    <span aria-hidden="true" class="flex select-none">
      <template v-for="(character, index) in characters" :key="index">
        <span v-if="character.rows" class="relative overflow-y-clip">
          <!-- Keeps the width of the final digit, so nothing shifts while the strip rolls. -->
          <span class="invisible">{{ character.text }}</span>
          <span
            class="absolute top-0 left-1/2 flex flex-col items-center"
            :class="{
              'transition-transform duration-[2200ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none':
                rolled,
            }"
            :style="{
              transform: `translate(-50%, ${rolled ? 1 - character.rows.length : 0}em)`,
              transitionDelay: rolled ? `${character.delay}ms` : undefined,
            }"
          >
            <span v-for="(digit, row) in character.rows" :key="row" class="h-[1em]">{{
              digit
            }}</span>
          </span>
        </span>
        <span v-else>{{ character.text }}</span>
      </template>
    </span>
  </span>
</template>
