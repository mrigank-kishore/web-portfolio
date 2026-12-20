import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import WhatIDo from '@/components/WhatIDo'
import Work from '@/components/Work'
import AskMyWork from '@/components/AskMyWork'
import Labs from '@/components/Labs'
import Writing from '@/components/Writing'
import About from '@/components/About'
import Contact from '@/components/Contact'
import { profile } from '@/data/profile'
import { site } from '@/data/site'

// Structured data so search engines understand who the site is about.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    description: profile.tagline,
    url: 'https://portfolio.migbuilds.com/',
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
    worksFor: { '@type': 'Organization', name: 'Comviva' },
    sameAs: [profile.linkedin, profile.github, profile.medium],
    knowsAbout: profile.pillars.flatMap((pillar) => pillar.skills),
  },
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <Navigation />
      <main id="main" className="min-h-screen">
        <Hero />
        <Work />
        {site.assistant.url && <AskMyWork endpoint={site.assistant.url} />}
        <WhatIDo />
        <Labs />
        <Writing />
        <About />
        <Contact />
      </main>
    </>
  )
}
