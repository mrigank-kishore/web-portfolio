import { At, Person, solid } from './kit'

// The opening: six systems on one line, one for each story below. Each is an outline until the line reaches it.
export default function Systems() {
  return (
    <svg
      viewBox="0 0 1440 200"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Six small drawings standing on one line, one for each system: a camera watching a car, a big server cabinet beside a small one, buildings on a shared foundation, a clock with a thin orange slice, documents giving an answer, and four tangled paths joining into one. Each starts as an outline and becomes solid as the orange handle passes."
    >
      {/* A camera watching a car */}
      <At t={0.05}>
        <rect className="part" x="74" y="44" width="7" height="156" />
        <rect className="part" x="74" y="49" width="38" height="6" />
        <rect className="part" x="100" y="47" width="42" height="19" rx="3" transform="rotate(27 112 56)" />
        <g transform="translate(130 147) scale(.9)">
          <path className="part" d="M9 43Q2 43 2 36V29Q2 21 10 19L31 15L47 4.5Q50 2 55 2H88Q94 2 98 5.5L111 16L129 20Q138 22 138 31V37Q138 43 132 43Z" />
          <path className="detail" d="M40 16L52 7.5Q54 6.5 57 6.5H67V16ZM72 6.5H87Q91 6.5 93.5 8.5L102 16H72Z" fill="var(--etch)" />
          <circle className="part" cx="35" cy="43" r="11" />
          <circle className="part" cx="108" cy="43" r="11" />
          <circle className="detail" cx="35" cy="43" r="5" fill="var(--etch)" />
          <circle className="detail" cx="108" cy="43" r="5" fill="var(--etch)" />
        </g>
        <path className="detail" d="M122 152V134H142M248 134H268V152" fill="none" stroke="var(--orange)" strokeWidth={5} />
      </At>

      {/* A big server cabinet, and the small one that replaced it */}
      <At t={0.22} transform="translate(-13 0)">
        <path
          d="M288 198V48H408V198M288 73H408M288 98H408M288 123H408M288 148H408M288 173H408M300 60h14M300 85h14M300 110h14M300 135h14M300 160h14M300 185h14"
          fill="none"
          stroke="var(--plan)"
          strokeWidth={2}
          strokeDasharray="6 5"
        />
        <rect className="part" style={solid('var(--orange)')} x="422" y="132" width="54" height="68" />
        <path className="detail" d="M422 143.5h54M422 155h54M422 166.5h54M422 178h54M422 189.5h54" stroke="var(--navy)" strokeWidth={2} />
      </At>

      {/* Buildings on a shared foundation */}
      <At t={0.39} transform="translate(-26 0)">
        <rect className="part" x="512" y="92" width="30" height="78" />
        <rect className="part" x="546" y="50" width="36" height="120" />
        <rect className="part" x="586" y="106" width="26" height="64" />
        <rect className="part" x="616" y="72" width="34" height="98" />
        <rect className="part" x="654" y="114" width="28" height="56" />
        <path
          className="detail"
          d="M520 104v54M534 104v54M554 62v96M564 62v96M574 62v96M594 118v40M604 118v40M624 84v74M633 84v74M642 84v74M662 126v32M674 126v32"
          stroke="var(--etch)"
          strokeWidth={5}
          strokeDasharray="7 7"
        />
        <rect className="part" style={solid('var(--layer-1)')} x="504" y="170" width="186" height="10" />
        <rect className="part" style={solid('var(--layer-2)')} x="504" y="180" width="186" height="10" />
        <rect className="part" style={solid('var(--orange)')} x="504" y="190" width="186" height="10" />
      </At>

      {/* A clock: four hours as an outline, five minutes in orange */}
      <At t={0.56} transform="translate(-39 0)">
        <path className="part" d="M752 178l-12 22M848 178l12 22" style={{ strokeWidth: 8 }} />
        <circle className="part" cx="800" cy="118" r="76" />
        <path d="M800 118V54A64 64 0 0 1 855.4 150Z" fill="none" stroke="var(--plan)" strokeWidth={2} strokeDasharray="6 5" />
        <path className="detail" d="M800 48v9M800 179v9M730 118h9M861 118h9" stroke="var(--etch)" strokeWidth={4} />
        <path className="detail" d="M800 118V54A64 64 0 0 1 805.6 54.2Z" fill="var(--orange)" stroke="var(--orange)" strokeWidth={3} strokeLinejoin="round" />
      </At>

      {/* Documents giving an answer */}
      <At t={0.73} transform="translate(-52 0)">
        <rect className="part" style={solid('var(--behind-2)')} x="936" y="90" width="70" height="92" />
        <rect className="part" style={solid('var(--behind-1)')} x="948" y="99" width="70" height="92" />
        <rect className="part" x="960" y="108" width="70" height="92" />
        <path className="detail" d="M971 124h48M971 137h36M971 163h48M971 176h30" stroke="var(--etch)" strokeWidth={4} />
        <path className="detail" d="M971 150h48" stroke="var(--orange)" strokeWidth={8} />
        <path className="part" style={solid('var(--orange)')} d="M1038 50h70q8 0 8 8v44q0 8-8 8h-14l-12 16v-16h-44q-8 0-8-8V58q0-8 8-8z" />
        <path className="detail" d="M1044 67h58M1044 80h58M1044 93h34" stroke="var(--navy)" strokeWidth={4} />
        <g className="figure">
          <Person x={1068} y={134} height={64} />
        </g>
      </At>

      {/* Four tangled paths joining into one */}
      <At t={0.9} transform="translate(-65 0)">
        <path
          d="M1152 62H1168C1192 62 1192 40 1178 40S1170 66 1196 66C1222 66 1206 158 1238 158M1152 104H1164L1172 90L1182 116L1192 98C1214 98 1210 158 1238 158M1152 146H1168V132H1184V158H1238M1152 188H1166C1184 188 1178 172 1194 172S1212 158 1238 158"
          fill="none"
          stroke="var(--plan)"
          strokeWidth={2}
          strokeDasharray="6 5"
        />
        <path className="detail" d="M1236 158H1268" stroke="var(--orange)" strokeWidth={8} />
        <rect className="part" x="1266" y="112" width="72" height="88" />
        <path className="detail" d="M1284 149l13 13 24-28" fill="none" stroke="var(--orange)" strokeWidth={8} />
      </At>
    </svg>
  )
}
