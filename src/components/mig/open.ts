// How the rest of the site opens the chat: <AskMig>, on every page, is listening.

export const OPEN = 'mig:open'

/** Opens the chat and, if there is a question, asks it. */
export const openMig = (question?: string) => window.dispatchEvent(new CustomEvent(OPEN, { detail: question }))

/** On a phone, the chat fills the screen. The same sizes as in mig.css. */
export const isPhone = () => matchMedia('(max-width: 700px), (max-height: 500px)').matches

/** Keeps something in this tab. Browsers can be set to refuse, and then it's only forgotten on the next page. */
export const tab = {
  get(key: string) {
    try {
      return sessionStorage.getItem(key)
    } catch {
      return null
    }
  },
  set(key: string, value: string | null) {
    try {
      value === null ? sessionStorage.removeItem(key) : sessionStorage.setItem(key, value)
    } catch {}
  },
}

// Cookie-less analytics (GoatCounter). Counts that something was used, never what was asked.
export const count = (path: string) =>
  (window as { goatcounter?: { count?: (event: object) => void } }).goatcounter?.count?.({ path, event: true })
