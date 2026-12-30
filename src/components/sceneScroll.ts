import { onBeforeUnmount, onMounted, type Ref } from 'vue'

// Around each scene the picture holds still for this part of the scroll. See JourneySection.
export const hold = 0.15
// Scroll speed in scenes per second: slow while the picture changes, fast through the holds.
const changeSpeed = 0.5
const holdSpeed = 1.6
// How long the wheel must rest before the page moves on to a scene.
const restMs = 120
// Smaller steps, in pixels, are the last of a trackpad's momentum, not a new push.
const smallStep = 4

/** The scene to stop at next, treating the hold around a scene as that scene. */
export function nextScene(position: number, direction: 1 | -1) {
  return direction > 0 ? Math.floor(position + hold) + 1 : Math.ceil(position - hold) - 1
}

/**
 * Where to rest when scrolling stops. A small push is enough to leave the scene it `start`ed on.
 * A longer scroll that ends just past another scene rests there instead.
 */
export function settleScene(position: number, direction: 1 | -1, start: number) {
  const scene = direction > 0 ? Math.floor(position) : Math.ceil(position)
  const push = Math.abs(start - scene) < hold ? 0.08 : 0.3
  return Math.abs(position - scene) > push ? scene + direction : scene
}

/**
 * Where a page key should scroll to below the journey. It stops at the start of each section in
 * `starts` if that is within `reach`. Inside a section taller than that, it moves by `page`.
 */
export function nextStop(
  from: number,
  direction: 1 | -1,
  starts: number[],
  page: number,
  reach: number,
) {
  const ahead = starts.filter((start) => (start - from) * direction > 8)
  if (!ahead.length) return
  const nearest = direction > 0 ? Math.min(...ahead) : Math.max(...ahead)
  return Math.abs(nearest - from) <= reach ? nearest : from + direction * page
}

function pageDirection(event: KeyboardEvent) {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === ' ') {
    const target = event.target as Element
    if (target.closest?.('button, input, select, textarea, summary, [contenteditable]')) return
    return event.shiftKey ? -1 : 1
  }
  if (event.key === 'PageDown') return 1
  if (event.key === 'PageUp') return -1
}

/**
 * Makes scrolling rest on whole scenes.
 *
 * Space, Page Up and Page Down move one scene, and one section below the journey. The browser moves by a bit less than a screen, which
 * is not the length of a scene, so it would stop partway through a change. `onKeyMove` runs after
 * each scroll step made for a key.
 *
 * With a wheel or trackpad, a scroll that stops between scenes finishes by itself. A new push always
 * wins.
 */
export function useSceneScroll(
  section: Readonly<Ref<HTMLElement | null>>,
  lastScene: number,
  onKeyMove: () => void,
) {
  let frame = 0
  let goal = 0
  let rest = 0
  let wheeled = false
  let lastScroll = 0
  let start = 0
  let direction: 1 | -1 = 1
  // Where the last page key below the journey is still scrolling to.
  let stopping = { at: 0, until: 0 }

  function measure(scroll = window.scrollY) {
    const rect = section.value!.getBoundingClientRect()
    const top = window.scrollY + rect.top
    const screen = window.innerHeight
    const scene = (rect.height - screen) / lastScene
    const past = (scroll - top) / scene - lastScene
    return {
      // One more than the last scene is the end of the section, a screen further down.
      position: past > 0 ? lastScene + (past * scene) / screen : lastScene + past,
      toScroll: (position: number) =>
        top + Math.min(position, lastScene) * scene + Math.max(0, position - lastScene) * screen,
    }
  }

  function scrollTo(position: number) {
    window.scrollTo({ top: measure().toScroll(position), behavior: 'instant' })
  }

  function moveTo(position: number) {
    scrollTo(position)
    onKeyMove()
  }

  function stop() {
    clearTimeout(rest)
    cancelAnimationFrame(frame)
    frame = 0
  }

  function glide(from: number, move: (position: number) => void) {
    let position = from
    let scrolled = window.scrollY
    let last = performance.now()
    const way = Math.sign(goal - from)

    function step(now: number) {
      // The visitor scrolled or followed a link: leave the page to them.
      if (Math.abs(window.scrollY - scrolled) > smallStep * 2) return stop()
      const elapsed = Math.min(Math.max(0, now - last), 50) / 1000
      last = now
      const holding = Math.abs(position - Math.round(position)) < hold
      position += way * elapsed * (holding ? holdSpeed : changeSpeed)
      const done = (goal - position) * way <= 0
      move(done ? goal : position)
      scrolled = window.scrollY
      frame = done ? 0 : requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)
  }

  function settle() {
    const { position } = measure()
    if (!wheeled || position < 0 || position > lastScene) return
    wheeled = false
    goal = settleScene(position, direction, start)
    if (goal === position) return
    // Without `onKeyMove`, so the picture eases into this movement from the last one.
    glide(position, scrollTo)
  }

  function waitForRest() {
    clearTimeout(rest)
    rest = window.setTimeout(settle, restMs)
  }

  function onWheel(event: WheelEvent) {
    if (event.ctrlKey || (event.deltaMode === 0 && Math.abs(event.deltaY) < smallStep)) return
    // The page may have moved already, so take the start from the last scroll before this one.
    if (!wheeled && !frame) start = measure(lastScroll).position
    stop()
    wheeled = canSettle
    waitForRest()
  }

  function onScroll() {
    const moved = window.scrollY - lastScroll
    lastScroll = window.scrollY
    if (frame || !wheeled || !moved) return
    direction = moved > 0 ? 1 : -1
    if (Math.abs(moved) >= smallStep) waitForRest()
  }

  function moveToSection(event: KeyboardEvent, direction: 1 | -1, end: number) {
    const now = performance.now()
    const from = now < stopping.until ? stopping.at : window.scrollY
    const starts = [...section.value!.parentElement!.querySelectorAll(':scope > section')]
      .map((element) => Math.round(window.scrollY + element.getBoundingClientRect().top))
      .filter((start) => start >= Math.round(end))
    const screen = window.innerHeight
    // Slightly more than a screen, because sections end in empty space.
    const stop = nextStop(from, direction, starts, screen * 0.9, screen + 100)
    // After the last section, the browser scrolls as usual.
    if (stop === undefined) return
    event.preventDefault()
    if (event.repeat && now < stopping.until) return
    stopping = { at: stop, until: now + 600 }
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: stop, behavior: still ? 'instant' : 'smooth' })
  }

  function onKeydown(event: KeyboardEvent) {
    const direction = pageDirection(event)
    if (!direction) return
    wheeled = false
    if (frame) {
      // A second press skips to the end of this change. Holding the key down does not.
      event.preventDefault()
      if (event.repeat) return
      stop()
      return moveTo(goal)
    }
    const { position, toScroll } = measure()
    const next = nextScene(position, direction)
    if (next < 0) return
    const end = toScroll(lastScene + 1)
    if (next > lastScene + 1 || window.scrollY > end + 8)
      return moveToSection(event, direction, end)
    event.preventDefault()
    goal = next
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) moveTo(goal)
    // Nothing changes scene below the last one, so a normal scroll is enough.
    else if (Math.max(position, goal) > lastScene)
      window.scrollTo({ top: toScroll(goal), behavior: 'smooth' })
    else glide(position, moveTo)
  }

  let canSettle = false

  onMounted(() => {
    canSettle =
      window.matchMedia?.('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches ??
      false
    lastScroll = window.scrollY
    window.addEventListener('keydown', onKeydown)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
  })
  onBeforeUnmount(() => {
    stop()
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('wheel', onWheel)
    window.removeEventListener('scroll', onScroll)
  })
}
