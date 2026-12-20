import type { ComponentType } from 'react'
import { shortStories, stories } from '@/data/stories'
import { LongStory, ShortStory } from './StorySection'
import Bill from './drawings/Bill'
import Data from './drawings/Data'
import Paas from './drawings/Paas'
import Rag from './drawings/Rag'
import Road from './drawings/Road'
import Teams from './drawings/Teams'

const drawings: Record<string, ComponentType> = { road: Road, bill: Bill, teams: Teams, data: Data, rag: Rag, paas: Paas }

export default function Work() {
  return (
    <div id="work">
      {stories.map((story) => {
        const Drawing = drawings[story.id]
        return (
          <LongStory key={story.id} story={story}>
            <Drawing />
          </LongStory>
        )
      })}
      <section data-bp="<Work /> · server component" className="shorts">
        <div className="pad">
          <h2>Three more, in brief</h2>
          <div className="trio">
            {shortStories.map((story) => {
              const Drawing = drawings[story.id]
              return (
                <ShortStory key={story.id} story={story}>
                  <Drawing />
                </ShortStory>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
