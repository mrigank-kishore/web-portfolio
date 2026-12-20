import { profile, type Recommendation } from '@/data/profile'

function Quote({ item }: { item: Recommendation }) {
  return (
    <figure>
      <blockquote>“{item.quote}”</blockquote>
      <figcaption>
        <strong>{item.name}</strong> · {item.context}
      </figcaption>
    </figure>
  )
}

export default function Quotes() {
  const [lead, ...others] = profile.recommendations
  if (!lead) return null
  return (
    <section aria-label="What colleagues say" data-bp="<Quotes /> · server component" className="plain pad quotes">
      <Quote item={lead} />
      <div>
        {others.map((item) => (
          <Quote key={item.name} item={item} />
        ))}
        <a
          className="more"
          href="https://www.linkedin.com/in/mrvarma/details/recommendations/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read them all on LinkedIn
        </a>
      </div>
    </section>
  )
}
