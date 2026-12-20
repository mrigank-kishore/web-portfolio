'use client'

// Mig, the site's assistant: a real one, answered by the Worker in worker/ from this site's content only.
// Every answer links the pages it came from. Earlier questions and the page's address are sent along, so that
// follow-ups and questions about "this project" work.
// The conversation is kept in the visitor's own browser, for as long as the tab is open.

import { useCallback, useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { profile } from '@/data/profile'
import type { Visit } from './AskMig'
import Conversation, { type Exchange } from './Conversation'
import Logo from './Logo'
import ShowStory from './ShowStory'
import { count, isPhone, tab } from './open'
import { suggestionsFor } from './suggestions'

const SAVED = 'mig-chat'
const MAX_LENGTH = 300
const TIMEOUT_MS = 30000

const restore = (): Exchange[] => {
  try {
    return JSON.parse(tab.get(SAVED) ?? '[]')
  } catch {
    return []
  }
}

interface Props {
  endpoint: string
  open: boolean
  visit: Visit
  /** Closes it, and puts the focus back where it was. */
  onClose: () => void
  /** Closes it because the visitor is going somewhere else. */
  onHide: () => void
}

export default function Chat({ endpoint, open, visit, onClose, onHide }: Props) {
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState('')
  const [exchanges, setExchanges] = useState<Exchange[]>(restore)
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const talk = useRef<HTMLDivElement>(null)
  const answered = useRef<Visit>()
  const reply = useRef<AbortController>()

  const ask = useCallback(
    async (text: string) => {
      const question = text.trim()
      if (!question || reply.current) return
      count('ask-submit')
      setPending(question)
      setDraft('')

      const controller = (reply.current = new AbortController())
      const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
      const previous = exchanges.filter((item) => !item.failed).slice(-3).map((item) => item.question)
      let exchange: Exchange
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, previous, page: window.location.pathname }),
          signal: controller.signal,
        })
        const data = await response.json()
        exchange = response.ok
          ? { question, answer: data.answer, sources: data.sources }
          : { question, answer: data.error, sources: [], failed: true }
      } catch {
        exchange = { question, answer: 'The assistant couldn’t be reached. Please try again in a moment.', sources: [], failed: true }
      }
      clearTimeout(timer)
      if (reply.current !== controller) return // the chat was cleared in the meantime
      reply.current = undefined
      const after = [...exchanges, exchange]
      tab.set(SAVED, JSON.stringify(after))
      setExchanges(after)
      setPending('')
    },
    [endpoint, exchanges],
  )

  const clear = () => {
    reply.current?.abort()
    reply.current = undefined
    tab.set(SAVED, null)
    setExchanges([])
    setPending('')
    input.current?.focus()
  }

  // A window beside the page on a wide screen. On a phone it takes over the whole screen.
  useEffect(() => {
    const el = dialog.current
    if (!open || !el) return
    const { visualViewport } = window
    // Keeps the question box above the on-screen keyboard.
    const fit = () => {
      el.style.setProperty('--seen', `${visualViewport!.height}px`)
      el.style.setProperty('--from', `${visualViewport!.offsetTop}px`)
    }
    if (isPhone()) {
      el.showModal()
      if (visualViewport) {
        fit()
        visualViewport.addEventListener('resize', fit)
        visualViewport.addEventListener('scroll', fit)
      }
    } else el.setAttribute('open', '') // unlike show(), this doesn't move the focus
    return () => {
      el.close()
      visualViewport?.removeEventListener('resize', fit)
      visualViewport?.removeEventListener('scroll', fit)
    }
  }, [open])

  useEffect(() => {
    if (answered.current === visit) return
    answered.current = visit
    if (visit.byHand && !isPhone()) input.current?.focus({ preventScroll: true })
    if (visit.question) void ask(visit.question)
  }, [visit, ask])

  // Starts at the latest question, so a long answer is read from its beginning.
  useEffect(() => {
    const questions = talk.current?.querySelectorAll<HTMLElement>('.question')
    const latest = questions?.[questions.length - 1]
    if (open && latest) talk.current!.scrollTop = latest.offsetTop - 16
  }, [open, exchanges, pending])

  return (
    <dialog
      ref={dialog}
      className="mig no-print"
      aria-label="Ask Mig"
      onCancel={onClose}
      onKeyDown={(event) => event.key === 'Escape' && onClose()}
    >
      <header>
        <Logo />
        <p>
          <b>Mig</b>
          AI assistant for Mrigank’s work
        </p>
        {exchanges.length > 0 && (
          <button type="button" onClick={clear}>
            Clear
          </button>
        )}
        <button type="button" onClick={onClose} aria-label="Close the chat">
          <X size={24} aria-hidden="true" />
        </button>
      </header>

      <div
        ref={talk}
        className="talk"
        role="log"
        aria-busy={Boolean(pending)}
        onClick={(event) => isPhone() && (event.target as Element).closest('a') && onHide()}
      >
        <p>
          Ask about a project, a skill or a result. I answer only from this site, and link the pages I used. I can get things
          wrong, so check the links.
        </p>
        {exchanges.map((item, i) => (
          <Conversation key={i} {...item}>
            <ShowStory sources={item.sources} onHide={onHide} />
          </Conversation>
        ))}
        {pending && (
          <>
            <p className="question">{pending}</p>
            <p className="answer waiting">Checking the site…</p>
          </>
        )}
        {exchanges.length === 0 && !pending && (
          <ul className="suggestions" aria-label="Example questions">
            {suggestionsFor(window.location.pathname).map((suggestion) => (
              <li key={suggestion}>
                <button type="button" onClick={() => ask(suggestion)}>
                  {suggestion}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault()
          void ask(draft)
        }}
      >
        <div>
          <input
            ref={input}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={MAX_LENGTH}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Ask about Mrigank’s work"
            aria-label="Your question about Mrigank’s work"
          />
          <button type="submit" className="btn btn-main" disabled={!draft.trim() || Boolean(pending)}>
            Ask
          </button>
        </div>
        <p>
          Cloudflare processes the questions. The chat stays in your browser until you close this tab. Anything else?{' '}
          <a href={`mailto:${profile.email}`}>Email Mrigank</a>.
        </p>
      </form>
    </dialog>
  )
}
