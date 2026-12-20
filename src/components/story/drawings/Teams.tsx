import { reach, round, seeded } from '../geometry'
import { At, Person } from './kit'

// The platform story: three teams digging alone, then one foundation that forty buildings share, one per team.

const GROUND = 436 // where the ground starts
const layers = [
  { name: 'Pipelines', y: GROUND, height: 35, fill: 'var(--layer-1)' },
  { name: 'Security', y: GROUND + 35, height: 34, fill: 'var(--layer-2)' },
  { name: 'Networking', y: GROUND + 69, height: 35, fill: 'var(--orange)' },
]

/* ---------- The city: two rows of twenty towers ---------- */

const random = seeded(29)

interface Tower {
  x: number
  w: number
  h: number
}

function row(count: number, from: number, to: number, lowest: number, highest: number): Tower[] {
  const shares = Array.from({ length: count }, () => 0.75 + random() * 0.6)
  const total = shares.reduce((a, b) => a + b)
  let x = from
  return shares.map((share) => {
    const w = (share / total) * (to - from)
    const tower = { x: Math.round(x), w: Math.round(w - 5), h: Math.round(lowest + random() * (highest - lowest)) }
    x += w
    return tower
  })
}

// A roof for some, and windows for all: each column of windows is one dashed line, and the lit ones sit on top.
function furnish(tower: Tower) {
  const { x, w, h } = tower
  const top = GROUND - h
  const roof = random()
  let body = `M${x} ${top}h${w}v${h}h-${w}z`
  if (roof < 0.34) body += `M${round(x + w * 0.55)} ${top}v-5h-2v-12h13v12h-2v5z`
  else if (roof < 0.6) body += `M${round(x + w * 0.2)} ${top}v-11h${round(w * 0.6)}v11z`
  else if (roof < 0.72) body += `M${round(x + w / 2 - 1.5)} ${top}v-24h3v24z`

  const columns = Math.floor((w - 9) / 11)
  const left = x + (w - columns * 11 + 5) / 2
  const rows = Math.ceil((422 - (top + 11)) / 17)
  let lit = ''
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < columns; c++) if (random() > 0.86) lit += `M${round(left + c * 11)} ${top + 11 + r * 17}h6v9h-6z`
  const windows = Array.from({ length: columns }, (_, c) => `M${round(left + c * 11 + 3)} ${top + 11}v${(rows - 1) * 17 + 9}`).join('')
  return { ...tower, top, body, windows, lit }
}

const frontRow = row(20, 404, 1282, 82, 206)
const backRow = row(20, 426, 1292, 168, 318)
const back = backRow.map(furnish)
const front = frontRow.map(furnish)

// It rises as the line passes its far edge.
function Building({ tower, className }: { tower: ReturnType<typeof furnish>; className: string }) {
  return (
    <At t={reach(tower.x + tower.w - 4)} name="tower" className={`rise ${className}`}>
      <path d={tower.body} />
      <path d={tower.windows} className="windows" strokeWidth={6} strokeDasharray="9 8" />
      <path d={tower.lit} fill="#f2a27f" />
    </At>
  )
}

/* ---------- Digging alone: the same three blocks, a different hole every time ---------- */

type Block = [x: number, y: number, w: number, h: number, tilt: number, layer: number]
const pits: { x: number; w: number; depth: number; blocks: Block[]; house: { x: number; w: number; h: number }; digger: number }[] = [
  {
    x: 84, w: 78, depth: 96,
    blocks: [[6, 64, 64, 26, -3, 2], [12, 40, 46, 22, 5, 1], [4, 12, 56, 24, -4, 0]],
    house: { x: 92, w: 62, h: 168 },
    digger: 178,
  },
  {
    x: 194, w: 66, depth: 66,
    blocks: [[4, 38, 44, 24, 4, 1], [10, 10, 52, 24, -5, 2]],
    house: { x: 198, w: 58, h: 132 },
    digger: 278,
  },
  {
    x: 296, w: 62, depth: 40,
    blocks: [[6, 10, 48, 24, -4, 0]],
    house: { x: 300, w: 54, h: 150 },
    digger: 374,
  },
]

function Pit({ x, w, depth, blocks, house, digger }: (typeof pits)[number]) {
  const eaves = 430 - house.h
  const window = round(house.w * 0.18)
  const [first, second] = [round(house.x + house.w * 0.24), round(house.x + house.w * 0.58)]
  return (
    <g>
      <path d={`M${x - 7} ${GROUND}h${w + 14}l-7 ${depth}h-${w}z`} fill="var(--pit)" />
      {blocks.map(([bx, by, bw, bh, tilt, layer]) => (
        <rect
          key={by}
          x={x + bx}
          y={GROUND + by}
          width={bw}
          height={bh}
          rx="2"
          fill={layers[layer].fill}
          transform={`rotate(${tilt} ${x + bx + bw / 2} ${GROUND + by + bh / 2})`}
        />
      ))}
      <path
        d={`M${house.x} 430V${eaves}h${house.w}V430M${first} ${eaves + 16}h${window}M${second} ${eaves + 16}h${window}M${first} ${eaves + 36}h${window}M${second} ${eaves + 36}h${window}`}
        fill="none"
        stroke="var(--plan)"
        strokeWidth={2}
        strokeDasharray="6 6"
      />
      <g transform={`translate(${digger} 0) scale(-1 1)`} fill="var(--ink)">
        <Person x={-11} y={376} height={60} />
        <path d="M9 399L36 428M36 428l9 3-3-10z" stroke="var(--ink)" strokeWidth={5} strokeLinecap="round" />
      </g>
    </g>
  )
}

export default function Teams() {
  return (
    <svg
      viewBox="0 40 1440 560"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="On the left, three teams each dig their own hole and stack the same three blocks in it: networking, security and pipelines. Their buildings are only outlines. To the right, one continuous foundation carries the same three layers across AWS and Azure, and forty finished buildings stand on it, one for each team. A crane lowers the next one onto ready ground."
    >
      <circle cx="1120" cy="74" r="34" fill="var(--sun)" />
      {back.map((tower) => (
        <Building key={tower.x} tower={tower} className="far" />
      ))}
      <rect x="0" y={GROUND} width="1440" height="164" fill="var(--ground)" />

      {pits.map((pit) => (
        <Pit key={pit.x} {...pit} />
      ))}
      <path d="M14 436q16-30 32-30t32 30z" fill="var(--ground)" />

      {/* One foundation, laid as the line moves */}
      <path d="M396 438H1440M396 471H1440M396 505H1440" stroke="#8fb0d6" strokeWidth={2} strokeDasharray="7 7" />
      <clipPath id="laid">
        <rect data-el="laid" x="392" y="430" width="1048" height="112" />
      </clipPath>
      <g clipPath="url(#laid)" fontSize={22} fontWeight={700}>
        {layers.map(({ name, y, height, fill }) => (
          <g key={name}>
            <rect x="392" y={y} width="1048" height={height} fill={fill} />
            <text x="410" y={y + 25} data-stick="1300" fill="var(--navy)">
              {name}
            </text>
          </g>
        ))}
      </g>
      <g fontSize={25} fontWeight={700}>
        <rect x="392" y="540" width="522" height="60" fill="var(--cloud)" />
        <rect x="918" y="540" width="522" height="60" fill="var(--cloud)" />
        <text x="410" y="582" data-stick="850" fill="#fff">
          AWS
        </text>
        <text x="936" y="582" data-stick="1300" fill="#fff">
          Azure
        </text>
      </g>

      {front.map((tower) => (
        <g key={tower.x}>
          <rect x={tower.x} y={tower.top} width={tower.w} height={tower.h} fill="none" stroke="var(--plan)" strokeWidth={1.5} strokeDasharray="5 5" />
          <Building tower={tower} className="near" />
        </g>
      ))}
      {[452, 560, 583, 700, 846, 869, 892, 1010, 1150, 1173].map((x) => (
        <At key={x} t={reach(x + 26)} className="rise passer-by">
          <Person x={x} y={394} height={42} />
        </At>
      ))}

      {/* The next team, lowered onto ready ground */}
      <path
        d="M1402 436V96M1424 436V96M1402 130l22 24-22 24 22 24-22 24 22 24-22 24 22 24-22 24 22 24-22 24 22 24-22 24M1290 96H1440M1290 114H1440M1300 96l16 18 16-18 16 18 16-18 16 18 16-18 16 18 16-18M1413 66L1300 96M1413 66V96M1413 66L1440 78"
        fill="none"
        stroke="var(--ink)"
        strokeWidth={3}
      />
      <g data-el="next">
        <path data-el="cable" d="M1330 114V266" stroke="var(--ink)" strokeWidth={3} />
        <g data-el="load" transform="translate(0 286)">
          <path d="M1330 -22L1305 0M1330 -22L1355 0" stroke="var(--ink)" strokeWidth={3} />
          <rect x="1303" y="0" width="54" height="128" fill="var(--orange)" />
          <path d="M1313 14v110M1324.5 14v110M1336 14v110M1347.5 14v110" stroke="var(--navy)" strokeWidth={7} strokeDasharray="10 10" />
        </g>
      </g>
    </svg>
  )
}
