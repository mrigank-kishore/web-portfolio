import Navigation from '@/components/Navigation'

// 404 in the metro map's language: a station that isn't on the map yet.
export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="main" className="px-4 sm:px-6 pt-36 pb-24 max-w-3xl mx-auto text-center">
        <svg viewBox="0 0 400 80" className="mx-auto mb-10 w-full max-w-md h-auto" aria-hidden="true">
          <path d="M20 40 H230" stroke="var(--accent)" strokeWidth={6} strokeLinecap="round" />
          <path d="M240 40 H380" stroke="var(--text-muted)" strokeWidth={6} strokeLinecap="round" strokeDasharray="2 14" />
          <circle cx="80" cy="40" r="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth={3} />
          <circle cx="160" cy="40" r="8" fill="var(--surface)" stroke="var(--text-primary)" strokeWidth={3} />
          <circle cx="320" cy="40" r="10" fill="none" stroke="var(--text-muted)" strokeWidth={3} strokeDasharray="4 4" />
        </svg>
        <p className="eyebrow">404</p>
        <h1 className="font-display text-4xl font-semibold mb-4">This station isn’t on the map yet</h1>
        <p className="text-lg text-[var(--text-secondary)] mb-8">The line is still being built. Head back and take another route.</p>
        <a href="/" className="btn-primary">
          Back to the home page
        </a>
      </main>
    </>
  )
}
