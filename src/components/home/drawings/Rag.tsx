import { PAGES, answerPages, pageSpot, pullPath, round } from '../geometry'
import { At, Person, solid } from './kit'

// The assistant story: a question, the three pages that answer it, and only then a production team.
export default function Rag() {
  return (
    <svg
      viewBox="0 0 440 330"
      role="img"
      aria-label="Someone asks: can AI answer from our own documents? A wall of documents is searched, and three relevant pages light up. The answer is: yes, here’s one that works. Only then does the production team, drawn as outlines until now, become solid and take it over."
    >
      <g fill="var(--ink)">
        <Person x={12} y={251} height={74} />
        <path d="M10 118h128q10 0 10 10v86q0 10-10 10H46l-18 18v-18H10q-10 0-10-10v-86q0-10 10-10z" />
      </g>
      <text className="said" fill="var(--on-ink)">
        <tspan x="13" y="147">Can AI answer</tspan>
        <tspan x="13" y="172">from our own</tspan>
        <tspan x="13" y="197">documents?</tspan>
      </text>

      {Array.from({ length: PAGES }, (_, i) => {
        const { x, y } = pageSpot(i)
        const answer = answerPages.indexOf(i)
        const page = (
          <>
            <rect className="part" style={solid('var(--sheet)')} x={x} y={y} width="25" height="34" rx="1.5" />
            <path className="detail" d={`M${x + 5} ${y + 9}h15M${x + 5} ${y + 16}h15M${x + 5} ${y + 23}h9`} stroke="var(--sheet-text)" strokeWidth={2.5} />
          </>
        )
        return (
          <At key={i} t={round(0.181 + (i % 4) * 0.05 + Math.floor(i / 4) * 0.012, 3)}>
            {answer < 0 ? page : <At t={round(0.421 + answer * 0.05, 3)} className="found">{page}</At>}
          </At>
        )
      })}

      <At t={0.6} className="pop">
        <path d="M188 4h220q10 0 10 10v62q0 10-10 10H188q-10 0-10-10V14q0-10 10-10z" fill="var(--orange)" />
        <text className="said" fill="var(--navy)">
          <tspan x="193" y="38">Yes. Here’s one</tspan>
          <tspan x="193" y="63">that works.</tspan>
        </text>
      </At>
      <path data-el="pull" d={pullPath(1)} fill="none" stroke="var(--orange)" strokeWidth={4} />

      <At t={0.78} className="flow">
        <path d="M396 92V166" />
        <path d="M386 157l10 11 10-11" />
      </At>
      <text x="440" y="190" textAnchor="end" className="label small strong">
        Production team
      </text>
      <path d="M318 290H440" stroke="var(--ink)" strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <At key={i} t={round(0.861 + i * 0.05, 3)}>
          <g className="figure">
            <Person x={334 + i * 37} y={214} height={74} />
          </g>
        </At>
      ))}
    </svg>
  )
}
