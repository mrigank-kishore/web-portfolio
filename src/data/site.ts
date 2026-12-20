// Site-level settings.

export const site = {
  url: 'https://portfolio.migbuilds.com',
  analytics: {
    // Privacy-friendly, cookie-less analytics (GoatCounter). Empty = off.
    // To turn on: create a free site at https://www.goatcounter.com and put its code here,
    // e.g. 'mrigank' for https://mrigank.goatcounter.com.
    goatcounterCode: 'mrigank',
  },
  assistant: {
    // "Ask my work" (the Worker in worker/). Empty = the section and its command are hidden.
    // Set to 'https://ask.migbuilds.com' once the Worker is deployed. The environment variable is for local testing.
    url: process.env.NEXT_PUBLIC_ASSISTANT_URL ?? '',
  },
}
