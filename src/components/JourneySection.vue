<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import CtaButtons from '@/components/CtaButtons.vue'
import HandMark from '@/components/HandMark.vue'
import JourneyArt from '@/components/JourneyArt.vue'
import JourneyPhotos from '@/components/JourneyPhotos.vue'
import { hold, useSceneScroll } from '@/components/sceneScroll'
import { hero, journey, linkedInUrl } from '@/content/home'

// The first scene is on paper. The photos after it are dark, so the stage darkens on the way.
const paper = [243, 248, 248]
const ink = [8, 38, 44]
const lastScene = journey.length

const section = useTemplateRef<HTMLElement>('section')
// Position in the journey: 0 is the first scene, 1 the second, and so on.
const time = ref(0)
// The same position without the holds, for the slow camera drift over the photos.
const drift = ref(0)

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

const background = computed(() => {
  const mix = Math.min(1, time.value)
  return `rgb(${paper.map((channel, i) => Math.round(channel + (ink[i]! - channel) * mix)).join(' ')})`
})

// The opening keeps moving on its own, so visitors can pause it.
const paused = ref(false)

// The last word of the headline gets a circle, drawn by hand once the headline is in place.
const circled = hero.headline.lastIndexOf(' ') + 1
const ready = ref(false)

const isActive = (scene: number) => Math.abs(time.value - scene) < 0.4

function captionStyle(scene: number) {
  const distance = time.value - scene
  return {
    opacity: clamp(1 - Math.abs(distance) * 2.5),
    transform: `translateY(${-distance * 4}rem)`,
    pointerEvents: isActive(scene) ? ('auto' as const) : ('none' as const),
  }
}

// Higher follows the scroll more closely, lower is smoother.
const stiffness = 13
let frame = 0
let lastTick = 0
let position = 0
let velocity = 0
let lastGoal = 0
let reducedMotion: MediaQueryList | undefined

function readScroll() {
  const rect = section.value!.getBoundingClientRect()
  return clamp(-rect.top / (rect.height - window.innerHeight)) * lastScene
}

// Hold still while a caption is read, then move through the change of scene.
function toTime(value: number) {
  const scene = Math.floor(value)
  if (reducedMotion?.matches) return Math.round(value)
  const x = clamp((value - scene - hold) / (1 - 2 * hold))
  return scene + x * x * (3 - 2 * x)
}

function tick(now: number) {
  const goal = readScroll()
  const elapsed = Math.min(now - lastTick, 50)
  lastTick = now
  // A link or the back button can skip several scenes at once. Do not play them on the way.
  const jumped = Math.abs(goal - lastGoal) > 1
  lastGoal = goal
  if (jumped || reducedMotion?.matches) {
    position = goal
    velocity = 0
  } else {
    // A spring without bounce: speed builds up and fades out, so wheel steps blend together.
    const distance = position - goal
    const change = (velocity + stiffness * distance) * (elapsed / 1000)
    const decay = Math.exp((-stiffness * elapsed) / 1000)
    velocity = (velocity - stiffness * change) * decay
    position = goal + (distance + change) * decay
  }
  const settled = Math.abs(goal - position) < 0.0005 && Math.abs(velocity) < 0.005
  if (settled) {
    position = goal
    velocity = 0
  }
  time.value = toTime(position)
  drift.value = reducedMotion?.matches ? time.value : position
  frame = settled ? 0 : requestAnimationFrame(tick)
}

function onScroll() {
  if (frame) return
  lastTick = performance.now()
  frame = requestAnimationFrame(tick)
}

// The key already moves at an even speed, so follow it exactly.
useSceneScroll(section, lastScene, () => {
  position = lastGoal = readScroll()
  velocity = 0
})

onMounted(() => {
  ready.value = true
  reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
  position = lastGoal = readScroll()
  time.value = toTime(position)
  drift.value = reducedMotion?.matches ? time.value : position
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>

<template>
  <section
    ref="section"
    aria-label="Introduction"
    :data-tone="time < 0.5 ? 'light' : 'dark'"
    class="journey relative h-[650svh]"
  >
    <div class="sticky top-0 h-svh overflow-hidden" :style="{ backgroundColor: background }">
      <div class="@container relative mx-auto h-full max-w-page">
        <JourneyArt
          :moving="time < 1 && !paused"
          class="absolute top-28 left-1/2 zoomed:hidden size-[min(84vw,42svh,100svh-26.5rem)] md:size-[min(84vw,56svh)] -translate-x-1/2 wide:top-1/2 wide:right-10 wide:left-auto wide:size-[min(44cqw,74svh)] wide:translate-x-0 wide:-translate-y-1/2"
        />
        <JourneyPhotos
          :time="time"
          :drift="drift"
          class="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2"
        />

        <div
          class="absolute inset-x-6 bottom-8 zoomed:bottom-2 wide:inset-x-auto wide:top-0 wide:bottom-0 wide:left-10 wide:flex wide:w-[46%] wide:flex-col wide:justify-center short:pt-12"
          :style="captionStyle(0)"
        >
          <p class="rise text-muted max-[22rem]:hidden wide:text-lg short:hidden">
            {{ hero.eyebrow }}
          </p>
          <h1
            class="rise rise-2 isolate mt-3 text-[clamp(2.5rem,6.2cqw,8rem)] leading-none font-medium tracking-[-0.04em] text-balance wide:mt-5 zoomed:text-2xl"
          >
            {{ hero.headline.slice(0, circled)
            }}<span class="relative inline-block"
              >{{ hero.headline.slice(circled)
              }}<HandMark
                shape="circle"
                :drawn="ready && time < 0.4"
                :delay="900"
                class="-top-[12%] -left-[13%] h-[126%] w-[134%] -z-10 text-highlight"
            /></span>
          </h1>
          <p
            class="rise rise-3 mt-6 hidden max-w-xl text-lg leading-relaxed text-muted 2xl:max-w-2xl 2xl:text-xl wide:block short:hidden"
          >
            {{ hero.intro }}
          </p>
          <CtaButtons class="rise rise-3 mt-6 wide:mt-9 zoomed:mt-2" :focusable="isActive(0)" />
        </div>

        <button
          v-show="time < 0.4"
          type="button"
          :aria-label="paused ? 'Play animation' : 'Pause animation'"
          class="absolute right-4 bottom-6 grid size-11 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-line/50 hover:text-ink motion-reduce:hidden wide:right-8"
          :style="{ opacity: captionStyle(0).opacity }"
          @click="paused = !paused"
        >
          <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true">
            <path :d="paused ? 'M7 4.5v15l12-7.5z' : 'M6.5 5h3.5v14H6.5zM14 5h3.5v14H14z'" />
          </svg>
        </button>

        <div
          v-for="(caption, index) in journey"
          :key="caption"
          class="absolute inset-x-6 bottom-16 text-white zoomed:bottom-4 wide:inset-x-auto wide:top-0 wide:bottom-0 wide:left-10 wide:flex wide:w-[44%] wide:flex-col wide:items-start wide:justify-center"
          :style="captionStyle(index + 1)"
        >
          <p
            class="text-[clamp(1.875rem,4.3cqw,5.5rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance zoomed:text-2xl"
          >
            {{ caption }}
          </p>
          <a
            v-if="index + 1 === lastScene"
            :href="linkedInUrl"
            :tabindex="isActive(lastScene) ? undefined : -1"
            class="mt-8 inline-block rounded-full bg-white px-7 py-3.5 font-medium text-ink transition-colors hover:bg-highlight"
            >Message me on LinkedIn</a
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Without its script the journey cannot move, so show only the first scene. */
:root:not(.js) .journey {
  height: 100svh;
}
</style>
