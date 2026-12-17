'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon, Menu, X, Search } from 'lucide-react'
import { profile } from '@/data/profile'
import Monogram from '@/components/Monogram'
import CommandPalette, { openPalette } from '@/components/CommandPalette'
import BlueprintMode from '@/components/BlueprintMode'

const navItems = [
  { name: 'Work', href: '/#work' },
  { name: 'What I do', href: '/#what-i-do' },
  { name: 'Writing', href: '/#writing' },
  { name: 'About', href: '/#about' },
  { name: 'Contact', href: '/#contact' },
]

export default function Navigation() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // The theme is only known in the browser; render the toggle after mount to avoid a hydration mismatch.
  useEffect(() => setMounted(true), [])

  const isDark = mounted && resolvedTheme === 'dark'
  const nextLabel = isDark ? 'Light' : 'Dark'

  return (
    <>
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-primary)] border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          <a
            href="/"
            aria-label={profile.name}
            className="flex items-center gap-2 font-display text-lg font-semibold text-[var(--text-primary)] whitespace-nowrap"
          >
            <Monogram />
            {/* Phones show only the monogram, so the search, theme and menu buttons fit. */}
            <span className="hidden sm:inline">{profile.name}</span>
          </a>
          <div className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              aria-label="Open command palette"
              className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Search size={16} aria-hidden="true" />
              <kbd className="hidden lg:inline font-mono text-xs">Ctrl K</kbd>
            </button>
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label={mounted ? `Switch to ${nextLabel.toLowerCase()} theme` : 'Switch theme'}
              className="px-3 py-2 rounded-lg transition-colors font-medium flex items-center gap-2 bg-[var(--border)] text-[var(--text-primary)] hover:opacity-80"
            >
              {mounted ? (
                <>
                  {isDark ? <Sun size={18} /> : <Moon size={18} />}
                  <span className="hidden sm:inline">{nextLabel}</span>
                </>
              ) : (
                <span className="inline-block w-[18px] h-[18px]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="md:hidden p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--border)]"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-[var(--border)] bg-[var(--bg-primary)]">
          <div className="px-4 py-2 flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-[var(--text-primary)] hover:text-[var(--accent)] font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
    <CommandPalette />
    <BlueprintMode />
    </>
  )
}
