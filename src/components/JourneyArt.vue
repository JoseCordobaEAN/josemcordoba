<script setup lang="ts">
import { useTemplateRef } from 'vue'
import portrait from '@/assets/images/portrait.webp'
import HeroOrbit from '@/components/HeroOrbit.vue'
import { useHeroMotion } from '@/components/heroMotion'

const { moving } = defineProps<{
  /** Off while the first scene is out of view, or when the visitor pauses it. */
  moving: boolean
}>()

const motion = useHeroMotion(useTemplateRef<SVGElement>('root'), () => moving)
const parallax = (amount: number) => ({
  transform: `translate(calc(var(--px, 0) * ${amount}px), calc(var(--py, 0) * ${amount}px))`,
})

const sun = { x: 440, y: 165, r: 135 }
</script>

<template>
  <svg
    ref="root"
    data-art
    viewBox="0 0 600 600"
    overflow="visible"
    aria-hidden="true"
    :class="{ still: !moving }"
  >
    <defs>
      <clipPath id="portrait-clip"><circle cx="290" cy="335" r="235" /></clipPath>
      <clipPath id="sun-clip"><circle :cx="sun.x" :cy="sun.y" :r="sun.r" /></clipPath>
      <radialGradient id="sun-halo">
        <stop offset=".5" stop-color="#ffc94d" stop-opacity=".45" />
        <stop offset="1" stop-color="#ffc94d" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="sun-light">
        <stop offset="0" stop-color="#fff6d6" />
        <stop offset="1" stop-color="#fff6d6" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="sun-ember">
        <stop offset="0" stop-color="#ff9d3c" stop-opacity=".9" />
        <stop offset="1" stop-color="#ff9d3c" stop-opacity="0" />
      </radialGradient>
    </defs>

    <g :style="parallax(16)">
      <g class="sun-rise">
        <circle class="sun-halo" :cx="sun.x" :cy="sun.y" :r="sun.r * 1.75" fill="url(#sun-halo)" />
        <circle :cx="sun.x" :cy="sun.y" :r="sun.r" fill="#ffc94d" />
        <g clip-path="url(#sun-clip)">
          <circle
            class="sun-ember"
            :cx="sun.x"
            :cy="sun.y"
            :r="sun.r * 1.1"
            fill="url(#sun-ember)"
          />
          <circle
            class="sun-light"
            :cx="sun.x"
            :cy="sun.y"
            :r="sun.r * 0.9"
            fill="url(#sun-light)"
          />
        </g>
      </g>
    </g>

    <!-- The portrait, in front of the sun -->
    <g :style="parallax(-14)"><HeroOrbit :motion="motion" side="back" /></g>
    <g :style="parallax(-5)">
      <image
        :href="portrait"
        x="55"
        y="100"
        width="470"
        height="470"
        clip-path="url(#portrait-clip)"
      />
    </g>
    <g :style="parallax(-14)"><HeroOrbit :motion="motion" side="front" /></g>
  </svg>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .sun-rise {
    animation: sun-rise 1.8s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  }

  .sun-halo,
  .sun-light,
  .sun-ember {
    transform-box: fill-box;
    transform-origin: center;
  }

  .sun-halo {
    animation: sun-halo 7s ease-in-out infinite alternate;
  }

  .sun-light {
    animation: sun-light 13s ease-in-out infinite alternate;
  }

  .sun-ember {
    animation: sun-ember 17s ease-in-out infinite alternate;
  }

  .still * {
    animation-play-state: paused;
  }
}

@keyframes sun-rise {
  from {
    transform: translate(-90px, 130px);
  }
}

@keyframes sun-halo {
  from {
    transform: scale(0.88);
  }
  to {
    transform: scale(1.12);
  }
}

@keyframes sun-light {
  from {
    transform: translate(-30%, -34%);
  }
  50% {
    transform: translate(26%, -38%) scale(1.15);
  }
  to {
    transform: translate(38%, 8%) scale(0.9);
  }
}

@keyframes sun-ember {
  from {
    transform: translate(48%, 40%);
  }
  50% {
    transform: translate(-10%, 52%) scale(1.2);
  }
  to {
    transform: translate(-46%, 10%);
  }
}
</style>
