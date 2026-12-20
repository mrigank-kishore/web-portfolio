// Plays a project's story again when something outside the drawing asks for it, such as an answer in the chat.

export const REPLAY = 'story:replay'

/** At the end of a case study's address, it goes straight to the drawing and plays it. */
export const PLAY = '#play'

/** Where a project's story is on this page. Only the home page and the project's own case study have it. */
export const findStory = (slug: string) => document.getElementById(`work-${slug}`)

export function replay(story: HTMLElement) {
  story.dispatchEvent(new Event(REPLAY))
  story.querySelector('.stage')?.scrollIntoView({ block: 'center' })
  // The keyboard carries on from here. Not on the slider itself, which would end the story at once.
  story.tabIndex = -1
  story.focus({ preventScroll: true })
}
