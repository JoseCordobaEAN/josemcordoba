<script lang="ts">
/** When a clip fades in and out over the photos, as parts of its progress. */
export const clipFade = { start: 0.04, end: 0.985 }
</script>

<script setup lang="ts">
import { computed, useTemplateRef, watch } from 'vue'

const { src, progress, timing, crop } = defineProps<{
  /** Empty until the clip has been downloaded. */
  src?: string
  /** Scroll progress through the clip, from 0 to 1. */
  progress: number
  /** Pairs of progress and clip time in seconds, to even out the camera speed. */
  timing: readonly (readonly [number, number])[]
  /** The part of the picture kept on narrow screens, from 0 (left) to 1 (right). */
  crop: number
}>()

const emit = defineEmits<{
  /** The clip has loaded enough to follow the scroll. */
  ready: []
  /** The browser could not load or play the clip. */
  failed: []
}>()

const clamp = (value: number) => Math.min(1, Math.max(0, value))

const video = useTemplateRef<HTMLVideoElement>('video')
const seconds = computed(() => {
  const next = Math.max(
    1,
    timing.findIndex(([at]) => at >= progress),
  )
  const [fromAt, from] = timing[next - 1]!
  const [toAt, to] = timing[next]!
  return from + ((to - from) * (progress - fromAt)) / (toAt - fromAt)
})

// Ask for one frame at a time: a new seek would cancel the one still loading.
function seek() {
  const player = video.value
  if (!player || player.seeking || player.readyState < 1) return
  if (Math.abs(player.currentTime - seconds.value) > 0.01) player.currentTime = seconds.value
}
watch(seconds, seek)

const frameStyle = computed(() => ({
  visibility: progress > 0 && progress < 1 ? ('visible' as const) : ('hidden' as const),
  opacity: Math.min(clamp(progress / clipFade.start), clamp((1 - progress) / (1 - clipFade.end))),
}))
// No shade while yellow fills the screen and no caption is showing.
const shade = computed(() => clamp((Math.abs(progress - 0.5) - 0.1) / 0.15))
</script>

<template>
  <div class="absolute inset-x-0 top-0 h-[68%] overflow-hidden wide:h-full" :style="frameStyle">
    <video
      ref="video"
      :src="src"
      muted
      playsinline
      preload="auto"
      tabindex="-1"
      class="size-full object-cover"
      :style="{ objectPosition: `${crop * 100}% 50%` }"
      @loadeddata="seek"
      @seeked="seek"
      @canplaythrough="emit('ready')"
      @error="emit('failed')"
    />
    <div
      class="absolute inset-0 bg-linear-to-t from-ink to-transparent to-45% wide:bg-linear-to-r wide:from-ink/90 wide:via-ink/65 wide:via-35% wide:to-60%"
      :style="{ opacity: shade }"
    />
  </div>
</template>
