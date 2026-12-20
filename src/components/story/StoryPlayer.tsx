'use client'

// Brings the drawings to life. Everything is already on the page as finished, server-rendered SVG;
// this finds each section with a data-story attribute and runs its scene.

import { useEffect } from 'react'
import { run } from './engine'
import { scenes } from './scenes'

export default function StoryPlayer() {
  useEffect(() => {
    const stops = Array.from(document.querySelectorAll<HTMLElement>('[data-story]'), (root) =>
      run(root, scenes[root.dataset.story!]),
    )
    return () => stops.forEach((stop) => stop())
  }, [])

  return null
}
