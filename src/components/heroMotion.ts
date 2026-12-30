import { onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'

export interface HeroMotion {
  /** Angle of the first disc on the orbit, in radians. */
  angle: Ref<number>
  /** How far the orbit has opened, from 0 to 1. */
  open: Ref<number>
}

const secondsPerTurn = 48
const openingSeconds = 2.4

/**
 * Moves the orbit around the portrait, and follows the pointer through the CSS variables `--px` and
 * `--py` (from -1 to 1) on the root element. Both stop while the first scene is out of view.
 */
export function useHeroMotion(
  root: Readonly<Ref<SVGElement | null>>,
  isActive: () => boolean,
): HeroMotion {
  const angle = ref(0.6)
  // Closed in the built page, so it does not show open for a moment before it sweeps into place.
  const open = ref(0)
  let frame = 0
  let last = 0
  let elapsed = 0
  const goal = { x: 0, y: 0 }
  const pointer = { x: 0, y: 0 }
  let enabled = false

  function tick(now: number) {
    const seconds = Math.min(now - last, 50) / 1000
    last = now
    elapsed += seconds
    // The discs sweep into place, then settle into a slow turn.
    open.value = 1 - (1 - Math.min(1, elapsed / openingSeconds)) ** 4
    angle.value = 0.6 + (elapsed / secondsPerTurn) * 2 * Math.PI - (1 - open.value) * 2.2

    const follow = 1 - Math.exp(-seconds * 4)
    pointer.x += (goal.x - pointer.x) * follow
    pointer.y += (goal.y - pointer.y) * follow
    root.value?.style.setProperty('--px', pointer.x.toFixed(4))
    root.value?.style.setProperty('--py', pointer.y.toFixed(4))
    frame = requestAnimationFrame(tick)
  }

  function update() {
    cancelAnimationFrame(frame)
    if (!enabled || !isActive()) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return
    goal.x = (event.clientX / window.innerWidth) * 2 - 1
    goal.y = (event.clientY / window.innerHeight) * 2 - 1
  }

  onMounted(() => {
    enabled = window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches ?? false
    if (!enabled) {
      open.value = 1
      return
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    update()
  })
  watch(isActive, update)
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('pointermove', onPointerMove)
  })

  return { angle, open }
}
