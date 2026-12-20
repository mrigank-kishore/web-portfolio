import type { Metadata } from 'next'
import ResumePage from '@/components/resume/ResumePage'
import { profile } from '@/data/profile'

// A work-led resume, generated from the same data as the site, so it is never out of date.
// "Save as PDF" uses the browser's print dialog; the print styles are in resume.css.

export const metadata: Metadata = {
  title: `Resume | ${profile.name}`,
  description: `Work-led resume of ${profile.name}: ${profile.tagline}`,
  alternates: { canonical: '/resume/' },
}

export default function Page() {
  return <ResumePage />
}
