// Renders social preview images (Open Graph, 1200x630 PNG) into public/og/, and the favicon.
// Runs before every build (npm "prebuild"). It uses the same data, drawings, colours and font as the site,
// so previews never drift from the pages. Needs Node 22.18+ (built-in TypeScript type stripping).

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import { profile } from '../src/data/profile.ts'
import { caseStudies } from '../src/data/case-studies.ts'
import { getStory } from '../src/data/stories.ts'
import { colours, drawing, unpackWoff } from './drawings.mjs'

const WIDTH = 1200
const HEIGHT = 630
const PAD = 60
const LINE = 566 // how far down the image the line runs

const root = new URL('../', import.meta.url)
const require = createRequire(import.meta.url)

/* ---------- Font: satori sets the words, and resvg sets the labels inside the drawings ---------- */

const FONT = 'Anek Latin'
const fonts = [500, 600, 700].map((weight) => ({
  name: FONT,
  weight,
  style: 'normal',
  data: unpackWoff(require.resolve(`@fontsource/anek-latin/files/anek-latin-latin-${weight}-normal.woff`)),
}))
const fontFolder = new URL('node_modules/.cache/og/', root)
await mkdir(fontFolder, { recursive: true })
const fontFiles = await Promise.all(
  fonts.map(async ({ weight, data }) => {
    const file = fileURLToPath(new URL(`anek-latin-${weight}.ttf`, fontFolder))
    await writeFile(file, data)
    return file
  }),
)

/* ---------- Words ---------- */

// Satori sizes boxes without padding (content-box), so the width leaves it out.
// Minimal element helper: satori accepts React-like objects, so no JSX build step is needed.
const h = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children } })

async function words({ ink, mute, beside, title, size, lines = [] }) {
  const layout = h(
    'div',
    { width: WIDTH - 2 * PAD, flexDirection: 'column', padding: `44px ${PAD}px`, fontFamily: FONT, color: ink },
    h(
      'div',
      { justifyContent: 'space-between', fontSize: 27, fontWeight: 600, color: mute },
      h('span', {}, profile.name),
      h('span', {}, 'portfolio.migbuilds.com'),
    ),
    h(
      'div',
      { flexDirection: 'column', width: beside ? 560 : '100%', marginTop: beside ? 34 : 12 },
      h('div', { flexDirection: 'column', fontSize: size, fontWeight: 700, lineHeight: 0.98, letterSpacing: '-0.035em', textWrap: 'balance' }, ...[title].flat()),
      ...lines.map((line, i) => h('div', { marginTop: i ? 4 : 24, fontSize: 30, fontWeight: 500, lineHeight: 1.3 }, line)),
    ),
  )
  return satori(layout, { width: WIDTH, height: HEIGHT, fonts })
}

/* ---------- The picture: a drawing standing on the orange line, as on the page ---------- */

// The line is solid as far as the handle, and still a plan after it.
function line(end, half, at, fill) {
  return fill(`
    <path d="M${at} ${LINE}H${WIDTH}" stroke="var(--plan)" stroke-width="4" stroke-dasharray="12 10"/>
    <path d="M0 ${LINE}H${at}" stroke="var(--orange)" stroke-width="11"/>
    <rect x="${at - half - 5}" y="${LINE - 30}" width="${half * 2 + 10}" height="60" rx="30" fill="var(--bg)"/>
    <rect x="${at - half}" y="${LINE - 25}" width="${half * 2}" height="50" rx="25" fill="var(--orange)"/>
    <path d="M${at - half + 24} ${LINE - 6}l-6 6 6 6M${at + half - 24} ${LINE - 6}l6 6-6 6" fill="none" stroke="var(--navy)" stroke-width="3"/>
    <text x="${at}" y="${LINE + 7.5}" text-anchor="middle" font-size="23" font-weight="700" fill="var(--navy)">${end}</text>`)
}

async function render(name, { story, end, ...content }) {
  const scope = ['.site', ...(story ? [`.story-${story.id}`] : [])]
  const fill = colours(...scope)
  const under = colours(...scope, ...scope.slice(1).map((selector) => `${selector} .line`))
  const picture = drawing(story, fill)
  const wide = picture.width > 1000
  const scale = wide ? WIDTH / picture.width : 1.2
  const x = wide ? 0 : WIDTH - PAD - picture.width * scale
  const above = story?.id === 'teams' ? 500 : picture.height // its foundation carries on below the line
  const half = Math.max(86, 44 + end.length * 5.6) // of the handle
  const at = wide ? WIDTH - 10 - half : x + picture.end * scale
  const text = await words({ ink: fill('var(--ink)'), mute: fill('var(--mute)'), beside: !wide, ...content })

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" class="site" font-family="${FONT}" font-weight="500">
    ${picture.defs}
    <rect width="${WIDTH}" height="${LINE}" fill="${fill('var(--bg)')}"/>
    <rect y="${LINE}" width="${WIDTH}" height="${HEIGHT - LINE}" fill="${under('var(--bg)')}"/>
    ${picture.place(x, LINE - above * scale, scale)}
    ${line(end, half, at, under)}
    ${text}
  </svg>`
  const png = new Resvg(svg, { font: { fontFiles, loadSystemFonts: false, defaultFontFamily: FONT } }).render().asPng()
  await writeFile(new URL(`public/og/${name}.png`, root), png)
  console.log(`og: public/og/${name}.png`)
}

// favicon.ico for browsers and crawlers that ask for /favicon.ico directly.
// An .ico file can wrap a PNG: a 6-byte header, one 16-byte directory entry, then the PNG bytes.
async function favicon() {
  const svg = await readFile(new URL('src/app/icon.svg', root), 'utf8')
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
  await writeFile(new URL('public/favicon.ico', root), Buffer.concat([header, png]))
  console.log('og: public/favicon.ico')
}

await mkdir(new URL('public/og/', root), { recursive: true })
await favicon()
// The heading from Opening.tsx, with the idea still in outline.
const fill = colours('.site')
await render('home', {
  end: 'Running',
  size: 103,
  title: [
    'I take systems from',
    h(
      'div',
      { whiteSpace: 'nowrap' },
      h('span', { color: fill('var(--paper)'), WebkitTextStroke: fill('3.5px var(--ink)'), letterSpacing: '-0.005em', marginRight: 25 }, 'first idea'),
      'to production',
      h('span', { color: fill('var(--orange)') }, '.'),
    ),
  ],
})
for (const study of caseStudies) {
  const story = getStory(study.slug)
  const long = story.beats.length > 0
  await render(study.slug, {
    story,
    end: story.end,
    title: study.title,
    size: !long ? 84 : study.title.length > 36 ? 51 : 62, // a long one has to clear the drawing below it
    lines: long ? [] : study.outcomes.map((o) => `${o.value} ${o.label}`.replace(' → ', ' to ')), // the font has no arrow
  })
}
