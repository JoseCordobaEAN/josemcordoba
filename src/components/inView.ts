import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/**
 * Whether an element has come well into view, to start an animation. It turns off again only once
 * the element is completely out of sight, so the animation can play on each visit. `margin` is the
 * part at the bottom of the screen that does not count yet. `keep` leaves it on once the visitor has
 * scrolled past, for text that would otherwise be missing on the way back up.
 */
export function useInView(
  root: Readonly<Ref<HTMLElement | null>>,
  threshold: number,
  margin = '15%',
  keep = false,
) {
  const inView = ref(false)
  const observers: IntersectionObserver[] = []
  const isIn = (entries: IntersectionObserverEntry[]) => entries[entries.length - 1]!.isIntersecting

  onMounted(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (still || !('IntersectionObserver' in window)) {
      inView.value = true
      return
    }
    observers.push(
      new IntersectionObserver(
        (entries) => {
          if (isIn(entries)) inView.value = true
        },
        { threshold, rootMargin: `0px 0px -${margin} 0px` },
      ),
      new IntersectionObserver((entries) => {
        const past = entries[entries.length - 1]!.boundingClientRect.top < 0
        if (!isIn(entries) && !(keep && past)) inView.value = false
      }),
    )
    for (const observer of observers) observer.observe(root.value!)
  })
  onBeforeUnmount(() => observers.forEach((observer) => observer.disconnect()))

  return inView
}
