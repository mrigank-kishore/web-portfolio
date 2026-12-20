'use client'

// "Ask my work": a question box answered by the Worker in worker/, from this site's content only.
// Every answer links the pages it came from. Earlier questions are sent along so follow-ups work.

import { useRef, useState } from 'react'
import { ArrowUp, Loader2 } from 'lucide-react'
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
const suggestions = [
  'How was the cloud bill cut by up to 80%?',
  'What has Mrigank built with RAG?',
  'What did the edge-AI MVPs do?',
]

// Turns [1] markers into links to the source.
function AnswerText({ answer, sources }: Pick<Exchange, 'answer' | 'sources'>) {
  return (
    <p className="whitespace-pre-line text-lg leading-relaxed text-[var(--text-primary)]">
      {answer.split(/(\[\d+\])/).map((part, i) => {
        const source = sources.find((item) => part === `[${item.n}]`)
        return source ? (
          <a key={i} href={source.url} className="link align-super text-xs font-semibold" aria-label={`Source: ${source.title}`}>
            {source.n}
          </a>
        ) : (
          part
        )
      })}
    </p>
  )
}

export default function AskMyWork({ endpoint }: { endpoint: string }) {
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [exchanges, setExchanges] = useState<Exchange[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  const ask = async (text: string) => {
    const question = text.trim()
    if (!question || pending) return
    setPending(question)
    setDraft('')

    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    let exchange: Exchange
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, previous: exchanges.filter((item) => !item.failed).slice(-3).map((item) => item.question) }),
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
    inputRef.current?.focus({ preventScroll: true })
  }

  return (
    <section id="ask" data-bp="<AskMyWork /> · client component + Cloudflare Worker" className="section">
      <div className="card md:p-10">
        <p className="eyebrow">Ask my work</p>
        <h2 className="section-title">Have a question? Ask it here</h2>
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mb-6">
          An AI assistant that answers only from this site and links the pages it used.
        </p>

        <div aria-live="polite" aria-busy={Boolean(pending)} className="space-y-6">
          {exchanges.map((item, i) => (
            <div key={i} className="border-l-2 border-[var(--border)] pl-5">
              <p className="mb-2 font-semibold text-[var(--text-secondary)] break-words">{item.question}</p>
              <AnswerText answer={item.answer} sources={item.sources} />
              {item.sources.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Sources">
                  {item.sources.map((source) => (
                    <li key={source.n}>
                      <a href={source.url} className="tag hover:border-[var(--accent)] hover:text-[var(--accent)]">
                        {source.n}. {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {pending && (
            <div className="border-l-2 border-[var(--accent)] pl-5">
              <p className="mb-2 font-semibold text-[var(--text-secondary)] break-words">{pending}</p>
              <p className="flex items-center gap-2 text-[var(--text-muted)]">
                <Loader2 size={18} aria-hidden="true" className="animate-spin" />
                Checking the site…
              </p>
            </div>
          )}
        </div>

        <form
          className={`flex gap-2 ${exchanges.length || pending ? 'mt-8' : ''}`}
          onSubmit={(event) => {
            event.preventDefault()
            ask(draft)
          }}
        >
          <label htmlFor="ask-input" className="sr-only">
            Your question about Mrigank’s work
          </label>
          <input
            ref={inputRef}
            id="ask-input"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={MAX_LENGTH}
            autoComplete="off"
            placeholder="Ask about a project, skill or result"
            className="min-w-0 flex-1 rounded-lg border border-[var(--text-muted)] bg-[var(--bg-primary)] px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
          />
          <button
            type="submit"
            disabled={!draft.trim() || Boolean(pending)}
            data-goatcounter-click="ask-submit"
            className="btn-primary !px-4 disabled:opacity-50"
          >
            <ArrowUp size={20} aria-hidden="true" />
            <span className="sr-only">Ask</span>
          </button>
        </form>

        {exchanges.length === 0 && !pending && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Example questions">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => ask(suggestion)}
                  data-goatcounter-click="ask-suggestion"
                  className="tag text-left hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="mt-6 text-sm text-[var(--text-muted)]">
          AI can get things wrong, so check the linked pages. Questions are processed by Cloudflare and not saved by this site. For anything
          else, <a href={`mailto:${profile.email}`} className="link">email me</a>.
        </p>
      </div>
    </section>
  )
}
