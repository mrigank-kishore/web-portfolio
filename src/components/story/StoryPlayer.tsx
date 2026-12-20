'use client'

// Brings the drawings to life. Everything is already on the page as finished, server-rendered SVG;
// this finds each section with a data-story attribute and runs its scene.

import { useEffect } from 'react'
import { run } from './engine'
import { PLAY, replay } from './replay'
import { scenes } from './scenes'

export default function StoryPlayer() {
  useEffect(() => {
    const stories = Array.from(document.querySelectorAll<HTMLElement>('[data-story]'))
    const stops = stories.map((root) => run(root, scenes[root.dataset.story!]))
    if (window.location.hash === PLAY && stories.length) {
      window.history.replaceState(window.history.state, '', window.location.pathname) // only this once
      replay(stories[0])
    }
    return () => stops.forEach((stop) => stop())
  }, [])

  return null
}
