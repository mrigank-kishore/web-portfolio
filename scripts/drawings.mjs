// The site's own drawings as plain SVG, for the social preview images (generate-og.mjs).
// It runs the real components and reads the real style sheets, so a preview always shows what the page shows.

import { existsSync, readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { fileURLToPath } from 'node:url'
import { inflateSync } from 'node:zlib'
import postcss from 'postcss'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import ts from 'typescript'

const src = new URL('../src/', import.meta.url)

/* ---------- Loading the components: Node can't read .tsx files or the "@/" shortcut by itself ---------- */

registerHooks({
  resolve(specifier, context, next) {
    if (!/^(@|\.{1,2})\//.test(specifier)) return next(specifier, context)
    const url = specifier.startsWith('@/') ? new URL(specifier.slice(2), src) : new URL(specifier, context.parentURL)
    const ending = ['', '.ts', '.tsx'].find((end) => /\.\w+$/.test(url.href + end) && existsSync(new URL(url.href + end)))
    return ending === undefined ? next(specifier, context) : { url: url.href + ending, shortCircuit: true }
  },
  load(url, context, next) {
    if (!url.startsWith(src.href)) return next(url, context)
    const text = readFileSync(new URL(url), 'utf8')
    const source = url.endsWith('.css')
      ? ''
      : url.endsWith('.json')
        ? `export default ${text}`
        : ts.transpileModule(text, { compilerOptions: { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText
    return { format: 'module', source, shortCircuit: true }
  },
})

const { HALF } = await import('../src/components/story/geometry.ts')
const { Symbols } = await import('../src/components/story/drawings/kit.tsx')
const { default: Systems } = await import('../src/components/story/drawings/Systems.tsx')
const { default: StoryDrawing } = await import('../src/components/story/StoryDrawing.tsx')

/* ---------- Colours and styles: the image renderer doesn't know CSS variables, so they're filled in here ---------- */

const read = (path) => postcss.parse(readFileSync(new URL(path, src), 'utf8'))
const storyCss = read('components/story/story.css')
const rules = [...read('components/site/site.css').nodes, ...storyCss.nodes].filter((node) => node.type === 'rule')

/** Fills in the variables in a piece of CSS or SVG, as they are for an element that matches these selectors. */
export function colours(...selectors) {
  const values = {}
  for (const selector of selectors)
    for (const rule of rules)
      if (rule.selectors.includes(selector)) rule.walkDecls(/^--/, ({ prop, value }) => void (values[prop] = value))
  return function fill(text) {
    const filled = text.replace(/var\((--[\w-]+)(?:,\s*((?:[^()]|\([^()]*\))*))?\)/g, (_, name, fallback) => {
      const value = values[name] ?? fallback
      if (value === undefined) throw new Error(`No value for ${name} in ${selectors.join(', ')}`)
      return value
    })
    return filled === text ? text : fill(filled)
  }
}

const PAINT = /^(fill|stroke|stroke-width|stroke-dasharray|stroke-linejoin|opacity|font-size|font-weight|paint-order|text-anchor)$/

// The style rules that paint the drawings. A part's own colour (--solid) becomes a plain fill and stroke.
const paint = storyCss.nodes
  .filter((node) => node.type === 'rule')
  .map((rule) => {
    const selectors = rule.selectors.filter((selector) => /^[\w.\s-]+(:first-child)?$/.test(selector))
    const body = rule.nodes.flatMap(({ prop, value }) =>
      prop === '--solid' ? [`fill:${value}`, `stroke:${value}`] : PAINT.test(prop ?? '') ? [`${prop}:${value}`] : [],
    )
    return selectors.length && body.length ? `${selectors.join(',')}{${body.join(';')}}` : ''
  })
  .join('\n')

/** A finished drawing, its size, where its line ends, and the styles it needs. Without a story, it's the one that opens the home page. */
export function drawing(story, fill) {
  const markup = renderToStaticMarkup(story ? createElement(StoryDrawing, { story }) : createElement(Systems))
  const own = []
  const svg = markup
    .match(/<svg[\s\S]*<\/svg>/)[0]
    .replace(/class="part" style="--solid:([^"]+)"/g, (_, colour) => {
      if (!own.includes(colour)) own.push(colour)
      return `class="part own-${own.indexOf(colour)}"`
    })
    .replace(/ pathLength="1"([^>]*) stroke-dasharray="1"/g, '$1') // a path drawn to its end: the renderer would dash it
  const [, , width, height] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number)
  const styles = paint + own.map((colour, i) => `.on .own-${i}{fill:${colour};stroke:${colour}}`).join('')
  const symbols = renderToStaticMarkup(createElement(Symbols)).match(/<defs>[\s\S]*<\/defs>/)[0]
  return {
    width,
    height,
    end: width - HALF,
    defs: fill(`<style>${styles}</style>${symbols}`),
    place: (x, y, scale) => fill(svg).replace('<svg ', `<svg x="${x}" y="${y}" width="${width * scale}" height="${height * scale}" `),
  }
}

/* ---------- The font: a .woff file is a normal font with each table compressed, and the renderer needs it unpacked ---------- */

export function unpackWoff(path) {
  const woff = readFileSync(typeof path === 'string' ? path : fileURLToPath(path))
  const count = woff.readUInt16BE(12)
  const header = Buffer.alloc(12 + count * 16)
  const power = 2 ** Math.floor(Math.log2(count))
  woff.copy(header, 0, 4, 8)
  header.writeUInt16BE(count, 4)
  header.writeUInt16BE(power * 16, 6)
  header.writeUInt16BE(Math.log2(power), 8)
  header.writeUInt16BE((count - power) * 16, 10)
  const tables = [header]
  let at = header.length
  for (let i = 0; i < count; i++) {
    const entry = 44 + i * 20
    const [offset, packed, size, checksum] = [4, 8, 12, 16].map((skip) => woff.readUInt32BE(entry + skip))
    const data = woff.subarray(offset, offset + packed)
    const table = Buffer.alloc(Math.ceil(size / 4) * 4)
    ;(packed < size ? inflateSync(data) : data).copy(table)
    woff.copy(header, 12 + i * 16, entry, entry + 4)
    header.writeUInt32BE(checksum, 16 + i * 16)
    header.writeUInt32BE(at, 20 + i * 16)
    header.writeUInt32BE(size, 24 + i * 16)
    tables.push(table)
    at += table.length
  }
  return Buffer.concat(tables)
}
