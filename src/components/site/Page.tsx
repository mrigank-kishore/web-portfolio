import type { ReactNode } from 'react'
import { Anek_Latin } from 'next/font/google'
import { site } from '@/data/site'
import AskMig from '../mig/AskMig'
import Closing from './Closing'
import Header from './Header'
import './site.css'

const anek = Anek_Latin({ subsets: ['latin'], display: 'swap' })

// What every page shares: the look, the top bar, the closing section with the ways to get in touch, and the assistant.
export default function Page({ children }: { children: ReactNode }) {
  return (
    <div className={`site ${anek.className}`}>
      <Header />
      <main id="main">
        {children}
        <Closing />
      </main>
      {site.assistant.url && <AskMig endpoint={site.assistant.url} />}
    </div>
  )
}
