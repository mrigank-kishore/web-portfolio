'use client'

import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Moon, Menu, X } from 'lucide-react'
import { profile } from '@/data/profile'

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Impact', href: '#achievements' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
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
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          <a href="#home" className="font-semibold text-[var(--text-primary)] whitespace-nowrap">
            {profile.name}
          </a>
          <div className="hidden lg:flex space-x-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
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
              className="lg:hidden p-2 rounded-lg text-[var(--text-primary)] hover:bg-[var(--border)]"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-[var(--border)] bg-[var(--bg-primary)]">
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
    </motion.nav>
  )
}
