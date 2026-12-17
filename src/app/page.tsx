import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import WhatIDo from '@/components/WhatIDo'
import Work from '@/components/Work'
import Labs from '@/components/Labs'
import Writing from '@/components/Writing'
import About from '@/components/About'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main" className="min-h-screen">
        <Hero />
        <Work />
        <WhatIDo />
        <Labs />
        <Writing />
        <About />
        <Contact />
      </main>
    </>
  )
}
