import { assistantSources } from '@/data/assistant'

// Written to /assistant.json at build time, for the "Ask my work" Worker.
export const dynamic = 'force-static'

export function GET() {
  return Response.json({ sources: assistantSources() })
}
