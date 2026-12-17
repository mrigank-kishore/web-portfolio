// Pulls published articles from the Medium RSS feed into src/data/medium-feed.json.
// Runs before every build (npm "prebuild") and on the weekly scheduled CI build,
// so new posts appear on the site without editing code.
//
// Medium's feed only returns the latest posts, so results are merged with the
// existing file: older articles are kept. If the fetch fails (offline, Medium down),
// the existing file is left as it is and the build carries on.

import { readFile, writeFile } from 'node:fs/promises'

const FEED = 'https://medium.com/feed/@mrigank.online'
const OUT = new URL('../src/data/medium-feed.json', import.meta.url)

const decode = (text) =>
  text
    .replace(/^<!\[CDATA\[|\]\]>$/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim()

const field = (item, tag) => {
  const match = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))
  return match ? decode(match[1]) : ''
}

let existing = []
try {
  existing = JSON.parse(await readFile(OUT, 'utf8'))
} catch {
  // first run: no file yet
}

let fetched = []
try {
  const response = await fetch(FEED, { signal: AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const xml = await response.text()
  fetched = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, item]) => ({
    title: field(item, 'title'),
    // Drop Medium's tracking query string so links are clean and stable.
    url: field(item, 'link').split('?')[0],
    date: new Date(field(item, 'pubDate')).toISOString().slice(0, 10),
  }))
} catch (error) {
  console.warn(`writing: could not fetch the Medium feed (${error.message}); keeping ${existing.length} saved articles`)
}

const byUrl = new Map(existing.map((article) => [article.url, article]))
for (const article of fetched) byUrl.set(article.url, article)
const articles = [...byUrl.values()].sort((a, b) => b.date.localeCompare(a.date))

await writeFile(OUT, JSON.stringify(articles, null, 2) + '\n')
console.log(`writing: ${articles.length} articles in src/data/medium-feed.json (${fetched.length} from the feed)`)
