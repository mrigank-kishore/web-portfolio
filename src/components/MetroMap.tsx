// The hero's metro map. Server component: plain SVG, no JavaScript.
// Desktop/tablet get the drawn map; phones get the same lines as a readable list.

import { metroLines, terminus } from '@/data/metro'

const VIEW_W = 700
const VIEW_H = 430
const TOP = 50
const GAP = 82
const FIRST_X = 78
const LAST_X = 428
const HUB = { x: 565, y: TOP + GAP * 2 }

function lineGeometry(index: number, count: number) {
  const y = TOP + index * GAP
  const middle = y === HUB.y
  // Outer lines bend a little earlier than inner ones so the diagonals don't overlap.
  const bendX = Math.abs(index - (count - 1) / 2) > 1 ? 492 : 496
  const path = middle ? `M30 ${y} H${HUB.x - 8}` : `M30 ${y} H${bendX} L${HUB.x - 8} ${HUB.y}`
  return { y, path }
}

function stationX(position: number, total: number) {
  return total === 1 ? FIRST_X : FIRST_X + (position * (LAST_X - FIRST_X)) / (total - 1)
}

export default function MetroMap() {
  return (
    <>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="metro hidden md:block w-full h-auto"
        role="group"
        aria-labelledby="metro-title metro-desc"
      >
        <title id="metro-title">My work as a metro map</title>
        <desc id="metro-desc">
          Five lines of work, product, engineering, platform, data and AI, cloud and edge, each with stations for real
          work, all ending at one shared station: in production.
        </desc>

        {metroLines.map((line, i) => {
          const { y, path } = lineGeometry(i, metroLines.length)
          return (
            <g key={line.id}>
              <path id={`metro-${line.id}`} d={path} fill="none" stroke={line.color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
              <text x={30} y={y - 14} className="metro-line-name">
                {line.name}
              </text>
              <rect className="metro-train" width={14} height={8} rx={3} fill={line.color} x={-7} y={-4}>
                <animateMotion dur="8s" begin={`-${i * 1.6}s`} repeatCount="indefinite" rotate="auto">
                  <mpath href={`#metro-${line.id}`} />
                </animateMotion>
              </rect>
              {line.stations.map((station, j) => {
                const x = stationX(j, line.stations.length)
                return (
                  <a key={station.label} href={station.href} className="metro-station">
                    <circle cx={x} cy={y} r={7} className={station.now ? 'metro-dot metro-dot-now' : 'metro-dot'} />
                    <text x={x} y={y + 26} textAnchor="middle" className={station.now ? 'metro-label metro-label-now' : 'metro-label'}>
                      {station.label}
                    </text>
                    {station.now && (
                      <>
                        <text x={x} y={y + 43} textAnchor="middle" className="metro-label">
                          now
                        </text>
                        <g className="metro-pin">
                          <path d={`M${x} ${y - 11} l-7 -10 a8 8 0 1 1 14 0 z`} fill="var(--accent)" />
                          <circle cx={x} cy={y - 26} r={3} fill="var(--surface)" />
                        </g>
                      </>
                    )}
                  </a>
                )
              })}
            </g>
          )
        })}

        <rect x={HUB.x - 22} y={HUB.y - 30} width={44} height={60} rx={22} className="metro-hub" />
        {/* To the right of the hub, where no line runs through the text. */}
        <text x={HUB.x + 32} y={HUB.y - 8} className="metro-line-name">
          {terminus.label}
        </text>
        {terminus.note.map((line, i) => (
          <text key={line} x={HUB.x + 32} y={HUB.y + 12 + i * 17} className="metro-label">
            {line}
          </text>
        ))}
      </svg>

      {/* Phones: the same map as a list of lines, readable at small sizes. */}
      <ol className="md:hidden space-y-4" aria-label="My work, line by line">
        {metroLines.map((line) => (
          <li key={line.id} className="border-l-4 pl-3" style={{ borderColor: line.color }}>
            <p className="font-semibold text-[var(--text-primary)]">{line.name}</p>
            <p className="text-sm text-[var(--text-secondary)]">
              {line.stations.map((station, j) => (
                <span key={station.label}>
                  {j > 0 && <span aria-hidden="true"> · </span>}
                  <a href={station.href} className={station.now ? 'font-semibold text-[var(--accent)]' : 'hover:text-[var(--accent)]'}>
                    {station.label}
                    {station.now && ' (now)'}
                  </a>
                </span>
              ))}
              <span aria-hidden="true"> → </span>
              <span className="text-[var(--text-muted)]">{terminus.label}</span>
            </p>
          </li>
        ))}
      </ol>
    </>
  )
}
