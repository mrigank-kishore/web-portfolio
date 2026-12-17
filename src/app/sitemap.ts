import type { MetadataRoute } from 'next'
import { caseStudies } from '@/data/case-studies'

const base = 'https://portfolio.migbuilds.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    ...caseStudies.map((study) => ({
      url: `${base}/work/${study.slug}/`,
      changeFrequency: 'yearly' as const,
      priority: 0.8,
    })),
  ]
}
