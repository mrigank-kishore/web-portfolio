// Renders social preview images (Open Graph, 1200x630 PNG) into public/og/.
// Runs before every build (npm "prebuild"). It reads the same data files as the site,
// so previews never drift from the content. Needs Node 22.18+ (built-in TypeScript type stripping).

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { profile } from '../src/data/profile.ts'
import { caseStudies } from '../src/data/case-studies.ts'

const require = createRequire(import.meta.url)
const font = (weight) => readFile(require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`))

const fonts = [
  { name: 'Inter', data: await font(400), weight: 400, style: 'normal' },
  { name: 'Inter', data: await font(700), weight: 700, style: 'normal' },
]

// Satori sizes boxes without padding (content-box), so the root is 1200x630 minus 2x72 padding.
// Minimal element helper: satori accepts React-like objects, so no JSX build step is needed.
const h = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children } })

function card({ eyebrow, title, subtitle }) {
  return h(
    'div',
    { width: 1056, height: 486, flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#fafaf9', color: '#1c1917', fontFamily: 'Inter' },
    h('div', { width: '100%', fontSize: 26, letterSpacing: 4, color: '#0f766e', fontWeight: 700 }, eyebrow.toUpperCase()),
    h(
      'div',
      { width: '100%', flexDirection: 'column' },
      h('div', { width: '100%', fontSize: 62, fontWeight: 700, lineHeight: 1.1, marginBottom: 24 }, title),
      h('div', { width: '100%', fontSize: 28, color: '#57534e', lineHeight: 1.4 }, subtitle),
    ),
    h(
      'div',
      { width: '100%', justifyContent: 'space-between', fontSize: 24, color: '#78716c', borderTop: '2px solid #e7e5e4', paddingTop: 24 },
      h('span', {}, profile.name),
      h('span', {}, 'portfolio.migbuilds.com'),
    ),
  )
}

async function render(name, content) {
  const svg = await satori(card(content), { width: 1200, height: 630, fonts })
  const png = new Resvg(svg).render().asPng()
  await writeFile(new URL(`../public/og/${name}.png`, import.meta.url), png)
  console.log(`og: public/og/${name}.png`)
}

// favicon.ico for browsers and crawlers that ask for /favicon.ico directly.
// An .ico file can wrap a PNG: a 6-byte header, one 16-byte directory entry, then the PNG bytes.
async function favicon() {
  const svg = await readFile(new URL('../src/app/icon.svg', import.meta.url), 'utf8')
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 48 } }).render().asPng()
  const header = Buffer.alloc(22)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(1, 4) // one image
  header.writeUInt8(48, 6) // width
  header.writeUInt8(48, 7) // height
  header.writeUInt16LE(1, 10) // colour planes
  header.writeUInt16LE(32, 12) // bits per pixel
  header.writeUInt32LE(png.length, 14) // image size
  header.writeUInt32LE(22, 18) // image offset
  await writeFile(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([header, png]))
  console.log('og: public/favicon.ico')
}

await mkdir(new URL('../public/og/', import.meta.url), { recursive: true })
await favicon()
await render('home', { eyebrow: profile.role, title: profile.name, subtitle: profile.tagline })
for (const study of caseStudies) {
  await render(study.slug, {
    eyebrow: 'Case study',
    title: study.title,
    subtitle: study.outcomes.map((o) => `${o.value} ${o.label}`).join(' · '),
  })
}
