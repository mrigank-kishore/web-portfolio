// Questions to start with. Each one has been tried on the real assistant, so try a new one before adding it.
// They name their project, because the conversation stays when the visitor moves on to another page.

export const suggestions = ['Has Mrigank led teams?', 'Does Mrigank know Kafka?', 'What has Mrigank built with RAG?']

const byPage: Record<string, string[]> = {
  '/work/edge-ai-traffic-platform/': [
    'What did the four traffic MVPs do?',
    'How does the traffic platform work offline?',
    'Why one traffic platform instead of separate tools?',
  ],
  '/work/cloud-migration-cost/': [
    'How was the cloud bill cut?',
    'What happens if an AWS region fails?',
    'What was Mrigank’s part in the migration?',
  ],
  '/work/platform-for-40-teams/': [
    'What do the 40+ teams get from the platform?',
    'How does governance avoid slowing teams down?',
    'What is the developer platform built with?',
  ],
  '/work/real-time-data-platform/': [
    'How did data go from 4 hours to minutes?',
    'What is the data platform built with?',
    'What was Mrigank’s part in the data platform?',
  ],
  '/work/enterprise-rag-assistant/': [
    'How does the RAG assistant work?',
    'What happened to the RAG prototype?',
    'What is the RAG assistant built with?',
  ],
  '/work/internal-paas/': [
    'What did the internal PaaS do for teams?',
    'How did the internal PaaS make releases safer?',
    'What was Mrigank’s part in the internal PaaS?',
  ],
  '/resume/': ['Has Mrigank led teams?', 'What certifications does Mrigank have?', 'Where did Mrigank work before First Advantage?'],
}

export const suggestionsFor = (page: string) => byPage[page] ?? suggestions
