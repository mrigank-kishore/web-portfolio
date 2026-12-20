import { round, seeded } from '../geometry'
import { At, solid } from './kit'

// The traffic story: one night on one road, told left to right. It is night in both themes, so its colours are fixed.

// A skyline, gathered into one path per colour.
const city = (() => {
  const random = seeded(11)
  const d = { near: '', far: '', dark: '', lit: '' }
  for (let x = -20; x < 1450; ) {
    const w = 34 + random() * 58
    const h = 60 + random() * 150
    const top = 368 - h
    d[random() > 0.5 ? 'far' : 'near'] += `M${Math.floor(x)} ${Math.floor(top)}h${Math.floor(w)}v${Math.floor(h)}h-${Math.floor(w)}z`
    if (random() > 0.6) d.near += `M${Math.floor(x + w * 0.3)} ${Math.floor(top)}v-13h15v13z`
    for (let y = top + 14; y < 350; y += 17)
      for (let c = x + 8; c < x + w - 9; c += 14)
        if (random() > 0.72) d[random() > 0.8 ? 'lit' : 'dark'] += `M${Math.floor(c)} ${Math.floor(y)}h5v7h-5z`
    x += w + (random() > 0.7 ? 10 : 0)
  }
  return d
})()

function Camera({ x, tilt }: { x: number; tilt: number }) {
  return (
    <>
      <rect className="part" style={solid('#8fa6c6')} x={x} y="158" width="8" height="214" />
      <rect className="part" style={solid('#8fa6c6')} x={x} y="164" width="52" height="7" />
      <g transform={`rotate(${tilt} ${x + 48} 176)`}>
        <rect className="part" style={solid('#e9eff6')} x={x + 36} y="166" width="46" height="21" rx="4" />
        <rect className="part" style={solid('#2b4064')} x={x + 78} y="169" width="8" height="15" rx="2" />
      </g>
    </>
  )
}

// What ties the four MVPs to the line below: each has a number, and a riser that comes up from the platform.
const mvps = [
  { step: 1, x: 372, top: 424, t: 0.29 },
  { step: 2, x: 620, top: 428, t: 0.49 },
  { step: 3, x: 866, top: 424, t: 0.68 },
  { step: 4, x: 1150, top: 430, t: 0.87 },
]

export default function Road() {
  return (
    <svg
      viewBox="0 0 1440 540"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="A night road drawn from left to right. A roadside camera has no connection to the cloud, so AI beside the road reads a white car’s number plate. Further on the car hits a truck and the crash is spotted. A command centre receives it and the video is stored in two rows of small chunks. On a phone, someone asks what happened to the white car and gets the time and a clip."
    >
      <path d={city.far} fill="#16253e" />
      <path d={city.near} fill="#1a2b48" />
      <path d={city.dark} fill="#2b4167" />
      <path d={city.lit} fill="#b79a72" />
      <circle cx="752" cy="92" r="31" fill="#dfe8f4" />
      <circle cx="765" cy="84" r="27" fill="var(--bg)" />

      {/* The way that fails: sending video to the cloud */}
      <path d="M112 150h106a27 27 0 0 0 3-53.8a41 41 0 0 0-78-12.2a31 31 0 0 0-33.5 29.5a18.5 18.5 0 0 0 2.5 36.5z" fill="none" stroke="#6f98d6" strokeWidth={2.5} />
      <path d="M364 168L308 147M292 141L250 125" fill="none" stroke="#6f98d6" strokeWidth={2.5} strokeDasharray="7 6" />
      <At t={0.05} className="pop">
        <path d="M291 134l18 20M309 134l-18 20" stroke="#fff" strokeWidth={4.5} strokeLinecap="round" />
      </At>
      <text x="167" y="184" textAnchor="middle" className="label">
        No reliable internet
      </text>

      <rect x="0" y="372" width="1440" height="50" fill="#263a5b" />
      <rect x="0" y="368" width="1440" height="5" fill="#40587f" />
      <path d="M0 397H1440" stroke="#4d6690" strokeWidth={3} strokeDasharray="34 26" />
      <rect x="0" y="422" width="1440" height="118" fill="var(--ground)" />

      {/* 1: the AI at the roadside reads the plate */}
      <At t={0.2}>
        <path className="cone" d="M421 193L452 408H640Z" />
        <Camera x={350} tilt={26} />
        <rect className="part" style={solid('#d5dfeb')} x="366" y="296" width="58" height="76" rx="4" />
        <rect className="part" style={solid('var(--orange)')} x="378" y="308" width="34" height="30" rx="2" />
        <path className="detail" d="M387 323l6 6l11-12" fill="none" stroke="var(--navy)" strokeWidth={3.5} />
        <path className="detail" d="M380 350h30M380 358h30" stroke="#8fa6c6" strokeWidth={2.5} />
      </At>
      <At t={0.29} className="pop">
        <path d="M470 262v34" stroke="#fff" strokeWidth={2.5} />
        <rect x="412" y="214" width="196" height="48" rx="6" fill="#fff" />
        <path d="M418 214h14v48h-14a6 6 0 0 1-6-6v-36a6 6 0 0 1 6-6z" fill="#2f62c4" />
        <text x="443" y="247" fontSize={27} fontWeight={700} letterSpacing=".06em" fill="var(--navy)">
          MH 12 ••••
        </text>
      </At>

      {/* 2: the crash. The outline marks where the car was when its plate was read. */}
      <At t={0.43}>
        <Camera x={616} tilt={38} />
      </At>
      <At t={0.44} className="ghost">
        <path d="M409 398Q402 398 402 391V384Q402 376 410 374L431 370L447 359.5Q450 357 455 357H488Q494 357 498 360.5L511 371L529 375Q538 377 538 386V392Q538 398 532 398Z" />
        <circle cx="435" cy="398" r="11" />
        <circle cx="508" cy="398" r="11" />
      </At>
      <path data-el="beam" d="M138 27L330 2V52Z" fill="#ffe0a6" transform="translate(570 355)" style={{ opacity: 0 }} />
      <use href="#truck" x="714" y="313" width="140" height="96" />
      <g data-el="car" transform="translate(570 355) rotate(-3.5 35 54)">
        <use href="#car" width="140" height="54" />
        <At t={0.24} until={0.42} className="pop">
          <path d="M-12 10V-10H8M132-10H152V10M152 46V66H132M8 66H-12V46" fill="none" stroke="var(--orange)" strokeWidth={4} />
        </At>
      </g>
      <At t={0.445} className="pop">
        <path d="M699 346l-13-21M712 341v-26M725 346l13-21" stroke="#ffe0a6" strokeWidth={5} strokeLinecap="round" />
      </At>
      <At t={0.49} className="pop">
        <path d="M552 322V294H580M834 294H862V322M862 398V426H834M580 426H552V398" fill="none" stroke="var(--orange)" strokeWidth={5} />
        <rect x="782" y="262" width="82" height="30" fill="var(--orange)" />
        <text x="823" y="284" textAnchor="middle" fontSize={20} fontWeight={700} fill="var(--navy)">
          Crash
        </text>
      </At>

      {/* 3: the command centre, and the video in small chunks, stored twice */}
      <At t={0.68}>
        <path className="part" style={solid('#33496d')} d="M874 372V150h224v222z" />
        <path className="part" style={solid('#0c1729')} d="M886 372V162h200v210z" />
        {Array.from({ length: 6 }, (_, i) => {
          const x = 898 + (i % 3) * 60
          const y = 176 + Math.floor(i / 3) * 44
          const crash = i === 1
          return (
            <g key={i}>
              <rect className="part" style={solid(crash ? 'var(--orange)' : '#39557f')} x={x} y={y} width="54" height="38" rx="2" />
              <path className="detail" d={`M${x + 5} ${y + 28}h44`} stroke={crash ? 'var(--navy)' : '#6f98d6'} strokeWidth={3} />
              {crash && (
                <g className="detail">
                  <use href="#car" x={x + 6} y={y + 14} width="24" height="10" />
                  <use href="#truck" x={x + 28} y={y + 8} width="24" height="17" />
                </g>
              )}
            </g>
          )
        })}
        <rect className="part" style={solid('#8fa6c6')} x="896" y="334" width="180" height="8" />
        <path className="part" style={solid('#dfe8f4')} d="M922 334v-16q0-13 13-13h16q13 0 13 13v16zM1010 334v-16q0-13 13-13h16q13 0 13 13v16z" />
        <circle className="part" style={solid('#dfe8f4')} cx="943" cy="290" r="11" />
        <circle className="part" style={solid('#dfe8f4')} cx="1031" cy="290" r="11" />
      </At>
      <text x="986" y="138" textAnchor="middle" className="label">
        Command centre
      </text>
      {Array.from({ length: 14 }, (_, i) => (
        <At key={i} t={round(0.691 + (i % 7) * 0.016 + (i > 6 ? 0.012 : 0), 3)}>
          <rect className="part" style={solid('#dfe8f4')} x={902 + (i % 7) * 27} y={446 + Math.floor(i / 7) * 32} width="21" height="25" rx="2" />
        </At>
      ))}

      {/* 4: the question, in plain words */}
      <At t={0.84}>
        <rect className="part" style={solid('#f5f8fb')} x="1116" y="26" width="226" height="402" rx="30" />
        <rect className="part" style={solid('#cfdcea')} x="1127" y="54" width="204" height="346" rx="10" />
        <path className="detail" d="M1206 40h46" stroke="#8fa6c6" strokeWidth={5} strokeLinecap="round" />
      </At>
      <At t={0.87} className="pop">
        <rect x="1148" y="68" width="174" height="72" rx="12" fill="var(--navy)" />
        <text className="said" fill="#fff">
          <tspan x="1161" y="98">What happened to</tspan>
          <tspan x="1161" y="123">the white car?</tspan>
        </text>
      </At>
      <At t={0.94} className="pop">
        <rect x="1136" y="154" width="176" height="190" rx="12" fill="#fff" />
        <text className="said" fill="var(--navy)">
          <tspan x="1149" y="184">It crashed at</tspan>
          <tspan x="1149" y="209">9:42 pm. Here it is:</tspan>
        </text>
        <rect x="1148" y="224" width="152" height="108" rx="5" fill="#1d2f4d" />
        <rect x="1148" y="300" width="152" height="18" fill="#33496d" />
        <use href="#car" x="1156" y="279" width="76" height="30" />
        <use href="#truck" x="1234" y="257" width="60" height="50" />
        <circle cx="1224" cy="262" r="20" fill="var(--orange)" />
        <path d="M1218 252l17 10-17 10z" fill="var(--navy)" />
      </At>

      {/* The platform that carries all four */}
      <text x="72" y="486" fontSize={26} fontWeight={700} fill="#fff">
        One platform
      </text>
      <text x="72" y="512" className="label">
        carries all four
      </text>
      {mvps.map(({ step, x, top, t }) => (
        <At key={step} t={t}>
          <path className="riser" d={`M${x} ${top}V540`} />
        </At>
      ))}
      {mvps.map(({ step, x, t }) => (
        <At key={step} t={t} className="num">
          <circle cx={x} cy="474" r="19" />
          <text x={x} y="482">
            {step}
          </text>
        </At>
      ))}
      <At t={0.521} until={0.7} className="clip">
        <g data-el="clip" transform="translate(812 458)">
          <rect width="46" height="32" rx="4" fill="#fff" />
          <path d="M18 9l13 7-13 7z" fill="var(--navy)" />
        </g>
      </At>
    </svg>
  )
}
