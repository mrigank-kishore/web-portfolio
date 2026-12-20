# Ask my work (Mig)

A Cloudflare Worker that answers questions about the portfolio, using only the site's own content.

```
browser (mig/Chat.tsx) -> ask.migbuilds.com (this Worker) -> Workers AI
                                   |
                                   +-> portfolio.migbuilds.com/assistant.json (the sources)
```

- **Sources** come from `src/data/assistant.ts`, published as `/assistant.json` on every site build and cached for 10 minutes. Content changes need no Worker deploy. All of it fits in one prompt, so there is no vector database.
- **Current-employer work is left out** of the sources on purpose. Keep it that way unless the owner says otherwise.
- **The page** the visitor is on is sent along, so "What was the stack?" works on a case study. It is only compared with the sources' addresses, never put in the prompt.
- **Checks on every answer:** it must cite a real source, and every number in it must appear in the sources. Otherwise the visitor is told the site doesn't have the answer. This catches many mistakes, not all.
- **Limits:** 5 questions a minute per visitor, 20 a minute overall (approximate), 300 characters each. On the Workers Free plan the daily AI allowance is a hard stop, so it can't create a bill. On a paid plan, extra use is charged.
- **Privacy:** questions are not logged or stored by the Worker, and it needs no secrets.

## Test

```bash
npm run test:ask
```

That uses a scripted model. `node worker/eval.mjs <url>` asks the real one about 30 questions and checks the citations and refusals. Run it after changing the model, the prompt or the sources. It uses about an eighth of the free daily allowance (roughly 40 of 10,000 neurons per question).

## Deploy

```bash
npx wrangler@4.176.0 login
npm run deploy:ask
```

This updates the live service at `ask.migbuilds.com` straight away. Pushing to `main` does not deploy it. To hide the assistant on the site, empty `assistant.url` in `src/data/site.ts`.

To try another model, change `MODEL` in `wrangler.jsonc` and deploy again.
