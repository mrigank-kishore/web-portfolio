import Conversation, { type Exchange } from '../mig/Conversation'
import OpenMig from '../mig/OpenMig'
import { suggestions } from '../mig/suggestions'

// Labelled as an example. Keep it true to the case study it links.
const example: Exchange = {
  question: 'How fast is the data platform?',
  answer: 'It cut the time for business-critical data to reach analytics from around 4 hours to 5–\u206010 minutes.[1]',
  sources: [{ n: 1, title: 'Real-time data platform', url: '/work/real-time-data-platform/' }],
}

// What the assistant is, for visitors who wouldn't press a button in the corner. The chat itself is in mig/.
export default function Ask() {
  return (
    <section id="ask" data-bp="<Ask /> · opens the chat, which asks a Cloudflare Worker" className="plain">
      <div className="pad ask">
        <div>
          <h2>Ask my work</h2>
          <p className="soft">
            Mig is an AI assistant I built. It answers only from this site and links the pages it used. It can get things wrong, so
            check the links.
          </p>
          <ul className="suggestions scripted" aria-label="Example questions">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <OpenMig question={suggestion}>{suggestion}</OpenMig>
              </li>
            ))}
          </ul>
        </div>
        <div className="talk">
          <p className="soft">For example:</p>
          <Conversation {...example} />
          <OpenMig className="btn btn-main scripted">Ask your own question</OpenMig>
        </div>
      </div>
    </section>
  )
}
