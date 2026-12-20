// Runs one story. Its drawing has a single moment, t: 0 is an idea, 1 is running.
// The server draws every story at 1. Here it goes back to 0, plays once when it comes into view, and can then be
// dragged, stepped with the arrow keys, moved by pressing a caption, or played again (replay.ts). With reduced motion it
// stays finished.

import { HALF, clamp, mix } from './geometry'
import { REPLAY } from './replay'

export interface Scene {
  /** How long it takes to play, in milliseconds. */
  ms: number
  /** A pause before it plays, so drawings that sit side by side take turns. Alone, it's half a second at most. */
  wait?: number
  /** Where a narrow screen settles after playing, so that the result is what stays in view. */
  rest?: number
  /** What the handle says. */
  grip: (t: number) => string
  /** Anything that moves, rather than switching on as the line reaches it. x is the handle's place in the drawing. */
  draw?: (t: number, x: number) => void
}

export type SceneBuilder = (svg: SVGSVGElement) => Scene

const SEEN = 0.65 // how much of a drawing must be in view before it plays
const PRESS_MS = 900
const SETTLE_MS = 1400
const KEYS: Record<string, number> = { ArrowRight: 0.02, ArrowUp: 0.02, ArrowLeft: -0.02, ArrowDown: -0.02 }

export function run(root: HTMLElement, build: SceneBuilder): () => void {
  const stage = root.querySelector<HTMLElement>('.stage')
  const svg = stage?.querySelector<SVGSVGElement>('.view > svg')
  const line = stage?.querySelector<HTMLElement>('.line')
  const input = stage?.querySelector('input')
  const handle = stage?.querySelector<HTMLElement>('.handle')
  if (!stage || !svg || !line || !input || !handle) return () => {}

  const scene = build(svg)
  const width = svg.viewBox.baseVal.width
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let takesTurns = root.closest('.trio') && matchMedia('(min-width: 861px)').matches

  const marks = Array.from(svg.querySelectorAll<SVGElement>('[data-on]'), (el) => ({
    el,
    on: Number(el.dataset.on),
    off: Number(el.dataset.off ?? Infinity),
  }))
  // Labels that slide along with the visible part of a wide drawing, between their own place and `to`.
  const labels = Array.from(svg.querySelectorAll<SVGElement>('[data-stick]'), (el) => ({
    el,
    from: Number(el.getAttribute('x')),
    to: Number(el.dataset.stick),
  }))
  const beats = Array.from(root.querySelectorAll<HTMLElement>('.beats > li'), (el) => ({
    el,
    at: Number(el.dataset.at),
    until: Number(el.dataset.until ?? NaN),
    text: (el.querySelector('[data-text]') ?? el).textContent ?? '',
  }))

  let t = 1
  let frameWidth = 0
  let drawnWidth = 0
  let edge = 0 // how far from the sides of the frame the handle starts and ends
  let travel = 1 // and how far it goes in between
  let frame = 0
  let timer = 0
  let inView = false
  let state: 'waiting' | 'playing' | 'done' = still ? 'done' : 'waiting'

  const set = (value: number) => {
    t = clamp(value)
    const x = mix(HALF, width - HALF, t)
    const scale = drawnWidth / width
    const hidden = Math.max(0, drawnWidth - frameWidth)
    // On a narrow screen the drawing is wider than its frame, and slides to keep the handle in view.
    const pan = hidden > 1 ? clamp(x * scale - mix(HALF, frameWidth - HALF, t), 0, hidden) : 0
    stage.style.setProperty('--x', `${clamp(x * scale - pan, HALF, frameWidth - HALF)}px`)
    svg.style.setProperty('--pan', String(pan))

    for (const { el, from, to } of labels) el.setAttribute('x', String(clamp(pan / scale + 20, from, to)))
    for (const { el, on, off } of marks) el.classList.toggle('on', t >= on && t < off)
    const beat = beats.filter(({ at }) => t >= at - 0.001).pop()
    for (const { el } of beats) el.classList.toggle('now', el === beat?.el)
    scene.draw?.(t, x)

    const grip = scene.grip(t)
    const spoken = beat ? `${grip}. ${beat.text}` : grip
    input.value = String(t * 1000)
    if (handle.textContent !== grip) handle.textContent = grip
    if (input.getAttribute('aria-valuetext') !== spoken) input.setAttribute('aria-valuetext', spoken)
  }

  const measure = () => {
    frameWidth = stage.clientWidth
    drawnWidth = svg.getBoundingClientRect().width
    edge = HALF * (drawnWidth - frameWidth > 1 ? 1 : drawnWidth / width)
    travel = frameWidth - 2 * edge
  }
  const isNarrow = () => drawnWidth - frameWidth > 60

  const stop = () => {
    clearTimeout(timer)
    cancelAnimationFrame(frame)
  }
  const go = (to: number, ms: number, then?: () => void) => {
    stop()
    if (still) return set(to)
    const from = t
    let last = performance.now()
    let played = 0
    const step = (now: number) => {
      // Out of view it waits, so that nobody misses it and a quick scroll doesn't run them all at once.
      if (inView) {
        played += now - last
        set(mix(from, to, clamp(played / ms)))
      }
      last = now
      if (played < ms) frame = requestAnimationFrame(step)
      else then?.()
    }
    frame = requestAnimationFrame(step)
  }
  const play = () =>
    go(1, scene.ms, () => {
      state = 'done'
      const { rest } = scene
      if (rest !== undefined && isNarrow()) timer = window.setTimeout(() => go(rest, SETTLE_MS), 1300)
    })
  // Once a visitor touches a story, it stops playing by itself.
  const takeOver = () => {
    stop()
    state = 'done'
  }

  const listeners = new AbortController()
  const { signal } = listeners

  // With a pointer. The browser's own slider would jump to a finger the moment it lands, even when that is only the
  // start of a scroll, so the handle is dragged here and the slider is left to the keyboard and screen readers.
  let landed: PointerEvent | undefined // a finger on the handle that hasn't moved it yet
  let grip: { x: number; t: number } | undefined // where a drag began
  const grab = (x: number) => {
    takeOver()
    landed = undefined
    grip = { x, t }
  }
  handle.addEventListener(
    'pointerdown',
    (event) => {
      if (event.button) return
      handle.setPointerCapture(event.pointerId)
      if (event.pointerType === 'touch') landed = event
      else grab(event.clientX)
    },
    { signal },
  )
  handle.addEventListener(
    'pointermove',
    ({ clientX: x, clientY: y }) => {
      if (landed && Math.abs(x - landed.clientX) > Math.abs(y - landed.clientY)) grab(x)
      if (grip) set(grip.t + (x - grip.x) / travel)
    },
    { signal },
  )
  handle.addEventListener('lostpointercapture', () => (landed = grip = undefined), { signal })
  // Pressing the line moves the handle there. Pressing the handle stops the story.
  line.addEventListener(
    'click',
    ({ target, clientX }) => {
      takeOver()
      if (target === line) go(clamp((clientX - stage.getBoundingClientRect().left - edge) / travel), PRESS_MS)
    },
    { signal },
  )

  // With the keyboard or a screen reader
  input.addEventListener('input', () => (takeOver(), set(Number(input.value) / 1000)), { signal })
  // Browsers disagree on how far an arrow key moves a slider with no steps, so say it here.
  input.addEventListener(
    'keydown',
    (event) => {
      const by = KEYS[event.key]
      if (!by) return
      event.preventDefault()
      takeOver()
      set(t + by)
    },
    { signal },
  )
  // Reached with the keyboard, it finishes at once, so that a screen reader isn't read every moment on the way.
  input.addEventListener('focus', () => state !== 'done' && input.matches(':focus-visible') && (takeOver(), set(1)), { signal })
  beats.forEach(({ el, until }, i) => {
    const next = beats[i + 1]
    const to = Number.isNaN(until) ? (next ? next.at - 0.005 : 1) : until
    el.querySelector('button')?.addEventListener('click', () => (takeOver(), go(to, PRESS_MS)), { signal })
  })

  window.addEventListener('beforeprint', () => (takeOver(), set(1)), { signal })

  const start = () => set(still ? (isNarrow() ? scene.rest ?? 1 : 1) : 0)
  measure()
  start()
  stage.classList.add('live')

  const resized = new ResizeObserver(() => (measure(), set(t)))
  resized.observe(stage)

  // A drawing taller than the window can never be 65% in view, so ask for 65% of what can be.
  const enough = SEEN * Math.min(1, window.innerHeight / stage.offsetHeight)
  const watched = new IntersectionObserver(
    (entries) => {
      const { isIntersecting, intersectionRatio } = entries[entries.length - 1]
      inView = isIntersecting
      if (state !== 'waiting' || intersectionRatio < enough - 0.01) return
      state = 'playing'
      timer = window.setTimeout(play, takesTurns ? scene.wait : Math.min(scene.wait ?? 0, 500))
    },
    { threshold: [0, enough] },
  )
  watched.observe(stage)

  const again = () => {
    stop()
    start()
    if (still) return
    state = 'waiting'
    takesTurns = false
    // Looks afresh, so that it also plays when it is in view already.
    watched.unobserve(stage)
    watched.observe(stage)
  }
  root.addEventListener(REPLAY, again, { signal })

  return () => {
    stop()
    listeners.abort()
    resized.disconnect()
    watched.disconnect()
  }
}
