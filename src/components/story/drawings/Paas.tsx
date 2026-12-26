import { At, Person, solid } from './kit'

const path = 'M148 178H236Q248 178 248 190V223Q248 235 260 235H270'

// Nine environments, set up from the bottom row.
const environments = Array.from({ length: 9 }, (_, i) => ({ x: 270 + (i % 3) * 59, y: 170 - Math.floor(i / 3) * 46 }))

// The infrastructure story: a request is approved, and the platform sets it up. It stands on AWS, but could stand on any cloud.
export default function Paas() {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="Someone says: I need an environment. An orange path carries the request to a second person, who approves it with a check mark, and then on to a platform labelled shared Kubernetes. Nine team environments on top of it, drawn as outlines until now, become solid one by one. The platform stands on a solid block labelled AWS, beside an outline labelled any cloud."
    >
      <g fill="var(--ink)">
        <Person x={12} y={251} height={74} />
        <path d="M10 143h128q10 0 10 10v61q0 10-10 10H46l-18 18v-18H10q-10 0-10-10v-61q0-10 10-10z" />
      </g>
      <text className="said" fill="var(--on-ink)">
        <tspan x="13" y="177">I need an</tspan>
        <tspan x="13" y="202">environment.</tspan>
      </text>

      <path d={path} fill="none" stroke="var(--plan)" strokeWidth={2.5} strokeDasharray="7 6" />
      <path data-el="rail" d={path} pathLength={1} fill="none" stroke="var(--orange)" strokeWidth={8} strokeDasharray="1" />
      <At t={0.3}>
        <g className="figure">
          <Person x={188} y={251} height={74} />
        </g>
        <circle className="part" style={solid('var(--orange)')} cx="202" cy="178" r="23" />
        <path className="detail" d="M191 179l8 8 14-17" fill="none" stroke="var(--navy)" strokeWidth={5} />
      </At>
      <text x="202" y="143" textAnchor="middle" className="label small">
        Approved
      </text>

      <text x="270" y="67" className="label small">
        Team environments
      </text>
      {environments.map(({ x, y }, i) => (
        <At key={i} t={Number((0.56 + i * 0.045).toFixed(3))}>
          <rect className="part" x={x} y={y} width="50" height="40" rx="3" />
          <path className="detail" d={`M${x + 9} ${y + 14}h32M${x + 9} ${y + 26}h19`} stroke="var(--etch)" strokeWidth={4} />
        </At>
      ))}
      <rect x="270" y="218" width="168" height="34" rx="3" fill="var(--layer-1)" />
      {/* Their names are near the top, because the handle ends up in front of the rest. */}
      <rect x="270" y="260" width="66" height="65" rx="3" fill="var(--orange)" />
      <rect x="343" y="261" width="94" height="63" rx="3" fill="none" stroke="var(--plan)" strokeWidth={2} strokeDasharray="6 5" />
      <g className="said" textAnchor="middle">
        <text x="354" y="241.5" fill="var(--navy)">
          Shared Kubernetes
        </text>
        <text x="303" y="284" fill="var(--navy)">
          AWS
        </text>
        <text x="390" y="284" fill="var(--mute)">
          Any cloud
        </text>
      </g>
    </svg>
  )
}
