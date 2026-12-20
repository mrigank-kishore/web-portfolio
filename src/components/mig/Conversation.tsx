// A question and its answer. The same in the chat and in the example on the home page.

import type { ReactNode } from 'react'

export interface AnswerSource {
  n: number
  title: string
  url: string
}

export interface Exchange {
  question: string
  answer: string
  sources: AnswerSource[]
  failed?: boolean
}

// Turns [1] markers into links to the source, right behind the word they follow.
function AnswerText({ answer, sources }: Pick<Exchange, 'answer' | 'sources'>) {
  return (
    <p>
      {answer.split(/\s*(\[\d+\])/).map((part, i) => {
        const source = sources.find((item) => part === `[${item.n}]`)
        return source ? (
          <sup key={i}>
            <a href={source.url} aria-label={`Source: ${source.title}`}>
              {source.n}
            </a>
          </sup>
        ) : (
          part
        )
      })}
    </p>
  )
}

export default function Conversation({ question, answer, sources, children }: Exchange & { children?: ReactNode }) {
  return (
    <>
      <p className="question">{question}</p>
      <div className="answer">
        <AnswerText answer={answer} sources={sources} />
        {sources.length > 0 && (
          <p className="from">
            From:{' '}
            {sources.map((source, i) => (
              <span key={source.n}>
                {i > 0 && ', '}
                <a href={source.url}>
                  {source.n}. {source.title}
                </a>
              </span>
            ))}
          </p>
        )}
        {children}
      </div>
    </>
  )
}
