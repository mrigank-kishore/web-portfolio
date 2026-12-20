// The numbers behind the home page's drawings. The server uses them to draw each finished picture into the HTML,
// and the browser uses the same ones to play it, so the two always agree. Keep everything here pure.

import activity from '@/data/activity.json'

/** Half the handle. The line's first and last moments sit this far in from the edges of a drawing. */
export const HALF = 75
export const WIDE = 1440
export const NARROW = 440

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
export const mix = (a: number, b: number, k: number) => a + (b - a) * k
export const ease = (k: number) => k * k * (3 - 2 * k)
/** How far t has come between two moments, from 0 to 1. */
export const span = (t: number, from: number, to: number) => clamp((t - from) / (to - from))
/** The moment the handle reaches x in a wide drawing. */
export const reach = (x: number) => round((x - HALF) / (WIDE - 2 * HALF), 3)
export const round = (v: number, digits = 1) => Number(v.toFixed(digits))

/** Small seeded generator: the same "random" city on every build and in every browser. */
export const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647

/* ---------- The bill: one square per service, and its area is what it costs to run ---------- */

const SERVICES = 506
const IN_DATA_CENTRES = 308
const PITCH = 15.4
const SIDE = 12.4
// Every service ends up in two regions, a tenth of its old area in each. Together that is a fifth: 80% less.
const SHRINK = Math.sqrt(0.1)
const SMALL_SIDE = round(SIDE * SHRINK, 2)

const services = (() => {
  const random = seeded(5)
  return Array.from({ length: SERVICES }, (_, i) => {
    const onPrem = i < IN_DATA_CENTRES
    const column = onPrem ? i % 14 : (i - IN_DATA_CENTRES) % 9
    const row = Math.floor(onPrem ? i / 14 : (i - IN_DATA_CENTRES) / 9)
    return {
      x: (onPrem ? 82.5 : 332.5) + column * PITCH + (random() - 0.5) * 2.6,
      y: 159 + row * PITCH + (random() - 0.5) * 2.6,
      turn: random(),
      lane: random(),
    }
  })
    .sort((a, b) => a.turn - b.turn)
    .map((service, i) => ({
      ...service,
      leaves: 0.12 + (0.52 * i) / SERVICES,
      toX: 991.5 + (i % 22) * PITCH * SHRINK,
      toY: 373.6 + (22 - Math.floor(i / 22)) * PITCH * SHRINK,
    }))
})()

const square = (x: number, y: number, side: number) => `M${round(x)} ${round(y)}h${side}v${side}h-${side}z`

export const regionDown = (t: number) => t > 0.87 && t < 0.96

/** Two paths: the outlines left behind, and the squares that are running. */
export function billPaths(t: number) {
  let ghosts = ''
  let squares = ''
  for (const s of services) {
    const k = span(t, s.leaves, s.leaves + 0.11)
    if (k > 0) ghosts += square(s.x, s.y, SIDE)
    if (k < 0.5) {
      // Into the funnel at the old size.
      const e = ease(k * 2)
      squares += square(mix(s.x, 560, e), mix(s.y, mix(s.y, 321, 0.5), e), SIDE)
    } else {
      // Out of it much smaller, once for each region.
      const e = ease(k * 2 - 1)
      const x = mix(664, s.toX, e)
      const y = 296 + s.lane * 56
      const regionOne = square(x, mix(y, s.toY - 180, e), SMALL_SIDE)
      if (k === 1 && regionDown(t)) ghosts += regionOne
      else squares += regionOne
      squares += square(x, mix(y, s.toY, e), SMALL_SIDE)
    }
  }
  return { ghosts, squares }
}

/* ---------- The data story: one morning, where 290 units are 4 hours, so 5–10 minutes is 6–12 units ---------- */

const FOUR_HOURS = 290
const arrivals = (() => {
  const random = seeded(3)
  return Array.from({ length: 13 }, (_, i) => ({ x: HALF + (i * FOUR_HOURS) / 12, delay: 6 + random() * 6 }))
})()

const dot = (x: number, y: number) => `M${round(x)} ${y}h.01`

/** Lines from when data was created to when it could be seen, before and after, with the clock at x. */
export function dataPaths(x: number) {
  const paths = { first: '', firstDot: '', slow: '', slowDots: '', fast: '', fastDots: '', seen: '' }
  arrivals.forEach((data, i) => {
    if (data.x > x) return
    const before = clamp((x - data.x) / FOUR_HOURS)
    const after = clamp((x - data.x) / data.delay)
    const line = `M${round(data.x)} 48L${round(data.x + FOUR_HOURS * before)} ${round(48 + 62 * before)}`
    if (i === 0) {
      paths.first = line
      paths.firstDot = dot(data.x, 48)
    } else {
      paths.slow += line
      paths.slowDots += dot(data.x, 48)
    }
    paths.fast += `M${round(data.x)} 212L${round(data.x + data.delay * after)} ${round(212 + 62 * after)}`
    paths.fastDots += dot(data.x, 212)
    if (after === 1) paths.seen += dot(data.x + data.delay, 274)
  })
  return paths
}

/* ---------- The assistant story: twenty pages, three of which hold the answer ---------- */

export const PAGES = 20
export const answerPages = [6, 9, 15]
export const pageSpot = (i: number) => ({ x: 178 + (i % 4) * 32, y: 124 + Math.floor(i / 4) * 41 })

/** The threads that pull the answer up out of those three pages. */
export const pullPath = (t: number) =>
  answerPages
    .map((page, n) => {
      const k = span(t, 0.46 + n * 0.05, 0.6)
      const { x, y } = pageSpot(page)
      return k ? `M${x + 12.5} ${y}V${round(mix(y, 86, k))}` : ''
    })
    .join('')

/* ---------- The release story: ten users, moved to the new version a few at a time ---------- */

const seats = [7, 2, 9, 0, 5, 3, 8, 1, 6, 4]
const MOVE = 0.07
const leaves = seats.map((_, n) => (n < 1 ? 0.48 : n < 4 ? 0.58 + n * 0.012 : 0.7 + n * 0.018))
export const lastUserMoved = round(leaves[leaves.length - 1] + MOVE, 3)
export const usersMoved = (t: number) => leaves.filter((from) => t >= from + MOVE).length
export const userSpots = (t: number) =>
  seats.map((seat, n) => ({
    x: 331 + (seat % 5) * 21.5,
    y: round(33 + Math.floor(seat / 5) * 48 + 168 * ease(span(t, leaves[n], leaves[n] + MOVE))),
  }))

/* ---------- The career staircase, to scale from the first job to the day the site was built ---------- */

/** '2012-06' as a point in time, in years. */
export const toYear = (date: string) => {
  const [year, month, day = '1'] = date.split('-')
  return Number(year) + (Number(month) - 1 + (Number(day) - 1) / 31) / 12
}
const FIRST_YEAR = toYear('2007-12')
const THIS_YEAR = toYear(activity.builtAt)
export const yearAt = (t: number) => mix(FIRST_YEAR, THIS_YEAR, t)
/** Where a date falls on the line, from 0 to 1. */
export const moment = (date: string) => round((toYear(date) - FIRST_YEAR) / (THIS_YEAR - FIRST_YEAR), 4)
export const STEP = 48
/** The staircase's bottom edge, and the height of the first step's top. */
export const FLOOR = 290
