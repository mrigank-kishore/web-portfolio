import { PLAY, findStory, replay } from '../story/replay'
import type { AnswerSource } from './Conversation'
import { count } from './open'

/** Under an answer from a case study: plays that project's drawing, here if this page has it. */
export default function ShowStory({ sources, onHide }: { sources: AnswerSource[]; onHide: () => void }) {
  const study = sources.find(({ url }) => url.startsWith('/work/'))
  if (!study) return null
  const slug = study.url.split('/')[2]
  const story = findStory(slug)

  return (
    <a
      className="show-story"
      href={story ? `#${story.id}` : `${study.url}${PLAY}`}
      onClick={(event) => {
        count('ask-show')
        onHide()
        if (!story) return
        event.preventDefault()
        requestAnimationFrame(() => replay(story)) // once the chat has closed, as on a phone it keeps the page still
      }}
    >
      Show me the drawing<span className="sr-only">: {study.title}</span>
    </a>
  )
}
