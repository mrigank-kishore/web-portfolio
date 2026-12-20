import type { ComponentType } from 'react'
import type { Story } from '@/data/stories'
import Stage from './Stage'
import Bill from './drawings/Bill'
import Data from './drawings/Data'
import Paas from './drawings/Paas'
import Rag from './drawings/Rag'
import Road from './drawings/Road'
import Teams from './drawings/Teams'

const drawings: Record<string, ComponentType> = { road: Road, bill: Bill, teams: Teams, data: Data, rag: Rag, paas: Paas }

/** A story's drawing, standing on its line. */
export default function StoryDrawing({ story }: { story: Story }) {
  const Drawing = drawings[story.id]
  return (
    <Stage slider={story.slider} end={story.end}>
      <Drawing />
    </Stage>
  )
}

/** The captions along a long story's line. Pressing one moves the story there. */
export function Captions({ story }: { story: Story }) {
  return (
    <div className="below">
      <div className="pad">
        <ol className="beats">
          {story.beats.map((beat) => (
            <li key={beat.at} data-at={beat.at} data-until={beat.until}>
              <button type="button" className={beat.step ? 'numbered' : undefined}>
                {beat.step && <b>{beat.step}</b>}
                <span data-text>{beat.text}</span>
              </button>
            </li>
          ))}
        </ol>
        {story.note && <p className="note">{story.note}</p>}
      </div>
    </div>
  )
}
