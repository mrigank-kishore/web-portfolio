import { site } from '@/data/site'
import Page from '../site/Page'
import StoryPlayer from '../story/StoryPlayer'
import { Symbols } from '../story/drawings/kit'
import About from './About'
import Ask from './Ask'
import Opening from './Opening'
import Quotes from './Quotes'
import Work from './Work'
import './home.css'

// One orange line runs through the page, from an idea to something running in production.
// Every system is told as a story that turns on one decision, and its drawing plays along that line.
export default function HomePage() {
  return (
    <Page>
      <Symbols />
      <Opening />
      <Work />
      {site.assistant.url && <Ask endpoint={site.assistant.url} />}
      <Quotes />
      <About />
      <StoryPlayer />
    </Page>
  )
}
