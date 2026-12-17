// Writes src/data/activity.json: the most recently pushed public GitHub repo
// (excluding this site's own repo) and the build date. Shown as "Last shipped" in the footer.
// Runs before every build and on the weekly scheduled CI build. If GitHub can't be reached,
// the existing file is kept and only the build date is updated.

import { readFile, writeFile } from 'node:fs/promises'

const USER = 'mrigank-kishore'
const SELF = 'web-portfolio'
const OUT = new URL('../src/data/activity.json', import.meta.url)

let activity = { github: null, builtAt: '' }
try {
  activity = JSON.parse(await readFile(OUT, 'utf8'))
} catch {
  // first run
}

try {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-build' }
  // In CI, GITHUB_TOKEN raises the rate limit; locally the anonymous limit is plenty.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const response = await fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=10`, {
    headers,
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const repos = await response.json()
  const latest = repos.find((repo) => repo.name !== SELF && !repo.fork && !repo.private)
  if (latest) {
    activity.github = {
      repo: latest.name,
      url: latest.html_url,
      date: latest.pushed_at.slice(0, 10),
    }
  }
} catch (error) {
  console.warn(`activity: could not reach GitHub (${error.message}); keeping saved activity`)
}

activity.builtAt = new Date().toISOString().slice(0, 10)
await writeFile(OUT, JSON.stringify(activity, null, 2) + '\n')
console.log(`activity: last shipped ${activity.github?.repo ?? 'unknown'} (${activity.github?.date ?? '-'}); built ${activity.builtAt}`)
