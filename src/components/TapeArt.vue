<script setup lang="ts">
import type { Art } from '@/content/experience'

defineProps<{ art: Art | 'next' }>()

const rays = Array.from({ length: 16 }, (_, index) => index * 22.5)
</script>

<template>
  <!-- Two colours, `--one` and `--two`, which each tape sets. -->
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <g v-if="art === 'blocks'">
      <rect x="10" y="50" width="38" height="38" fill="var(--one)" />
      <rect x="52" y="50" width="38" height="38" fill="var(--two)" />
      <rect x="31" y="8" width="38" height="38" fill="var(--one)" />
      <circle cx="50" cy="27" r="9" fill="var(--two)" />
    </g>
    <g v-else-if="art === 'code'" fill="none" stroke-width="11">
      <path d="M32 22 9 50l23 28M68 22l23 28-23 28" stroke="var(--one)" />
      <path d="M58 14 42 86" stroke="var(--two)" />
    </g>
    <g v-else-if="art === 'orbit'">
      <circle cx="50" cy="50" r="27" fill="var(--two)" />
      <path
        d="M27 61C9 74 1 83 5 88c7 8 36-7 61-31S101 14 95 10c-5-4-16 1-32 13"
        fill="none"
        stroke="var(--one)"
        stroke-width="6"
        stroke-linecap="round"
      />
      <circle cx="82" cy="76" r="7" fill="var(--one)" />
    </g>
    <g v-else-if="art === 'waves'" fill="none" stroke-width="8">
      <path
        v-for="(y, index) in [16, 33, 50, 67, 84]"
        :key="y"
        :d="`M4 ${y}q11.5-16 23 0t23 0 23 0 23 0`"
        :stroke="index === 2 ? 'var(--two)' : 'var(--one)'"
      />
    </g>
    <g v-else-if="art === 'pulse'" fill="none" stroke-width="7" stroke-linejoin="bevel">
      <circle cx="50" cy="50" r="38" fill="var(--two)" />
      <path d="M2 52h26l9-26 15 50 12-34 6 10h28" stroke="var(--one)" />
    </g>
    <g v-else-if="art === 'dots'">
      <template v-for="row in 5" :key="row">
        <circle
          v-for="column in 5"
          :key="column"
          :cx="column * 19 - 7"
          :cy="row * 19 - 7"
          :r="1.6 + (row + column) * 0.65"
          :fill="row === column ? 'var(--two)' : 'var(--one)'"
        />
      </template>
    </g>
    <g v-else-if="art === 'grid'">
      <template v-for="row in 3" :key="row">
        <rect
          v-for="column in 3"
          :key="column"
          :x="column * 29 - 21"
          :y="row * 29 - 21"
          width="24"
          height="24"
          rx="3"
          :fill="row === 2 && column === 3 ? 'var(--two)' : 'var(--one)'"
        />
      </template>
    </g>
    <g v-else-if="art === 'bars'">
      <rect
        v-for="bar in 5"
        :key="bar"
        :x="bar * 18 - 12"
        :y="86 - bar * 14"
        width="13"
        :height="bar * 14"
        :fill="bar === 5 ? 'var(--two)' : 'var(--one)'"
      />
    </g>
    <g v-else-if="art === 'mane'">
      <path
        v-for="ray in rays"
        :key="ray"
        d="M43 27 50 3l7 24z"
        fill="var(--one)"
        :transform="`rotate(${ray} 50 50)`"
      />
      <circle cx="50" cy="50" r="20" fill="var(--two)" />
    </g>
    <g v-else-if="art === 'peaks'">
      <circle cx="69" cy="28" r="14" fill="var(--two)" />
      <path d="M2 88 35 26l33 62z" fill="var(--one)" />
      <path d="M50 88l23-42 25 42z" fill="var(--one)" opacity=".6" />
    </g>
    <g v-else-if="art === 'sprout'">
      <path d="M50 92V46" stroke="var(--one)" stroke-width="6" />
      <path d="M50 56C48 30 32 18 8 18c1 26 17 39 42 38z" fill="var(--one)" />
      <path d="M50 46c1-20 14-32 38-33-1 22-14 34-38 33z" fill="var(--two)" />
    </g>
    <g v-else-if="art === 'sun'">
      <path d="M12 50a38 38 0 0 1 76 0z" fill="var(--two)" />
      <rect
        v-for="(line, index) in [54, 65, 76]"
        :key="line"
        :x="12 + index * 6"
        :y="line"
        :width="76 - index * 12"
        :height="7 - index * 1.5"
        fill="var(--one)"
      />
    </g>
    <!-- The tape that is not recorded yet. -->
    <g v-else fill="none" stroke="var(--one)" stroke-width="4" stroke-linecap="round">
      <circle cx="50" cy="50" r="36" stroke-dasharray="1 9.05" />
      <path d="M50 36v28M36 50h28" stroke="var(--two)" stroke-width="6" />
    </g>
  </svg>
</template>
