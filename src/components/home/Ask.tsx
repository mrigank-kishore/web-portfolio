'use client'

// "Ask my work": a real assistant, answered by the Worker in worker/ from this site's content only.
// Every answer links the pages it came from. Earlier questions are sent along, so follow-ups work.

import { useState } from 'react'
import { profile } from '@/data/profile'

interface AnswerSource {
  n: number
  title: string
  url: string
}

interface Exchange {
  question: string
  answer: string
  sources: AnswerSource[]
  failed?: boolean
}

const MAX_LENGTH = 300
const TIMEOUT_MS = 30000
const suggestions = ['Has Mrigank led teams?', 'Does Mrigank know Kafka?', 'What has Mrigank built with RAG?']

// Shown, and labelled as an example, until the visitor asks something. Keep it true to the case study it links.
const example: Exchange = {
  question: 'How fast is the data platform?',
  answer: 'It cut the time for business-critical data to reach analytics from around 4 hours to 5–\u206010 minutes.[1]',
  sources: [{ n: 1, title: 'Real-time data platform', url: '/work/real-time-data-platform/' }],
}

// Turns [1] markers into links to the source.
function AnswerText({ answer, sources }: Pick<Exchange, 'answer' | 'sources'>) {
  return (
    <p>
      {answer.split(/(\[\d+\])/).map((part, i) => {
        const source = sources.find((item) => part === `[${item.n}]`)
        return source ? (
          <sup key={i}>
            <a href={source.url} aria-label={`Source: ${source.title}`}>
              {source.n}
            </a>
          </sup>
        ) : (
          part
        )
      })}
    </p>
  )
}

function Conversation({ question, answer, sources }: Exchange) {
  return (
    <>
      <p className="question">{question}</p>
      <div className="answer">
        <AnswerText answer={answer} sources={sources} />
        {sources.length > 0 && (
          <p className="from">
            From:{' '}
            {sources.map((source, i) => (
              <span key={source.n}>
                {i > 0 && ', '}
                <a href={source.url}>
                  {source.n}. {source.title}
                </a>
              </span>
            ))}
          </p>
        )}
      </div>
    </>
  )
}

export default function Ask({ endpoint }: { endpoint: string }) {
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [exchanges, setExchanges] = useState<Exchange[]>([])

  const ask = async (text: string) => {
    const question = text.trim()
    if (!question || pending) return
    setPending(question)
    setDraft('')

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    const previous = exchanges.filter((item) => !item.failed).slice(-3).map((item) => item.question)
    let exchange: Exchange
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, previous }),
        signal: controller.signal,
      })
      const data = await response.json()
      exchange = response.ok
        ? { question, answer: data.answer, sources: data.sources }
        : { question, answer: data.error, sources: [], failed: true }
    } catch {
      exchange = { question, answer: 'The assistant couldn’t be reached. Please try again in a moment.', sources: [], failed: true }
    } finally {
      clearTimeout(timer)
    }
    setExchanges((items) => [...items, exchange])
    setPending('')
  }

  const started = exchanges.length > 0 || Boolean(pending)

  return (
    <section id="ask" data-bp="<Ask /> · client component + Cloudflare Worker" className="plain">
      <div className="pad ask">
        <div>
          <h2>Ask my work</h2>
          <p className="soft">
            An AI assistant I built. It answers only from this site and links the pages it used. It can get things wrong, so check the
            links.
          </p>
          <ul className="suggestions" aria-label="Example questions">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button type="button" onClick={() => ask(suggestion)} disabled={Boolean(pending)} data-goatcounter-click="ask-suggestion">
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="talk">
          {!started && (
            <>
              <p className="soft">For example:</p>
              <Conversation {...example} />
            </>
          )}
          <div className="exchanges" aria-live="polite" aria-busy={Boolean(pending)}>
            {exchanges.map((item, i) => (
              <Conversation key={i} {...item} />
            ))}
            {pending && (
              <>
                <p className="question">{pending}</p>
                <p className="answer waiting">Checking the site…</p>
              </>
            )}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              ask(draft)
            }}
          >
            <label htmlFor="ask-input" className="sr-only">
              Your question about Mrigank’s work
            </label>
            <input
              id="ask-input"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={MAX_LENGTH}
              autoComplete="off"
              placeholder="Ask about a project, skill or result"
            />
            <button type="submit" className="btn btn-main" disabled={!draft.trim() || Boolean(pending)} data-goatcounter-click="ask-submit">
              Ask
            </button>
          </form>
          <p className="soft small-print">
            Questions are processed by Cloudflare and not saved by this site. For anything else,{' '}
            <a href={`mailto:${profile.email}`}>email me</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
