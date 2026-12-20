import { profile } from '@/data/profile'
import activity from '@/data/activity.json'

const updated = new Date(`${activity.builtAt}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

// The page ends where the next story starts: with an idea, on a line that isn't built yet.
export default function Closing() {
  return (
    <section id="contact" data-bp="<Closing /> · built at deploy time" className="closing">
      <div className="pad">
        <h2>
          What are <span className="idea">you</span> building?
        </h2>
        <div className="actions">
          <a className="btn btn-main" href={`mailto:${profile.email}`} data-goatcounter-click="contact-email">
            {profile.email}
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-goatcounter-click="contact-linkedin">
            LinkedIn
          </a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer" data-goatcounter-click="contact-github">
            GitHub
          </a>
        </div>
      </div>
      <div className="next-line" aria-hidden="true">
        <b>Idea</b>
      </div>
      <footer className="pad">
        <p>
          {profile.name}, {profile.location}
        </p>
        <p>Built and hosted by me. Updated {updated}.</p>
      </footer>
    </section>
  )
}
