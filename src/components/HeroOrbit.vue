<script setup lang="ts">
import { computed } from 'vue'
import type { HeroMotion } from '@/components/heroMotion'

// Drawn twice, so the orbit passes behind the portrait and then in front of it.
const { motion, side } = defineProps<{ motion: HeroMotion; side: 'back' | 'front' }>()

const center = { x: 290, y: 392 }
const radius = { x: 318, y: 92 }
const tilt = -16

// One disc for each scene of the journey.
const discs = ['teaching', 'building', 'deciding', 'softball', 'sunrise'] as const

const placed = computed(() => {
  const open = motion.open.value
  const turn = (tilt * Math.PI) / 180
  return discs
    .map((name, index) => {
      const angle = motion.angle.value + (index / discs.length) * 2 * Math.PI
      const x = Math.cos(angle) * radius.x * (0.55 + 0.45 * open)
      const y = Math.sin(angle) * radius.y * (0.55 + 0.45 * open)
      // 0 at the far side of the orbit, 1 at the near side.
      const near = (Math.sin(angle) + 1) / 2
      return {
        name,
        near,
        opacity: open,
        transform: `translate(${center.x + x * Math.cos(turn) - y * Math.sin(turn)} ${
          center.y + x * Math.sin(turn) + y * Math.cos(turn)
        }) scale(${0.62 + near * 0.5})`,
      }
    })
    .filter(({ near }) => (side === 'front' ? near >= 0.5 : near < 0.5))
    .sort((a, b) => a.near - b.near)
})
</script>

<template>
  <g>
    <path
      :d="`M${-radius.x} 0A${radius.x} ${radius.y} 0 0 ${side === 'front' ? 0 : 1} ${radius.x} 0`"
      :transform="`translate(${center.x} ${center.y}) rotate(${tilt})`"
      :opacity="motion.open.value * (side === 'front' ? 0.75 : 0.4)"
      fill="none"
      :stroke="side === 'front' ? '#c5d6d8' : '#45616a'"
      stroke-width="1.5"
    />
    <g v-for="disc in placed" :key="disc.name" :transform="disc.transform" :opacity="disc.opacity">
      <template v-if="disc.name === 'teaching'">
        <circle r="30" fill="#006272" />
        <path d="M0 0L-13-9M0 0L12-12M0 0L14 7M0 0L-8 14" stroke="#fff" stroke-width="2" />
        <g fill="#fff">
          <circle cx="-13" cy="-9" r="3.5" />
          <circle cx="12" cy="-12" r="3.5" />
          <circle cx="14" cy="7" r="3.5" />
          <circle cx="-8" cy="14" r="3.5" />
        </g>
        <circle r="6" fill="#ffc94d" />
      </template>
      <template v-else-if="disc.name === 'building'">
        <circle r="30" fill="#fff" stroke="#c5d6d8" stroke-width="1.5" />
        <g fill="#1f8a99">
          <rect x="-14" y="-14" width="12" height="12" rx="3" />
          <rect x="-14" y="2" width="12" height="12" rx="3" />
          <rect x="2" y="2" width="12" height="12" rx="3" />
        </g>
        <circle cx="8" cy="-8" r="6.5" fill="#ffc94d" />
      </template>
      <template v-else-if="disc.name === 'deciding'">
        <circle r="30" fill="#08262c" stroke="#45616a" stroke-width="1.5" />
        <path
          d="M-15 11L-5 1L3 6L12-7"
          fill="none"
          stroke="#fff"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <circle cx="12" cy="-7" r="5" fill="#ffc94d" />
      </template>
      <template v-else-if="disc.name === 'softball'">
        <circle r="30" fill="#ffc94d" />
        <path
          d="M-17-24Q-3 0-17 24M17-24Q3 0 17 24"
          fill="none"
          stroke="#c8402f"
          stroke-width="2.5"
          stroke-dasharray="4 3"
        />
      </template>
      <template v-else>
        <circle r="30" fill="#1f8a99" />
        <path d="M-13 5A13 13 0 0 1 13 5Z" fill="#ffc94d" />
        <path
          d="M-19 5H19M-12 12H12M-6 18H6"
          stroke="#fff"
          stroke-width="2.5"
          stroke-linecap="round"
        />
      </template>
    </g>
  </g>
</template>
