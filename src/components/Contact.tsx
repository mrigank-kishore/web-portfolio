import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'

export default function Contact() {
  const links = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: 'github.com/mrigank-kishore', href: profile.github },
  ]

  return (
    <>
      <section id="contact" className="section">
        <div className="card md:p-12">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Get in touch</h2>
          <p className="text-lg text-[var(--text-secondary)] mb-8">The best way to reach me is email or LinkedIn.</p>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {links.map(({ icon: Icon, label, value, href }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-start gap-3"
                  data-goatcounter-click={`contact-${label.toLowerCase()}`}
                >
                  <Icon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>
                    <span className="block font-semibold">{label}</span>
                    <span className="block text-sm text-[var(--text-secondary)] break-all group-hover:text-[var(--accent)]">
                      {value}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <MapPin size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--accent)]" />
              <span>
                <span className="block font-semibold">Location</span>
                <span className="block text-sm text-[var(--text-secondary)]">{profile.location}</span>
              </span>
            </li>
          </ul>
        </div>
      </section>
      <footer className="px-4 sm:px-6 py-10 max-w-6xl mx-auto border-t border-[var(--border)] text-sm text-[var(--text-muted)]">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  )
}
