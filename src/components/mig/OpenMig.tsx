'use client'

import type { ReactNode } from 'react'
import { openMig } from './open'

/** A button that opens the chat and, if there is a question, asks it. */
export default function OpenMig({ question, className, children }: { question?: string; className?: string; children: ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openMig(question)}>
      {children}
    </button>
  )
}
