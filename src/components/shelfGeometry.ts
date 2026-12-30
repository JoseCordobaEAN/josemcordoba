/**
 * Where each tape stands on the curved shelf. All sizes are in tape heights, so CSS can scale the
 * shelf with one variable and the page looks right before any script runs.
 */
export const spine = 0.17
export const cover = 0.56
export const perspective = 3
const gap = 0.035
/** The way along the shelf from one tape to the next. */
export const step = spine + gap
/** How fast the tapes get smaller towards the ends. */
const falloff = 1.5

const smooth = (t: number) => t * t * (3 - 2 * t)
const scaleAt = (along: number) => 1 / (1 + Math.abs(along / falloff) ** 1.6)

// Far tapes are smaller, so they also stand closer together: add up the scale along the way.
const slice = 0.01
const across = [0]
for (let i = 1; i <= 400; i++) across.push(across[i - 1]! + slice * scaleAt((i - 0.5) * slice))
const screenX = (along: number) =>
  Math.sign(along) * across[Math.min(400, Math.round(Math.abs(along) / slice))]!

/** The shortest way from one position to another on a shelf that starts again at the end. */
export function shortestWay(from: number, to: number, count: number) {
  const way = (((to - from) % count) + count) % count
  return way >= count / 2 ? way - count : way
}

/** The place of a tape that is `relative` tapes away from the middle. */
export function placeOnShelf(relative: number, tilt = { x: 0, y: 0 }) {
  const away = Math.abs(relative)
  // 0 shows the back of the tape, 1 its cover. The open cover pushes its neighbours aside.
  const open = smooth(Math.max(0, 1 - away))
  const push =
    away < 1 ? (relative + Math.sin(Math.PI * relative) / Math.PI) / 2 : Math.sign(relative) / 2
  const along = relative * step + (cover - spine + 1.4 * gap) * push
  const scale = scaleAt(along)
  const depth = 1 / scale

  const x = screenX(along) * depth
  const y = 0.21 * (1 - scale) * depth
  const z = perspective * (1 - depth) + open * 0.1 - (cover / 2) * (1 - open) - (spine / 2) * open
  const turn = Math.sign(along) * Math.min(1, Math.abs(along) / falloff) * 26 * (1 - open)
  const size = (value: number) => `calc(var(--tape) * ${value.toFixed(4)})`

  return {
    transform: `translate3d(${size(x)}, ${size(y)}, ${size(z)}) rotateX(${(tilt.x * open).toFixed(2)}deg) rotateY(${(turn - 90 * open + tilt.y * open).toFixed(2)}deg)`,
    zIndex: Math.round(1000 - away * 10),
    opacity: Math.min(1, Math.max(0, 9.8 - away)).toFixed(2),
    '--shade': (open * 0.3 + (1 - scale) * 0.4).toFixed(3),
    '--cover-shade': ((1 - open) * 0.7).toFixed(3),
  }
}
