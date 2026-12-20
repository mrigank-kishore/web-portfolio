import { careerSteps } from '@/data/stories'
import { FLOOR, HALF, STEP, WIDE, mix, moment, round } from '../geometry'
import { At, Person } from './kit'

// The career as a staircase, to scale. Each step is something added to the work; the bottom one runs the whole way.
export default function Career() {
  return (
    <svg
      viewBox="0 0 1440 290"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="A staircase drawn to scale from 2007 to now. The bottom step, writing code, runs the whole way. Solution architecture is added in 2012, platforms run as products in 2017, and cloud, data and AI in 2019. A figure climbs the steps."
    >
      {careerSteps.map(({ label, from }, i) => {
        const x = round(mix(HALF, WIDE - HALF, moment(from)))
        const y = FLOOR - STEP * (i + 1)
        return (
          <At key={label} t={moment(from)} name="step" className={`step step-${i + 1}`}>
            <rect className="part" x={x} y={y} width={round(WIDE - x)} height={STEP} />
            <text x={x + 17} y={y + 32 - (i === 0 ? 8 : 0)} data-stick="1300" fontSize={23} fontWeight={700}>
              {label}
            </text>
          </At>
        )
      })}
      <g data-el="climber" transform={`translate(${WIDE - HALF} ${-STEP * (careerSteps.length - 1)})`} fill="var(--ink)">
        <Person x={-13} y={FLOOR - STEP - 67} height={67} />
      </g>
    </svg>
  )
}
