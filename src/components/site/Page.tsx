import type { ReactNode } from 'react'
import { Anek_Latin } from 'next/font/google'
import Closing from './Closing'
import Header from './Header'
import './site.css'

const anek = Anek_Latin({ subsets: ['latin'], display: 'swap' })

// What every page shares: the look, the top bar, and the closing section with the ways to get in touch.
export default function Page({ children }: { children: ReactNode }) {
  return (
    <div className={`site ${anek.className}`}>
      <Header />
      <main id="main">
        {children}
        <Closing />
      </main>
    </div>
  )
}
