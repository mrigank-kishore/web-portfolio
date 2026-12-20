import type { ReactNode } from 'react'
import './story.css'

// The frame around every drawing: the line it stands on, and the handle that moves along the line.
// The handle is a real range input, so it can be dragged, focused and moved with the arrow keys.
export default function Stage({ slider, end, children }: { slider: string; end: string; children: ReactNode }) {
  return (
    <div className="stage">
      <div className="view">{children}</div>
      <div className="line">
        <input type="range" min={0} max={1000} step="any" defaultValue={1000} autoComplete="off" aria-label={slider} aria-valuetext={end} />
        <span className="handle" aria-hidden="true">
          {end}
        </span>
      </div>
    </div>
  )
}
