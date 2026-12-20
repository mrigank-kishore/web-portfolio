import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CaseStudyPage from '@/components/case-study/CaseStudyPage'
import { caseStudies, getCaseStudy } from '@/data/case-studies'
import { profile } from '@/data/profile'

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

export default function Page({ params }: { params: { slug: string } }) {
  const study = getCaseStudy(params.slug)
  if (!study) notFound()
  return <CaseStudyPage study={study} />
}
