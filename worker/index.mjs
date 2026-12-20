// "Ask my work": answers questions about the portfolio, using only the site's own content.
// POST { question, previous?: string[], page?: string } -> { answer, sources: [{ n, title, url }] }
//
// Guards: allowed origins, size limits, rate limits, answers must cite a real source, and every
// number in an answer must appear on the site. Questions are not logged or stored.

import { NOT_FOUND, buildMessages, checkAnswer } from './answer.mjs'

const MAX_QUESTION = 300
const MAX_PREVIOUS = 3
const MAX_BODY = 4000

const json = (body, status, headers) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
  })

const clean = (value) =>
  typeof value === 'string' ? value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim() : ''

async function loadSources(env) {
  const response = await fetch(`${env.SITE_URL}/assistant.json`, { cf: { cacheTtl: 600, cacheEverything: true } })
  if (!response.ok) throw new Error(`sources: HTTP ${response.status}`)
  const { sources } = await response.json()
  if (!Array.isArray(sources) || sources.length === 0) throw new Error('sources: empty')
  return sources
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') ?? ''
    if (!env.ALLOWED_ORIGINS.split(',').includes(origin)) return json({ error: 'Not allowed.' }, 403)

    const cors = { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' }
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: { ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' },
      })
    }
    if (request.method !== 'POST') return json({ error: 'Use POST.' }, 405, { ...cors, Allow: 'POST' })

    // Rate limits come first, so rejected requests cost nothing. The IP is only used as a counter key.
    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown'
    const perVisitor = await env.VISITOR_LIMIT.limit({ key: ip })
    const overall = perVisitor.success ? await env.TOTAL_LIMIT.limit({ key: 'all' }) : perVisitor
    if (!overall.success) return json({ error: 'Too many questions at once. Please try again in a minute.' }, 429, { ...cors, 'Retry-After': '60' })

    let question
    let previous
    let page
    try {
      const body = await request.text()
      if (body.length > MAX_BODY) return json({ error: 'That question is too long.' }, 413, cors)
      const data = JSON.parse(body)
      question = clean(data?.question)
      previous = (Array.isArray(data?.previous) ? data.previous : []).map(clean).filter(Boolean).slice(-MAX_PREVIOUS).map((q) => q.slice(0, MAX_QUESTION))
      page = data?.page
    } catch {
      return json({ error: 'Please send a question.' }, 400, cors)
    }
    if (!question) return json({ error: 'Please type a question.' }, 400, cors)
    if (question.length > MAX_QUESTION) return json({ error: `Please keep it under ${MAX_QUESTION} characters.` }, 400, cors)

    try {
      const sources = await loadSources(env)
      const result = await env.AI.run(env.MODEL, {
        messages: buildMessages(sources, question, previous, page),
        max_tokens: 500,
        temperature: 0.1,
        // Otherwise the model spends the whole reply on hidden reasoning and never answers.
        chat_template_kwargs: { enable_thinking: false },
      })
      const choice = result?.choices?.[0]
      const raw = result?.response ?? choice?.message?.content
      // An empty or cut-off reply is a fault, not "the site doesn't say".
      if (!raw || choice?.finish_reason === 'length') throw new Error(`no complete reply (${choice?.finish_reason ?? 'empty'})`)
      return json(checkAnswer(raw, sources) ?? { answer: NOT_FOUND, sources: [] }, 200, cors)
    } catch (error) {
      // Includes the daily free allowance running out. The question itself is never logged.
      console.error('ask failed:', error?.message)
      return json({ error: 'The assistant is unavailable right now. The case studies have the full story.' }, 503, cors)
    }
  },
}
