'use client'

// The button in the corner of every page. The chat behind it is only fetched once somebody wants it.

import { useCallback, useEffect, useRef, useState } from 'react'
import type Chat from './Chat'
import Logo from './Logo'
import { OPEN, count, isPhone, tab } from './open'
import './mig.css'

const WAS_OPEN = 'mig-open'
const ROOM = 100 // how far from the bottom of the window a story's line has to be for the button to show

export interface Visit {
  question?: string
  /** False when the chat only comes back because the page changed: the visitor is reading, not typing. */
  byHand: boolean
}

export default function AskMig({ endpoint }: { endpoint: string }) {
  const [ChatWindow, setChatWindow] = useState<typeof Chat>()
  const [visit, setVisit] = useState<Visit>()
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)
  const [away, setAway] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const opener = useRef<Element | null>(null)

  const load = useCallback(() => import('./Chat').then((chat) => setChatWindow(() => chat.default)), [])

  const show = useCallback(
    (next: Visit) => {
      setVisit(next)
      setOpen(true)
      // A chat that fills a phone's screen would hide the page that was just opened, so there it doesn't come back.
      if (!isPhone()) tab.set(WAS_OPEN, 'yes')
      // This fails when the site has been updated since the page was opened. A reload fetches the new one.
      load().catch(() => (next.byHand ? window.location.reload() : setOpen(false)))
    },
    [load],
  )

  useEffect(() => {
    setReady(true)
    if (tab.get(WAS_OPEN) && !isPhone()) show({ byHand: false })
    const onOpen = (event: Event) => {
      opener.current = document.activeElement
      count('ask-open')
      show({ question: (event as CustomEvent<string | undefined>).detail, byHand: true })
    }
    window.addEventListener(OPEN, onOpen)
    return () => window.removeEventListener(OPEN, onOpen)
  }, [show])

  // The handle of a story ends up in the same corner, so the button makes way for it,
  // and for the opening's list of stories, which on a phone runs under it.
  useEffect(() => {
    const near = new Set<Element>()
    let watched: IntersectionObserver | undefined
    const watch = () => {
      watched?.disconnect()
      near.clear()
      watched = new IntersectionObserver(
        (entries) => {
          for (const { target, isIntersecting } of entries) isIntersecting ? near.add(target) : near.delete(target)
          setAway(near.size > 0)
        },
        { rootMargin: `${Math.min(0, ROOM - window.innerHeight)}px 0px 0px` },
      )
      document.querySelectorAll('.stage .line, .opening .beats').forEach((line) => watched!.observe(line))
    }
    watch()
    window.addEventListener('resize', watch)
    return () => {
      watched?.disconnect()
      window.removeEventListener('resize', watch)
    }
  }, [])

  const hide = useCallback(() => {
    setOpen(false)
    tab.set(WAS_OPEN, null)
  }, [])

  const close = useCallback(() => {
    hide()
    const from = opener.current as HTMLElement | null
    requestAnimationFrame(() => {
      from?.focus({ preventScroll: true })
      if (!from || document.activeElement !== from) button.current?.focus({ preventScroll: true })
    })
  }, [hide])

  if (!ready) return null // without scripts there is nothing to open
  return (
    <>
      <button
        ref={button}
        type="button"
        className={`mig-button no-print${away ? ' away' : ''}`}
        hidden={open}
        onClick={() => window.dispatchEvent(new CustomEvent(OPEN))}
        onPointerEnter={() => void load().catch(() => {})}
      >
        <Logo />
        Ask Mig
      </button>
      {ChatWindow && visit && <ChatWindow endpoint={endpoint} open={open} visit={visit} onClose={close} onHide={hide} />}
    </>
  )
}
