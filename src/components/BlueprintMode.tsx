'use client'

// Easter egg: the Konami code (↑ ↑ ↓ ↓ ← → ← → B A) switches the site into "blueprint mode",
// showing how the page is built: grid paper, outlined sections, and component labels taken from
// each section's data-bp attribute. Esc, the code again, or the command palette turns it off.

import { useEffect, useState } from 'react'

const CODE = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a']

export default function BlueprintMode() {
  const [on, setOn] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('blueprint', on)
  }, [on])

  useEffect(() => {
    let progress = 0
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      if (key === 'escape') setOn(false)
      progress = key === CODE[progress] ? progress + 1 : key === CODE[0] ? 1 : 0
      if (progress === CODE.length) {
        progress = 0
        setOn((value) => !value)
      }
    }
    const onToggle = () => setOn((value) => !value)
    window.addEventListener('keydown', onKey)
    window.addEventListener('blueprint:toggle', onToggle)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('blueprint:toggle', onToggle)
    }
  }, [])

  if (!on) return null
  return (
    <div role="status" className="fixed bottom-4 right-4 z-[55] rounded-lg border border-[var(--accent)] bg-[var(--surface)] px-4 py-3 font-mono text-xs text-[var(--text-primary)] shadow-lg">
      Blueprint mode: how this page is built.{' '}
      <button type="button" className="link" onClick={() => setOn(false)}>
        Exit (Esc)
      </button>
    </div>
  )
}
