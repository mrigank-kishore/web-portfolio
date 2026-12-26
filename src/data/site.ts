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
    // "Ask my work" (the Worker in worker/). Empty = the button, the menu item and its command are hidden.
    // The environment variable is for local testing.
    url: process.env.NEXT_PUBLIC_ASSISTANT_URL ?? 'https://ask.migbuilds.com',
  },
}

// The main menu, the same on the home page and everywhere else.
export const menu = [
  { name: 'Work', href: '/#work' },
  // Opens the chat (Header.tsx). Without scripts it goes to what Mig is.
  ...(site.assistant.url ? [{ name: 'Ask', href: '/#labs' }] : []),
  { name: 'About', href: '/#about' },
  { name: 'Resume', href: '/resume/' },
  { name: 'Contact', href: '/#contact' },
]
