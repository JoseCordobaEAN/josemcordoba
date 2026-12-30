<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import RoleStory from '@/components/RoleStory.vue'
import { cover, placeOnShelf, shortestWay, step } from '@/components/shelfGeometry'
import TapeArt from '@/components/TapeArt.vue'
import TapeCover from '@/components/TapeCover.vue'
import { newest, tapes } from '@/components/tapes'

const count = tapes.length
const wrap = (index: number) => ((index % count) + count) % count
const thisYear = `${new Date().getFullYear()}`

// The shelf has no end: after the empty tape comes the first role again. `target` is a whole tape,
// and `position` follows it like a spring.
const position = ref(newest)
const target = ref(newest)
const tilt = ref({ x: 0, y: 0 })
let tiltTarget = { x: 0, y: 0 }

const active = computed(() => wrap(Math.round(target.value)))
const tape = computed(() => tapes[active.value]!)
const forward = ref(true)
const placed = computed(() =>
  tapes.map((_, index) => placeOnShelf(shortestWay(position.value, index, count), tilt.value)),
)

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

let frame = 0
let last = 0
function animate(time: number) {
  const seconds = Math.min(0.05, (time - last) / 1000)
  last = time
  const ease = (speed: number) => 1 - Math.exp(-speed * seconds)
  position.value += (target.value - position.value) * ease(drag?.moved ? 22 : 6)
  tilt.value = {
    x: tilt.value.x + (tiltTarget.x - tilt.value.x) * ease(8),
    y: tilt.value.y + (tiltTarget.y - tilt.value.y) * ease(8),
  }
  const moving =
    Math.abs(target.value - position.value) > 0.0005 ||
    Math.abs(tiltTarget.x - tilt.value.x) + Math.abs(tiltTarget.y - tilt.value.y) > 0.02
  if (!moving) position.value = target.value
  frame = moving || drag ? requestAnimationFrame(animate) : 0
}

function start() {
  if (reducedMotion()) {
    position.value = target.value
  } else if (!frame) {
    last = performance.now()
    frame = requestAnimationFrame(animate)
  }
}

function move(by: number) {
  if (!by) return
  forward.value = by > 0
  target.value = Math.round(target.value) + by
  start()
}

const goTo = (index: number) => move(shortestWay(active.value, index, count))

const shelf = useTemplateRef<HTMLElement>('shelf')
const dragging = ref(false)
let drag:
  | { x: number; from: number; moved: boolean; lastX: number; speed: number; time: number }
  | undefined

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  drag = {
    x: event.clientX,
    from: target.value,
    moved: false,
    lastX: event.clientX,
    speed: 0,
    time: event.timeStamp,
  }
}

function onPointerMove(event: PointerEvent) {
  if (!drag) return
  const by = event.clientX - drag.x
  if (!drag.moved && Math.abs(by) < 6) return
  drag.moved = dragging.value = true
  const elapsed = Math.max(1, event.timeStamp - drag.time)
  drag.speed = drag.speed * 0.6 + ((event.clientX - drag.lastX) / elapsed) * 0.4
  drag.lastX = event.clientX
  drag.time = event.timeStamp
  const width = tapeHeight() * step
  forward.value = by < 0
  target.value = drag.from - by / width
  start()
}

function onPointerUp(event: PointerEvent) {
  if (!drag) return
  const { moved, speed, time } = drag
  drag = undefined
  if (!moved) return
  // A quick flick carries on for a few tapes, unless the pointer stopped before letting go.
  const flick = event.type === 'pointerup' && event.timeStamp - time < 80 ? speed * 180 : 0
  target.value = Math.round(target.value - flick / (tapeHeight() * step))
  start()
  // The click that ends a drag comes right after this.
  setTimeout(() => (dragging.value = false))
}

const tapeHeight = () =>
  (shelf.value!.querySelector<HTMLElement>('.tape')?.offsetHeight ?? 0) || 400

/** How far the pointer is from the middle of the shelf, in tape heights. */
function fromMiddle(event: MouseEvent) {
  const { left, top, width, height } = shelf.value!.getBoundingClientRect()
  return {
    x: (event.clientX - left - width / 2) / tapeHeight(),
    y: (event.clientY - top - height / 2) / tapeHeight(),
  }
}

function onHover(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || reducedMotion()) return
  const { x, y } = fromMiddle(event)
  const near = Math.abs(x) < 0.35 && Math.abs(y) < 0.55
  tiltTarget = near ? { x: -y * 14, y: x * 34 } : { x: 0, y: 0 }
  start()
}

function onLeave() {
  tiltTarget = { x: 0, y: 0 }
  start()
}

// Only a sideways swipe on a trackpad. Scrolling down keeps moving the page.
let settle: ReturnType<typeof setTimeout> | undefined
function onWheel(event: WheelEvent) {
  if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
  event.preventDefault()
  forward.value = event.deltaX > 0
  target.value += event.deltaX / (tapeHeight() * step) / 1.6
  start()
  clearTimeout(settle)
  settle = setTimeout(() => {
    target.value = Math.round(target.value)
    start()
  }, 140)
}

const opened = ref(false)

let picked = false

function onClick(event: MouseEvent) {
  if (dragging.value) return
  // The first click of a double click moves the shelf, so the second one can land on another tape
  // or between two. It opens the tape of the first click, which is on its way to the middle.
  if (event.detail > 1) {
    if (picked) opened.value = true
    picked = false
    return
  }
  const index = tapeAt(event)
  picked = index >= 0
  if (index === active.value) opened.value = true
  else if (picked) goTo(index)
}

function tapeAt(event: MouseEvent) {
  // Browsers do not find the open cover under the pointer, because its tape stands edge-on.
  const { x, y } = fromMiddle(event)
  if (Math.abs(x) < cover / 2 && Math.abs(y) < 0.5) return active.value
  const element = (event.target as HTMLElement).closest('.tape')
  return element ? [...shelf.value!.querySelectorAll('.tape')].indexOf(element) : -1
}

const router = useRouter()
onMounted(() => {
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
  // Coming from another page of the site, run along the shelf to the newest role. On a first visit
  // the shelf is already on the screen, and a jump back would look like a mistake.
  if (router.options.history.state.back && !reducedMotion()) {
    position.value = newest - 8
    start()
  }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(settle)
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
})
</script>

<template>
  <div class="stage relative">
    <div aria-hidden="true" class="years pointer-events-none absolute inset-x-0 select-none">
      <span class="left-0">20<br />06</span>
      <span class="right-0 text-right" data-allow-mismatch="children"
        >{{ thisYear.slice(0, 2) }}<br />{{ thisYear.slice(2) }}</span
      >
    </div>

    <!-- The buttons and the slider below do the same without a mouse. -->
    <div
      ref="shelf"
      aria-hidden="true"
      class="shelf relative touch-pan-y select-none"
      :class="dragging ? 'cursor-grabbing' : 'cursor-grab'"
      @pointerdown="onPointerDown"
      @pointermove="onHover"
      @pointerleave="onLeave"
      @wheel="onWheel"
      @click="onClick"
      @dragstart.prevent
    >
      <div class="floor" />
      <div v-for="(item, index) in tapes" :key="item.title" class="tape" :style="placed[index]">
        <div class="face front worn" :style="item.look">
          <TapeArt :art="item.role?.art ?? 'next'" class="picture" />
          <span class="title" :style="{ '--fit': Math.min(0.074, 1.02 / item.name.length) }">{{
            item.name
          }}</span>
          <span class="year">{{ item.years.match(/\d{4}/)?.[0] ?? '?' }}</span>
        </div>
        <div class="face side right"><TapeCover :tape="item" /></div>
        <div class="face side left worn" :style="item.look" />
      </div>
    </div>

    <div class="relative mx-auto grid max-w-3xl grid-cols-[3rem_1fr_3rem] items-center gap-3 px-4">
      <button type="button" aria-label="Previous tape" class="arrow" @click="move(-1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M10 6l-6 6 6 6" /></svg>
      </button>
      <div class="grid overflow-hidden text-center" aria-live="polite">
        <Transition :name="forward ? 'next' : 'previous'">
          <div :key="active" class="caption">
            <h2
              class="leading-[1.05] font-medium tracking-[-0.03em] text-balance"
              :class="tape.title.length > 24 ? 'text-2xl md:text-4xl' : 'text-3xl md:text-5xl'"
            >
              {{ tape.title }}
            </h2>
            <p class="mt-2 leading-snug text-balance text-accent md:text-lg">
              <span class="inline-block">{{ tape.subtitle }}</span>{{ ' '
              }}<span v-if="tape.years" class="inline-block"
                ><span class="max-md:hidden">· </span>{{ tape.years }}</span
              >
            </p>
          </div>
        </Transition>
      </div>
      <button type="button" aria-label="Next tape" class="arrow" @click="move(1)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
      </button>
    </div>

    <p class="mt-3 text-center">
      <button
        type="button"
        class="inline-flex cursor-pointer items-center gap-3 rounded-full bg-accent py-2 pr-6 pl-2 font-medium text-white transition-colors hover:bg-ink"
        aria-haspopup="dialog"
        @click="opened = true"
      >
        <span class="grid size-9 place-items-center rounded-full bg-highlight text-ink">
          <svg viewBox="0 0 12 12" class="ml-0.5 w-3" fill="currentColor" aria-hidden="true">
            <path d="M2 1l9 5-9 5z" />
          </svg>
        </span>
        Play this tape
      </button>
    </p>

    <div class="mx-auto mt-4 flex max-w-page items-center gap-4 px-6 text-sm text-muted md:px-10">
      <span aria-hidden="true">2006</span>
      <input
        type="range"
        min="0"
        :max="count - 1"
        :value="active"
        aria-label="Move through the years"
        :aria-valuetext="`${tape.title}${tape.years ? `, ${tape.years}` : ''}`"
        class="timeline grow"
        :style="{ '--ticks': count - 1 }"
        @input="goTo(Number(($event.target as HTMLInputElement).value))"
      />
      <span aria-hidden="true">Next</span>
    </div>

    <RoleStory v-if="opened" :tape="tape" @close="opened = false" @move="move" />
  </div>
</template>

<style scoped>
.stage {
  /* What the title, the caption and the buttons leave of the screen. */
  --tape: clamp(15rem, 100svh - 29rem, 36rem);
}

.shelf {
  height: calc(var(--tape) * 1.2);
  perspective: calc(var(--tape) * 3);
}

.floor {
  position: absolute;
  top: 88%;
  left: 50%;
  width: calc(var(--tape) * 2.7);
  max-width: 96%;
  height: calc(var(--tape) * 0.13);
  translate: -50% -50%;
  background: radial-gradient(closest-side, rgb(8 38 44 / 0.34), transparent);
}

.tape {
  position: absolute;
  top: 50%;
  left: 50%;
  width: calc(var(--tape) * 0.17);
  height: var(--tape);
  margin: calc(var(--tape) * -0.5) 0 0 calc(var(--tape) * -0.085);
  transform-style: preserve-3d;
}

.face {
  position: absolute;
  top: 0;
  left: 50%;
  height: 100%;
  overflow: hidden;
  backface-visibility: hidden;
  border-radius: calc(var(--tape) * 0.012);
  background: var(--tape-bg);
  color: var(--tape-text);
}

.front {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: calc(var(--tape) * 0.022);
  transform: translateX(-50%) translateZ(calc(var(--tape) * 0.28));
}

.side {
  width: calc(var(--tape) * 0.56);
}

.right {
  transform: translateX(-50%) translateX(calc(var(--tape) * 0.085)) rotateY(90deg);
}

.left {
  transform: translateX(-50%) translateX(calc(var(--tape) * -0.085)) rotateY(-90deg);
}

/* The light falls on the middle of the shelf. */
.front::before,
.side::before {
  content: '';
  position: absolute;
  z-index: 1;
  inset: 0;
  background: #04181c;
  opacity: var(--shade);
}

.side::before {
  opacity: var(--cover-shade);
}

.picture {
  flex: none;
  width: 100%;
  height: calc(var(--tape) * 0.13);
}

.title {
  flex: 1;
  margin-top: calc(var(--tape) * 0.03);
  writing-mode: vertical-rl;
  font-size: calc(var(--tape) * var(--fit));
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.year {
  font-size: calc(var(--tape) * 0.036);
  font-weight: 600;
}

.years {
  /* Below the introduction, which stands beside the shelf. */
  top: calc(var(--tape) * 0.36);
  font-size: calc(var(--tape) * 0.42);
  font-weight: 700;
  line-height: 0.84;
  letter-spacing: -0.05em;
  color: color-mix(in srgb, var(--color-accent) 26%, var(--color-paper));
  /* Printed in dots, like an old film poster. */
  mask: radial-gradient(circle, black 1.5px, transparent 2px) 0 0 / 5px 5px;
  height: calc(var(--tape) * 0.8);
}

.years span {
  position: absolute;
  padding: 0 2.5rem;
}

@media (max-width: 48rem) {
  .stage {
    --tape: clamp(13rem, 100svh - 32rem, 21rem);
  }

  .years span {
    padding: 0 0.75rem;
  }
}

.arrow {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  cursor: pointer;
  border-radius: 100%;
  transition: background-color 0.2s;
}

.arrow:hover {
  background: white;
}

.arrow svg {
  width: 1.6rem;
  fill: none;
  stroke: var(--color-accent);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Both captions share one place while they change. */
.caption {
  grid-area: 1 / 1;
  display: flex;
  height: 7rem;
  flex-direction: column;
  justify-content: center;
}

.timeline {
  height: 2.75rem;
  min-width: 0;
  cursor: pointer;
  appearance: none;
  /* A line with a mark for each tape. The thumb is 1.25rem wide, so the marks start at its middle. */
  background:
    linear-gradient(var(--color-accent), var(--color-accent)) center / calc(100% - 1.25rem) 1px
      no-repeat,
    repeating-linear-gradient(
        90deg,
        var(--color-accent) 0 1px,
        transparent 1px calc((100% - 1px) / var(--ticks))
      )
      center / calc(100% - 1.25rem) 0.6rem no-repeat;
}

.timeline::-webkit-slider-thumb {
  width: 1.25rem;
  height: 1.25rem;
  appearance: none;
  border: 4px solid var(--color-accent);
  border-radius: 100%;
  background: var(--color-highlight);
}

.timeline::-moz-range-thumb {
  box-sizing: border-box;
  width: 1.25rem;
  height: 1.25rem;
  border: 4px solid var(--color-accent);
  border-radius: 100%;
  background: var(--color-highlight);
}

.next-leave-active,
.previous-leave-active,
.next-enter-active,
.previous-enter-active {
  transition:
    transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1),
    opacity 0.3s;
}

.next-enter-from,
.previous-leave-to {
  opacity: 0;
  transform: translateY(100%);
}

.next-leave-to,
.previous-enter-from {
  opacity: 0;
  transform: translateY(-100%);
}

@media (prefers-reduced-motion: reduce) {
  .next-leave-active,
  .previous-leave-active,
  .next-enter-active,
  .previous-enter-active {
    transition: none;
  }
}
</style>
