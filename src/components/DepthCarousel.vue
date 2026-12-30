<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import { places, type PlaceKind } from '@/content/home'

const { open } = defineProps<{
  /** Fan the cards out all the way. */
  open: boolean
}>()

const looks: Record<PlaceKind, string> = {
  Work: 'bg-ink text-white',
  Teaching: 'bg-accent text-white',
  Studies: 'bg-accent text-white',
  Volunteering: 'bg-white text-ink ring-1 ring-line ring-inset',
  'Own project': 'bg-white text-ink ring-1 ring-line ring-inset',
  'Beyond work': 'bg-highlight text-ink',
}

// A normal sideways scroll area, so swipes, trackpads and keys work as everywhere else. The depth is
// drawn on top of it, from how far each card is from the middle.
const scroller = useTemplateRef<HTMLElement>('scroller')
const items = useTemplateRef<HTMLElement[]>('items')
const first = places.findIndex((place) => place.kind === 'Work')
const active = ref(first)
// Before the section is reached the cards are half open, so it is clear there are more.
const resting = 0.5
let spread = resting

const cardWidth = () => items.value![0]!.getBoundingClientRect().width

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

function draw() {
  const area = scroller.value!
  const width = cardWidth()
  if (!width) return
  const position = area.scrollLeft / width
  active.value = Math.min(places.length - 1, Math.max(0, Math.round(position)))
  items.value!.forEach((item, index) => {
    const distance = index - position
    const away = Math.abs(distance)
    const card = item.firstElementChild as HTMLElement
    const hidden = away > 5
    // Only out of sight: screen readers can still go through the whole list.
    item.style.opacity = hidden ? '0' : ''
    if (hidden) return
    item.style.zIndex = `${100 - Math.round(away * 10)}`
    // At 0 every card would sit in the middle. The further open, the more they spread and turn.
    const x = -distance * width * (1 - spread * 0.62)
    const turn = -Math.max(-1, Math.min(1, distance)) * 32 * spread
    card.style.transform = `translateX(${x}px) perspective(1100px) translateZ(${-Math.min(away, 5) * 130}px) rotateY(${turn}deg)`
    // Cards further back fade into the page, like distance in fog.
    card.style.setProperty('--fog', `${Math.min(0.94, away * 0.22)}`)
  })
}

let frame = 0
function onScroll() {
  if (!frame) {
    frame = requestAnimationFrame(() => {
      frame = 0
      draw()
    })
  }
}

let opening = 0
watch(
  () => open,
  (now) => {
    cancelAnimationFrame(opening)
    if (!now || reducedMotion()) {
      spread = now ? 1 : resting
      return draw()
    }
    const start = performance.now()
    function step(time: number) {
      const progress = Math.min(1, Math.max(0, (time - start) / 1300))
      spread = 1 - (1 - resting) * (1 - progress) ** 4
      draw()
      if (progress < 1) opening = requestAnimationFrame(step)
    }
    opening = requestAnimationFrame(step)
  },
)

// Read out after a button or arrow key, but not while swiping through many cards.
const announcement = ref('')

let aim = { index: first, until: 0 }

function move(step: 1 | -1) {
  // Quick presses add up, even while the cards are still on their way.
  const from = performance.now() < aim.until ? aim.index : active.value
  const index = Math.min(places.length - 1, Math.max(0, from + step))
  aim = { index, until: performance.now() + 500 }
  const place = places[index]!
  announcement.value = `${place.name}, ${place.role}`
  go(index)
}

function go(index: number) {
  const target = Math.min(places.length - 1, Math.max(0, index))
  scroller.value!.scrollTo({
    left: target * cardWidth(),
    behavior: reducedMotion() ? 'instant' : 'smooth',
  })
}

// Touch and trackpads scroll by themselves. This adds dragging with a mouse.
let drag: { x: number; left: number; moved: boolean } | undefined
const dragging = ref(false)

function onPointerDown(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || event.button !== 0) return
  drag = { x: event.clientX, left: scroller.value!.scrollLeft, moved: false }
}

function onPointerMove(event: PointerEvent) {
  if (!drag) return
  const by = event.clientX - drag.x
  if (!drag.moved && Math.abs(by) < 6) return
  drag.moved = dragging.value = true
  scroller.value!.scrollTo({ left: drag.left - by * 1.6, behavior: 'instant' })
}

function onPointerUp() {
  if (!drag) return
  if (drag.moved) {
    const width = cardWidth()
    const from = Math.round(drag.left / width)
    const to = scroller.value!.scrollLeft / width
    // A short pull is enough to turn one card.
    const next = Math.abs(to - from) > 0.15 ? from + Math.sign(to - from) : from
    go(Math.abs(to - from) > 1 ? Math.round(to) : next)
    setTimeout(() => (dragging.value = false), 500)
  }
  drag = undefined
}

function onCardClick(index: number) {
  if (!dragging.value) go(index)
}

onMounted(() => {
  spread = open ? 1 : resting
  scroller.value!.scrollLeft = first * cardWidth()
  draw()
  window.addEventListener('resize', onScroll)
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  cancelAnimationFrame(opening)
  window.removeEventListener('resize', onScroll)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
})
</script>

<template>
  <div class="relative">
    <!-- A hint for the mouse, gone after the first move. -->
    <p
      aria-hidden="true"
      class="pointer-events-none absolute -top-9 left-[calc(50%+9rem)] z-10 hidden items-start text-accent transition-opacity duration-500 lg:pointer-fine:flex"
      :class="open && active === first ? 'opacity-100 delay-1000' : 'opacity-0'"
    >
      <svg viewBox="0 0 70 60" class="mt-3 w-16" fill="none" stroke="currentColor">
        <g stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M66 8C44 4 22 16 12 48" />
          <path d="M3 35c4 4 7 9 9 14 3-6 8-10 14-13" />
        </g>
      </svg>
      <span class="ml-2 font-hand text-4xl leading-none">drag the cards</span>
    </p>
    <ul
      ref="scroller"
      tabindex="0"
      aria-label="Places and projects, from newest to oldest"
      class="relative flex [scrollbar-width:none] overflow-x-auto overflow-y-hidden px-[calc(50%-var(--card)/2)] py-8 select-none [--card:min(19rem,76vw)] focus-visible:-outline-offset-4"
      :class="dragging ? 'cursor-grabbing' : 'cursor-grab snap-x snap-mandatory'"
      @scroll.passive="onScroll"
      @pointerdown="onPointerDown"
      @keydown.left.prevent="move(-1)"
      @keydown.right.prevent="move(1)"
    >
      <li
        v-for="(place, index) in places"
        :key="place.name + place.kind"
        ref="items"
        class="relative w-(--card) shrink-0 snap-center"
        @click="onCardClick(index)"
      >
        <article
          class="card relative flex h-full min-h-96 flex-col overflow-hidden rounded-3xl p-7"
          :class="looks[place.kind]"
        >
          <p class="flex justify-between gap-4 text-sm">
            <span>{{ place.kind }}</span>
            <span v-if="place.years" class="whitespace-nowrap tabular-nums">{{ place.years }}</span>
          </p>
          <!-- The name is right below, so the logo itself needs no description. -->
          <div
            v-if="place.logo"
            class="mt-6 flex h-16 max-w-44 items-center self-start"
            :class="{
              'rounded-xl bg-white px-4 py-2.5': !place.logo.look,
              'rounded-xl bg-ink p-1.5': place.logo.look === 'dark',
            }"
          >
            <img
              :src="place.logo.src"
              alt=""
              draggable="false"
              class="max-h-full max-w-full"
              :class="{ 'rounded-xl': place.logo.look === 'square' }"
            />
          </div>
          <h3
            class="mt-auto leading-[1.08] font-medium tracking-[-0.03em] text-balance"
            :class="place.name.length > 24 ? 'text-2xl' : 'text-3xl'"
          >
            {{ place.name }}
          </h3>
          <p class="mt-3 font-medium">{{ place.role }}</p>
          <p class="mt-2 leading-snug opacity-80">{{ place.text }}</p>
        </article>
      </li>
    </ul>

    <p class="sr-only" aria-live="polite">{{ announcement }}</p>
    <div class="mt-2 flex items-center justify-center gap-5">
      <button
        type="button"
        aria-label="Newer place"
        :aria-disabled="active === 0"
        class="grid size-12 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:bg-white aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent"
        @click="move(-1)"
      >
        <svg
          viewBox="0 0 24 24"
          class="size-5"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <p class="min-w-28 text-center text-muted tabular-nums">
        {{ places[active]!.years ?? places[active]!.kind }}
      </p>
      <button
        type="button"
        aria-label="Older place"
        :aria-disabled="active === places.length - 1"
        class="grid size-12 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:bg-white aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent"
        @click="move(1)"
      >
        <svg
          viewBox="0 0 24 24"
          class="size-5"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-paper);
  opacity: var(--fog, 0);
  pointer-events: none;
}
</style>
