import { Anek_Latin } from 'next/font/google'
import { site } from '@/data/site'
import About from './About'
import Ask from './Ask'
import Closing from './Closing'
import Header from './Header'
import Opening from './Opening'
import Quotes from './Quotes'
import StoryPlayer from './StoryPlayer'
import Work from './Work'
import { Symbols } from './drawings/kit'
import './home.css'

const anek = Anek_Latin({ subsets: ['latin'], display: 'swap' })

// One orange line runs through the page, from an idea to something running in production.
// Every system is told as a story that turns on one decision, and its drawing plays along that line.
export default function HomePage() {
  return (
    <div className={`home ${anek.className}`}>
      <Symbols />
      <Header />
      <main id="main">
        <Opening />
        <Work />
        {site.assistant.url && <Ask endpoint={site.assistant.url} />}
        <Quotes />
        <About />
        <Closing />
      </main>
      <StoryPlayer />
    </div>
  )
}
