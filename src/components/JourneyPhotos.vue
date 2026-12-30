<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue'
import JourneyClip, { clipFade } from '@/components/JourneyClip.vue'

const { time, drift } = defineProps<{
  /** Position in the journey, holding still on each scene. */
  time: number
  /** The same position without the holds, so a scene never stops moving completely. */
  drift: number
}>()

// Addresses only: nothing downloads until it is used.
const files = import.meta.glob<string>('@/assets/journey/*', {
  eager: true,
  query: '?url',
  import: 'default',
})
const file = (name: string) => files[`/src/assets/journey/${name}`]!

// Phones, tablets and visitors who save data or prefer less motion keep the circle transition,
// and never download the clips.
// Off in the built page, because only the browser knows.
const film = ref(false)

function canPlayFilm() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } }
  return (
    !connection?.saveData &&
    window.matchMedia?.(
      '(min-width: 64rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    ).matches
  )
}

// Clip 1 joins the first two photos, clip 2 the next two, and so on, with no gaps. Each rushes into
// the yellow circle and barely moves in its last second, so the timing evens out the speed.
const clips = [
  {
    name: 'teaching-building',
    timing: [
      [0, 0],
      [0.2, 0.5],
      [0.55, 1.3],
      [0.8, 2.3],
      [1, 4],
    ] as const,
  },
  {
    name: 'building-deciding',
    timing: [
      [0, 0],
      [0.2, 0.6],
      [0.42, 1.4],
      [0.62, 2.4],
      [1, 4],
    ] as const,
  },
  {
    name: 'deciding-music',
    timing: [
      [0, 0],
      [0.2, 0.6],
      [0.5, 1.45],
      [0.8, 2.4],
      [1, 4],
    ] as const,
  },
  {
    name: 'music-sunrise',
    timing: [
      [0, 0],
      [0.2, 0.9],
      [0.5, 1.88],
      [0.8, 2.75],
      [1, 4],
    ] as const,
  },
].map((clip) => ({ ...clip, src: file(`${clip.name}.mp4`) }))

// `x`, `y` and `r` place the yellow circle, as fractions of the photo (`r` of its width).
// `crop` is the part of the photo kept on narrow screens.
const photos = [
  { name: 'teaching', x: 0.6, y: 0.354, r: 0.017, crop: 0.78 },
  { name: 'building', x: 0.555, y: 0.479, r: 0.018, crop: 0.88 },
  { name: 'deciding', x: 0.411, y: 0.673, r: 0.014, crop: 0.58 },
  { name: 'music', x: 0.469, y: 0.923, r: 0.021, crop: 0.77 },
  { name: 'sunrise', x: 0.582, y: 0.408, r: 0.035, crop: 0.87 },
].map((photo) => ({ ...photo, avif: file(`${photo.name}.avif`), jpg: file(`${photo.name}.jpg`) }))
const photoRatio = 2720 / 1530

const root = useTemplateRef<HTMLElement>('root')
const size = ref({ width: 1, height: 1, photoHeight: 1 })
const sun = ref({ x: 0, y: 0, r: 1 })

function measure() {
  const box = root.value!.getBoundingClientRect()
  const frame = root.value!.querySelector('[data-frame]')!
  size.value = { width: box.width, height: box.height, photoHeight: frame.clientHeight }
  // The visible part of the sun behind the portrait, in the 600 x 600 drawing.
  const art = root.value!.parentElement!.querySelector('[data-art]')!.getBoundingClientRect()
  sun.value = {
    x: art.left - box.left + (art.width * 505) / 600,
    y: art.top - box.top + (art.height * 95) / 600,
    r: (art.width * 30) / 600,
  }
}

onMounted(() => {
  measure()
  window.addEventListener('resize', measure)
})
onBeforeUnmount(() => window.removeEventListener('resize', measure))

const clamp = (value: number) => Math.min(1, Math.max(0, value))

const clipProgress = (index: number) => clamp(time - (index + 1))

// A change of scene uses its clip once that has loaded, and the circle transition until then.
// It never switches halfway through, unless the clip breaks.
const loaded = ref(clips.map(() => false))
const playable = ref(clips.map(() => false))
watch(
  [loaded, () => time],
  () => {
    clips.forEach((_, index) => {
      const progress = clipProgress(index)
      if (!loaded.value[index]) playable.value[index] = false
      else if (progress === 0 || progress === 1) playable.value[index] = true
    })
  },
  { deep: true },
)

// Download whole clips, so scrolling never waits for the network. One at a time, nearest first.
const sources = ref<(string | undefined)[]>(clips.map(() => undefined))
const downloads = new AbortController()

async function loadClips() {
  const waiting = clips.map((_, index) => index)
  const distance = (index: number) => Math.abs(time - (index + 1.5))
  while (waiting.length && !downloads.signal.aborted) {
    waiting.sort((a, b) => distance(a) - distance(b))
    const index = waiting.shift()!
    try {
      const response = await fetch(clips[index]!.src, { signal: downloads.signal })
      if (response.ok) sources.value[index] = URL.createObjectURL(await response.blob())
    } catch {
      // This change of scene keeps the circle transition.
    }
  }
}

// Let the page and its photos load first.
onMounted(() => {
  film.value = canPlayFilm() ?? false
  if (!film.value) return
  if (document.readyState === 'complete') loadClips()
  else window.addEventListener('load', loadClips, { once: true, signal: downloads.signal })
})
onBeforeUnmount(() => {
  downloads.abort()
  for (const source of sources.value) if (source) URL.revokeObjectURL(source)
})

/** Follow the crop of the photo at each end of the clip. */
function clipCrop(index: number) {
  const from = photos[index]!.crop
  return from + (photos[index + 1]!.crop - from) * clipProgress(index)
}

/** Where a photo's yellow circle is on screen, in pixels. */
function circle(index: number) {
  const photo = photos[index]
  if (!photo) return sun.value
  const { width, photoHeight } = size.value
  const shownWidth = Math.max(width, photoHeight * photoRatio)
  const shownHeight = shownWidth / photoRatio
  return {
    x: (width - shownWidth) * photo.crop + photo.x * shownWidth,
    y: (photoHeight - shownHeight) / 2 + photo.y * shownHeight,
    r: photo.r * shownWidth,
  }
}

// The next scene opens inside the circle of the one before it, until it fills the screen.
function layerStyle(index: number) {
  const progress = time - index
  // A clip covers this change of scene, then fades out over the photo.
  if (playable.value[index - 1] && progress < 2) {
    return progress < clipFade.end ? { visibility: 'hidden' as const } : {}
  }
  if (progress <= 0 || progress >= 2) return { visibility: 'hidden' as const }
  if (progress >= 0.9) return {}
  const { x, y, r } = circle(index - 1)
  const { width, height } = size.value
  const full = Math.hypot(Math.max(x, width - x), Math.max(y, height - y))
  const radius = r * (full / r) ** (progress / 0.9)
  return { clipPath: `circle(${radius}px at ${x}px ${y}px)` }
}

function imageStyle(index: number) {
  const { x, y } = circle(index)
  const distance = time - (index + 1)
  // Both photos also hold still under a clip while it fades in and out.
  const playing = Math.floor(time) - 1
  const underClip = playable.value[playing] && (index === playing || index === playing + 1)
  const camera = underClip ? 1 : distance > 0 ? 6 ** distance : 1 - distance * 0.35
  // The clips start and end on the exact photos, so those cannot drift.
  const slowPush = film.value ? 1 : 1.05 + (drift - (index + 1)) * 0.05
  return {
    objectPosition: `${photos[index]!.crop * 100}% 50%`,
    transformOrigin: `${x}px ${y}px`,
    transform: `scale(${camera * slowPush})`,
  }
}
</script>

<template>
  <div ref="root" aria-hidden="true">
    <div
      v-for="(photo, index) in photos"
      :key="photo.name"
      class="absolute inset-0 overflow-hidden bg-ink"
      :style="layerStyle(index)"
    >
      <div data-frame class="absolute inset-x-0 top-0 h-[68%] overflow-hidden wide:h-full">
        <picture class="contents">
          <source :srcset="photo.avif" type="image/avif" />
          <img
            :src="photo.jpg"
            alt=""
            fetchpriority="low"
            decoding="async"
            class="size-full object-cover"
            :style="imageStyle(index)"
          />
        </picture>
        <div
          class="absolute inset-0 bg-linear-to-t from-ink to-transparent to-45% zoomed:bg-ink/70 wide:bg-linear-to-r wide:from-ink/90 wide:via-ink/65 wide:via-35% wide:to-60%"
        />
      </div>
      <div
        class="absolute inset-0 bg-highlight"
        :style="{ opacity: clamp(1 - (time - index - 0.2) / 0.4) }"
      />
    </div>
    <JourneyClip
      v-for="(clip, index) in film ? clips : []"
      :key="clip.name"
      :src="sources[index]"
      :timing="clip.timing"
      :progress="clipProgress(index)"
      :crop="clipCrop(index)"
      :class="{ hidden: !playable[index] }"
      @ready="loaded[index] = true"
      @failed="loaded[index] = false"
    />
  </div>
</template>
