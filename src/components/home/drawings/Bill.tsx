'use client'

// A client component only to save weight. Its 1,500 squares come from a few lines of arithmetic that the browser has
// anyway, to play the story. As a server component, they would all be sent a second time in the page's data.

import { billPaths } from '../geometry'
import { At, Person, solid } from './kit'

// The migration story, drawn to scale: every square is a service, and its area is what it costs to run.
// The dashed box is the old cost; the two regions together fill a fifth of it.
export default function Bill() {
  const { ghosts, squares } = billPaths(1)
  return (
    <svg
      viewBox="0 100 1440 440"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="On the left, over 500 large squares fill two boxes, data centres and Azure. Each square is a service and its size is its running cost. They pass through a funnel marked redesigned for the cloud and come out much smaller. On the right a dashed box shows the old cost. The same services now run in two AWS regions, and both together fill only a fifth of it: up to 80 per cent less to run. Users are connected to both regions. When region 1 goes down, region 2 carries on."
    >
      <g fill="var(--card)" stroke="var(--ink)" strokeWidth={3}>
        <rect x="72" y="150" width="234" height="354" />
        <rect x="322" y="150" width="157" height="354" />
      </g>
      <text x="72" y="136" className="label strong">
        Data centres
      </text>
      <text x="322" y="136" className="label strong">
        Azure
      </text>

      <rect x="780" y="150" width="339" height="354" fill="none" stroke="var(--ink)" strokeWidth={2.5} strokeDasharray="9 8" />
      <text x="780" y="136" data-stick="905" className="label strong">
        The old cost, to scale
      </text>

      <At t={0.84} className="flow region-one">
        <path d="M1174 340H1142V249H1105" />
      </At>
      <At t={0.84} className="flow">
        <path d="M1174 340H1142V429H1105" />
      </At>
      <At t={0.18} className="region-one">
        <rect className="part" style={solid('var(--card)')} x="984" y="186" width="121" height="126" />
      </At>
      <At t={0.18}>
        <rect className="part" style={solid('var(--card)')} x="984" y="366" width="121" height="126" />
      </At>
      <text x="984" y="177" className="label small">
        AWS region 1
      </text>
      <text x="984" y="357" className="label small">
        AWS region 2
      </text>

      <path data-el="ghosts" d={ghosts} fill="none" stroke="var(--faint)" strokeWidth={1.2} />
      <path data-el="squares" d={squares} fill="var(--orange)" />

      <At t={0.1}>
        <path className="part" d="M528 150L680 290V364L528 504Z" />
        <text className="detail" fontSize={23} fontWeight={700} fill="var(--on-ink)">
          <tspan x="541" y="318">Redesigned</tspan>
          <tspan x="541" y="345">for the cloud</tspan>
        </text>
      </At>

      <At t={0.755} className="pop">
        <text fontWeight={700} fill="var(--ink)">
          <tspan x="802" y="286" fontSize={27}>
            Up to
          </tspan>
          <tspan x="799" y="354" fontSize={82} letterSpacing={-3}>
            80%
          </tspan>
          <tspan x="802" y="388" fontSize={27}>
            less to run
          </tspan>
        </text>
      </At>

      <text x="1186" y="290" className="label strong">
        Users
      </text>
      <g fill="var(--ink)">
        {Array.from({ length: 6 }, (_, i) => (
          <Person key={i} x={1186 + i * 31} y={306} height={67} />
        ))}
      </g>

      {/* Shown only while region 1 is down */}
      <g className="down">
        <rect x="984" y="227" width="121" height="44" fill="var(--ink)" />
        <text x="1044" y="257" textAnchor="middle" fontSize={23} fontWeight={700} fill="var(--on-ink)">
          Down
        </text>
      </g>
    </svg>
  )
}
