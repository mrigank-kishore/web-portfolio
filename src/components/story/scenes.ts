// What each story's handle says, and the parts of its drawing that move.
// Parts that only switch on say when in the drawing itself (see At in drawings/kit.tsx).

import type { SceneBuilder } from './engine'
import { HALF, STEP, WIDE, billPaths, dataPaths, ease, mix, pullPath, reach, regionDown, span, yearAt } from './geometry'

const part = (svg: SVGSVGElement, name: string) => svg.querySelector<SVGElement>(`[data-el="${name}"]`)!
const parts = (svg: SVGSVGElement, name: string) => Array.from(svg.querySelectorAll<SVGElement>(`[data-el="${name}"]`))

const clock = (minutes: number) => {
  const hour = Math.floor(minutes / 60)
  return `${hour > 12 ? hour - 12 : hour}:${String(minutes % 60).padStart(2, '0')} ${hour >= 12 ? 'pm' : 'am'}`
}

export const scenes: Record<string, SceneBuilder> = {
  opening: () => ({
    ms: 3600,
    wait: 500,
    grip: (t) => (t < 0.05 ? 'Idea' : t < 1 ? 'Building' : 'Running'),
  }),

  road: (svg) => {
    const car = part(svg, 'car')
    const beam = part(svg, 'beam')
    const clip = part(svg, 'clip')
    return {
      ms: 10500,
      grip: (t) => (t < 0.43 ? '9:41 pm' : t < 0.84 ? '9:42 pm' : '9:50 pm'),
      draw(t, x) {
        const left = Math.min(x, 640) - 70 // the car drives with the handle until it meets the truck
        const hit = span(t, 0.437, 0.452)
        car.setAttribute('transform', `translate(${left} 355) rotate(${-3.5 * hit} 35 54)`)
        beam.setAttribute('transform', `translate(${left} 355)`)
        beam.style.opacity = String(0.15 * (1 - hit))
        clip.setAttribute('transform', `translate(${mix(646, 812, ease(span(t, 0.53, 0.69)))} 458)`)
      },
    }
  },

  bill: (svg) => {
    const ghosts = part(svg, 'ghosts')
    const squares = part(svg, 'squares')
    return {
      ms: 10500,
      rest: 0.765, // where a phone shows both regions and the 80%
      grip: (t) =>
        t < 0.12 ? 'Start' : regionDown(t) ? 'Region 1 fails' : `Month ${Math.max(1, Math.round(12 * span(t, 0.12, 0.75)))}`,
      draw(t) {
        const paths = billPaths(t)
        ghosts.setAttribute('d', paths.ghosts)
        squares.setAttribute('d', paths.squares)
        svg.classList.toggle('failing', regionDown(t))
      },
    }
  },

  teams: (svg) => {
    const laid = part(svg, 'laid')
    const load = part(svg, 'load')
    const cable = part(svg, 'cable')
    const next = part(svg, 'next')
    const towers = parts(svg, 'tower').map((el) => Number(el.dataset.on))
    return {
      ms: 10000,
      grip: (t) => {
        const built = towers.filter((on) => t >= on).length
        return t < 0.24 ? 'Alone' : built === towers.length ? '40+ teams' : built === 1 ? '1 team' : `${built} teams`
      },
      draw(t, x) {
        laid.setAttribute('width', String(Math.max(0, (t > 0.93 ? WIDE : x) - 392)))
        const y = mix(150, 286, ease(span(t, 0.86, 1)))
        load.setAttribute('transform', `translate(0 ${y})`)
        cable.setAttribute('d', `M1330 114V${y - 20}`)
        next.style.opacity = String(span(t, 0.82, 0.87))
      },
    }
  },

  data: (svg) => {
    const now = part(svg, 'now')
    const lines = Object.keys(dataPaths(0)).map((name) => [name as keyof ReturnType<typeof dataPaths>, part(svg, name)] as const)
    return {
      ms: 6000,
      wait: 200,
      grip: (t) => clock(9 * 60 + Math.round(t * 48) * 5),
      draw(_, x) {
        const paths = dataPaths(x)
        for (const [name, el] of lines) el.setAttribute('d', paths[name])
        now.setAttribute('transform', `translate(${x} 0)`)
      },
    }
  },

  rag: (svg) => {
    const pull = part(svg, 'pull')
    return {
      ms: 6000,
      wait: 1400,
      grip: (t) => (t < 0.2 ? 'Asked' : t < 0.6 ? 'Searching' : t < 0.74 ? 'Answered' : t < 0.88 ? 'In production' : 'Handed over'),
      draw: (t) => pull.setAttribute('d', pullPath(t)),
    }
  },

  paas: (svg) => {
    const rail = part(svg, 'rail')
    return {
      ms: 6500,
      wait: 2600,
      grip: (t) => (t < 0.3 ? 'Requested' : t < 0.52 ? 'Approved' : t < 0.95 ? 'Setting up' : 'Ready'),
      // The request waits at the approval, about a quarter of the way along, before it goes on.
      draw: (t) => (rail.style.strokeDashoffset = String(1 - 0.25 * span(t, 0.06, 0.26) - 0.75 * span(t, 0.38, 0.54))),
    }
  },

  about: (svg) => {
    const climber = part(svg, 'climber')
    // Each later step lifts the climber by one step's height as it is reached.
    const rises = parts(svg, 'step').slice(1).map((el) => Number(el.dataset.on))
    return {
      ms: 5000,
      grip: (t) => (t > 0.99 ? 'Now' : String(Math.floor(yearAt(t)))),
      draw(t, x) {
        const climbed = rises.reduce((sum, at) => sum + ease(span(t, at - reach(HALF + 34), at - reach(HALF + 6))), 0)
        climber.setAttribute('transform', `translate(${x} ${climbed * -STEP})`)
      },
    }
  },
}
