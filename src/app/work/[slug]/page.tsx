import type { CSSProperties } from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Navigation from '@/components/Navigation'
import Contact from '@/components/Contact'
import Diagram from '@/components/diagrams/Diagram'
import { caseStudies, getCaseStudy } from '@/data/case-studies'
import { profile } from '@/data/profile'
import { lineColor } from '@/data/metro'

// Static export: every case-study page is generated at build time, and unknown slugs 404.
export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudy(params.slug)
  if (!study) return {}
  const title = `${study.title} | ${profile.name}`
  return {
    title,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}/` },
    openGraph: {
      title,
      description: study.summary,
      type: 'article',
      url: `/work/${study.slug}/`,
      images: [{ url: `/og/${study.slug}.png`, width: 1200, height: 630, alt: study.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: study.summary,
      images: [`/og/${study.slug}.png`],
    },
  }
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-[var(--text-secondary)]">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span aria-hidden="true" className="text-[var(--accent)]">→</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudy(params.slug)
  if (!study) notFound()

  const pillarId = profile.projects.find((project) => project.slug === study.slug)?.pillar
  const pillar = profile.pillars.find((item) => item.id === pillarId)
  const others = caseStudies.filter((other) => other.slug !== study.slug)

  return (
    <>
      <Navigation />
      <main id="main">
        <article className="px-4 sm:px-6 pt-28 pb-12 max-w-4xl mx-auto">
          <a href="/#work" className="link inline-flex items-center gap-1 text-sm mb-8">
            <ArrowLeft size={16} aria-hidden="true" />
            All work
          </a>
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
            Case study
            {pillar && (
              <span className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                <span className="line-swatch" style={{ background: lineColor(pillarId) }} aria-hidden="true" />
                {pillar.title}
              </span>
            )}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold tracking-tight mb-4">{study.title}</h1>
          <p className="text-xl text-[var(--text-secondary)] leading-relaxed mb-3">{study.summary}</p>
          <p className="text-sm text-[var(--text-muted)] mb-10">
            {study.setting} · {study.period}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] mb-14">
            {study.outcomes.map((outcome) => (
              <div key={outcome.label} className="bg-[var(--surface)] p-5">
                <dt className="sr-only">{outcome.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-semibold">{outcome.value}</span>
                  <span className="block text-sm text-[var(--text-muted)] mt-1">{outcome.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          {/* The case study as a route on its own line, ending at the outcome. */}
          <div className="route mb-12 space-y-12" style={{ '--line': lineColor(pillarId) } as CSSProperties}>
          <section className="route-stop">
            <h2 className="font-display text-2xl font-semibold mb-3">Context</h2>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed">{study.context}</p>
          </section>

          <div className="route-stop grid gap-10 md:grid-cols-2">
            <section>
              <h2 className="font-display text-2xl font-semibold mb-3">The problem</h2>
              <List items={study.problem} />
            </section>
            <section>
              <h2 className="font-display text-2xl font-semibold mb-3">My part</h2>
              <List items={study.myPart} />
            </section>
          </div>

          <section className="route-stop">
            <h2 className="font-display text-2xl font-semibold mb-6">Approach and architecture</h2>
            <div className="mb-8">
              <Diagram id={study.diagram} caption={study.diagramCaption} />
            </div>
            <div className="space-y-6">
              {study.approach.map((step) => (
                <div key={step.heading}>
                  <h3 className="text-lg font-semibold mb-1">{step.heading}</h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="route-stop route-stop-end">
            <h2 className="font-display text-2xl font-semibold mb-3">Outcome</h2>
            <List items={study.results} />
          </section>
          </div>

          <section className="mb-12">
            <h2 className="font-display text-2xl font-semibold mb-3">Stack</h2>
            <ul className="flex flex-wrap gap-2">
              {study.stack.map((item) => (
                <li key={item} className="tag">
                  {item}
                </li>
              ))}
            </ul>
            {study.stackNote && <p className="text-sm text-[var(--text-muted)] mt-3">{study.stackNote}</p>}
          </section>

          {study.related && (
            <section className="mb-12">
              <h2 className="font-display text-2xl font-semibold mb-3">Related writing</h2>
              <ul className="space-y-2">
                {study.related.map((item) => (
                  <li key={item.url}>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-start gap-1">
                      {item.label}
                      <ArrowUpRight size={16} aria-hidden="true" className="mt-1 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <nav aria-label="More case studies" className="border-t border-[var(--border)] pt-8">
            <p className="eyebrow">More work</p>
            <ul className="grid gap-4 sm:grid-cols-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <a href={`/work/${other.slug}/`} className="card block h-full transition-colors hover:border-[var(--accent)]">
                    <span className="block font-semibold mb-1">{other.title}</span>
                    <span className="block text-sm text-[var(--text-secondary)]">{other.summary}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </article>
        <Contact />
      </main>
    </>
  )
}
