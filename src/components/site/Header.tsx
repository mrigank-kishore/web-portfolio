'use client'

import { useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Search, Sun } from 'lucide-react'
import BlueprintMode from '@/components/BlueprintMode'
import CommandPalette, { openPalette } from '@/components/CommandPalette'
import { profile } from '@/data/profile'
import { menu } from '@/data/site'
import { openMig } from '../mig/open'

export default function Header() {
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="top-bar" onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}>
        <div className="pad">
          <a href="/#top" className="name">
            {profile.name}
          </a>
          <nav id="main-menu" aria-label="Main" className={open ? 'open' : undefined}>
            {menu.map(({ name, href }) => (
              <a
                key={name}
                href={href}
                onClick={(event) => {
                  setOpen(false)
                  if (name !== 'Ask') return
                  event.preventDefault() // the link is for when scripts are off
                  openMig()
                }}
              >
                {name}
              </a>
            ))}
          </nav>
          <div className="tools no-print">
            <button type="button" onClick={openPalette} aria-label="Search this site" title="Search (Ctrl K)" className="wide-only">
              <Search size={20} aria-hidden="true" />
            </button>
            {/* Both icons are rendered and the theme picks one, so there is nothing to wait for. */}
            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              aria-label="Switch between light and dark"
            >
              <Moon size={20} aria-hidden="true" className="dark:hidden" />
              <Sun size={20} aria-hidden="true" className="hidden dark:block" />
            </button>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-menu" className="menu-button">
              Menu
            </button>
          </div>
        </div>
      </header>
      <CommandPalette />
      <BlueprintMode />
    </>
  )
}
