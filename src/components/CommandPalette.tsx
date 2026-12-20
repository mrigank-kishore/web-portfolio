'use client'

// Ctrl/⌘ + K command palette: jump to sections and case studies, copy the email, switch theme,
// or toggle blueprint mode. Also opened by any element that dispatches the 'palette:open' event.

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { profile } from '@/data/profile'
import { caseStudies } from '@/data/case-studies'
import { site } from '@/data/site'
import { openMig } from './mig/open'

interface Command {
  id: string
  label: string
  group: string
  run: () => void
}

export const openPalette = () => window.dispatchEvent(new Event('palette:open'))

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [notice, setNotice] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const { resolvedTheme, setTheme } = useTheme()

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setActive(0)
  }, [])

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      close()
      window.location.href = href
    }
    const external = (href: string) => () => {
      close()
      window.open(href, '_blank', 'noopener,noreferrer')
    }
    return [
      ...(site.assistant.url
        ? [
            {
              id: 'ask',
              label: 'Ask Mig about my work',
              group: 'Assistant',
              run: () => {
                close()
                openMig()
              },
            },
          ]
        : []),
      ...[
        ['Work', '/#work'],
        ['What I do', '/resume/#what-i-do'],
        ['Open source and labs', '/#labs'],
        ['Writing', '/#writing'],
        ['About', '/#about'],
        ['Contact', '/#contact'],
        ['Resume', '/resume/'],
      ].map(([label, href]) => ({ id: `go-${href}`, label, group: 'Go to', run: go(href) })),
      ...caseStudies.map((study) => ({
        id: `case-${study.slug}`,
        label: study.title,
        group: 'Case studies',
        run: go(`/work/${study.slug}/`),
      })),
      {
        id: 'copy-email',
        label: `Copy email (${profile.email})`,
        group: 'Actions',
        run: () => {
          navigator.clipboard?.writeText(profile.email).then(
            () => setNotice('Email copied'),
            () => setNotice(profile.email),
          )
          close()
        },
      },
      {
        id: 'theme',
        label: `Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`,
        group: 'Actions',
        run: () => {
          setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
          close()
        },
      },
      {
        id: 'blueprint',
        label: 'Toggle blueprint mode',
        group: 'Actions',
        run: () => {
          window.dispatchEvent(new Event('blueprint:toggle'))
          close()
        },
      },
      { id: 'linkedin', label: 'Open LinkedIn', group: 'Elsewhere', run: external(profile.linkedin) },
      { id: 'github', label: 'Open GitHub', group: 'Elsewhere', run: external(profile.github) },
      { id: 'medium', label: 'Open Medium', group: 'Elsewhere', run: external(profile.medium) },
    ]
  }, [close, resolvedTheme, setTheme])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(q)) : commands
  }, [commands, query])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setOpen((value) => !value)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('palette:open', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('palette:open', onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2000)
    return () => clearTimeout(timer)
  }, [notice])

  const onInputKey = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') close()
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    }
    if (event.key === 'Enter') results[active]?.run()
  }

  return (
    <>
      {notice && (
        <p role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[70] rounded-lg bg-[var(--text-primary)] px-4 py-2 text-sm text-[var(--bg-primary)]">
          {notice}
        </p>
      )}
      {open && (
        <div className="fixed inset-0 z-[60] bg-black/50 px-4 pt-[15vh]" onMouseDown={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setActive(0)
              }}
              onKeyDown={onInputKey}
              placeholder="Jump to a case study, copy email…"
              aria-label="Search commands"
              aria-controls="palette-results"
              aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
              className="w-full border-b border-[var(--border)] bg-transparent px-4 py-4 text-base text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
            />
            <ul id="palette-results" role="listbox" className="max-h-80 overflow-y-auto p-2">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-[var(--text-muted)]">No matches</li>}
              {results.map((command, index) => (
                <li
                  key={command.id}
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={command.run}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm ${
                    index === active ? 'bg-[var(--accent-soft)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  <span>{command.label}</span>
                  <span className="shrink-0 text-xs text-[var(--text-muted)]">{command.group}</span>
                </li>
              ))}
            </ul>
            <p className="border-t border-[var(--border)] px-4 py-2 text-xs text-[var(--text-muted)]">
              ↑↓ to move · Enter to open · Esc to close
            </p>
          </div>
        </div>
      )}
    </>
  )
}
