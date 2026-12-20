import { lastUserMoved, userSpots } from '../geometry'
import { At, Person, solid } from './kit'

const path = 'M174 185H290Q302 185 302 197V234Q302 246 314 246H326'

// The release story: every team had its own tangled way out. One shared path replaces them, and users move over gradually.
export default function Paas() {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="Four teams on the left each have their own tangled path to release. The paths join into one solid orange path with two steps, build and release. It leads to a new version, and ten users move across from the old version a few at a time until everyone is on the new one."
    >
      <path
        d="M0 74H58C92 74 92 34 70 34S52 74 96 74C140 74 132 185 176 185M0 146H38L56 120L74 162L92 128L106 146C140 146 140 185 176 185M0 218H42V190H70V238H98V212C130 212 140 185 176 185M0 290H48C70 290 70 262 88 262S104 300 122 290C146 278 142 185 176 185"
        fill="none"
        stroke="var(--plan)"
        strokeWidth={2.5}
        strokeDasharray="7 6"
      />
      <g fill="var(--ink)">
        {[24, 96, 168, 240].map((y) => (
          <Person key={y} x={6} y={y} height={49} />
        ))}
      </g>

      <path d={path} fill="none" stroke="var(--plan)" strokeWidth={2.5} strokeDasharray="7 6" />
      <path data-el="rail" d={path} pathLength={1} fill="none" stroke="var(--orange)" strokeWidth={8} strokeDasharray="1" />
      <At t={0.16}>
        <circle className="part" cx="205" cy="185" r="9" />
      </At>
      <At t={0.26}>
        <circle className="part" cx="263" cy="185" r="9" />
      </At>
      <text x="205" y="165" textAnchor="middle" className="label small">
        Build
      </text>
      <text x="263" y="165" textAnchor="middle" className="label small">
        Release
      </text>

      <text x="326" y="18" className="label small">
        Old version
      </text>
      <At t={0} until={lastUserMoved}>
        <rect className="part" style={solid('var(--sheet)')} x="326" y="28" width="114" height="102" />
      </At>
      <At t={0.4}>
        <rect className="part" style={solid('var(--orange)')} x="326" y="196" width="114" height="102" />
      </At>
      <g fill="var(--ink)">
        {userSpots(1).map(({ x, y }) => (
          <Person key={`${x} ${y}`} name="user" x={x} y={y} height={44} />
        ))}
      </g>
      <text x="326" y="186" className="label small clear">
        New version
      </text>
    </svg>
  )
}
