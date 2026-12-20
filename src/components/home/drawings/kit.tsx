// The small kit every drawing on the home page is made from. Server components: plain SVG, no JavaScript.
//
// A .part is an outline until it is running, then solid in its own colour. A .detail only shows on a running part.
// The server draws the end of each story, so a part is on unless it has gone by then.

import type { CSSProperties, SVGProps } from 'react'

/** The colour a part takes once it is running. The default is the ink colour. */
export const solid = (color: string) => ({ '--solid': color }) as CSSProperties

interface AtProps extends SVGProps<SVGGElement> {
  /** The moment the line reaches this, from 0 (an idea) to 1 (running). */
  t: number
  /** The moment it goes away again. */
  until?: number
  /** A name for scenes.ts to find it by. */
  name?: string
}

/** A group that comes alive when the line reaches it. */
export function At({ t, until, name, className, ...rest }: AtProps) {
  const classes = [className, until === undefined && 'on'].filter(Boolean).join(' ')
  return <g data-on={t} data-off={until} data-el={name} className={classes || undefined} {...rest} />
}

/** A person, standing with their head at y. */
export function Person({ x, y, height, name }: { x: number; y: number; height: number; name?: string }) {
  return <use href="#person" x={x} y={y} width={Math.round((height * 240) / 62) / 10} height={height} data-el={name} />
}

/** Shapes used more than once. Rendered a single time, at the top of the page. */
export function Symbols() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <symbol id="car" viewBox="0 0 140 54" overflow="visible">
          <path d="M9 43Q2 43 2 36V29Q2 21 10 19L31 15L47 4.5Q50 2 55 2H88Q94 2 98 5.5L111 16L129 20Q138 22 138 31V37Q138 43 132 43Z" fill="#f5f8fb" />
          <path d="M40 16L52 7.5Q54 6.5 57 6.5H67V16ZM72 6.5H87Q91 6.5 93.5 8.5L102 16H72Z" fill="#2b4064" />
          <path d="M69.5 18V40M78 23h8" stroke="#b9c7d8" strokeWidth={1.8} />
          <rect x="131" y="24.5" width="7" height="6.5" rx="2" fill="#ffe0a6" />
          <rect x="2" y="25" width="5" height="8" rx="1.5" fill="var(--orange)" />
          <circle cx="35" cy="43" r="11" fill="#0a1222" />
          <circle cx="35" cy="43" r="4.8" fill="#9db2cf" />
          <circle cx="108" cy="43" r="11" fill="#0a1222" />
          <circle cx="108" cy="43" r="4.8" fill="#9db2cf" />
        </symbol>
        <symbol id="truck" viewBox="0 0 140 96" overflow="visible">
          <rect x="0" y="4" width="92" height="72" rx="3" fill="#6f88ad" />
          <path d="M15 12v56M31 12v56M47 12v56M63 12v56M79 12v56" stroke="#5c759b" strokeWidth={3} />
          <path d="M96 26h22q6 0 8.5 6l9 21q1.5 4 1.5 8v15H96z" fill="#9db2cf" />
          <path d="M104 33h13q3 0 4.2 3l6.3 16H104z" fill="#22344f" />
          <rect x="0" y="74" width="137" height="8" fill="#41577a" />
          <rect x="-2" y="58" width="5" height="12" fill="var(--orange)" />
          <circle cx="25" cy="84" r="12" fill="#0a1222" />
          <circle cx="25" cy="84" r="5" fill="#9db2cf" />
          <circle cx="113" cy="84" r="12" fill="#0a1222" />
          <circle cx="113" cy="84" r="5" fill="#9db2cf" />
        </symbol>
        <symbol id="person" viewBox="0 0 24 62" overflow="visible">
          <circle cx="12" cy="7.5" r="7.5" />
          <path d="M1 40V26Q1 17.5 9 17.5H15Q23 17.5 23 26V40Q23 42.5 20.5 42.5H19.5V60Q19.5 62 17.5 62H13.5V44H10.5V62H6.5Q4.5 62 4.5 60V42.5H3.5Q1 42.5 1 40Z" />
        </symbol>
      </defs>
    </svg>
  )
}
