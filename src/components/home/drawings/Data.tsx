import { HALF, NARROW, dataPaths } from '../geometry'
import { At } from './kit'

// The data story: one morning, drawn to scale. Each line runs from when data was created to when it could be seen.
export default function Data() {
  const paths = dataPaths(NARROW - HALF)
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="Two strips showing the same morning, drawn to scale. Before: long slanted lines, because data created at 9 am could only be seen at 1 pm. After: short, nearly upright orange lines, because data can be seen 5 to 10 minutes after it is created."
    >
      <text x="0" y="17" className="label title">
        Before: around 4 hours
      </text>
      <text x="0" y="54" className="label small">
        Created
      </text>
      <text x="0" y="116" className="label small">
        Seen
      </text>
      <text x="0" y="181" className="label title">
        After: 5–10 minutes
      </text>
      <text x="0" y="218" className="label small">
        Created
      </text>
      <text x="0" y="280" className="label small">
        Seen
      </text>
      <path d="M75 48H440M75 110H440M75 212H440M75 274H440" stroke="var(--rule)" strokeWidth={2} />

      <g fill="none" strokeLinecap="round">
        <path data-el="slow" d={paths.slow} stroke="var(--plan)" strokeWidth={2} />
        <path data-el="slowDots" d={paths.slowDots} stroke="var(--plan)" strokeWidth={7} />
        <path data-el="first" d={paths.first} stroke="var(--ink)" strokeWidth={4} />
        <path data-el="firstDot" d={paths.firstDot} stroke="var(--ink)" strokeWidth={7} />
        <path data-el="fast" d={paths.fast} stroke="var(--orange)" strokeWidth={3} />
        <path data-el="fastDots" d={paths.fastDots} stroke="var(--orange)" strokeWidth={7} />
        <path data-el="seen" d={paths.seen} stroke="var(--orange)" strokeWidth={9} />
      </g>

      <path data-el="now" d="M0 38V325" stroke="var(--ink)" strokeWidth={2} transform={`translate(${NARROW - HALF} 0)`} />
      <At t={0.995} className="pop">
        <circle cx="365" cy="110" r="7" fill="var(--ink)" />
        <text x="354" y="139" textAnchor="end" className="label small strong">
          9 am data arrives at 1 pm
        </text>
      </At>
    </svg>
  )
}
