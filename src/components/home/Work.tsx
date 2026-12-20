import { shortStories, stories } from '@/data/stories'
import { LongStory, ShortStory } from './StorySection'

export default function Work() {
  return (
    <div id="work">
      {stories.map((story) => (
        <LongStory key={story.id} story={story} />
      ))}
      <section data-bp="<Work /> · server component" className="shorts">
        <div className="pad">
          <h2>Three more, in brief</h2>
          <div className="trio">
            {shortStories.map((story) => (
              <ShortStory key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
