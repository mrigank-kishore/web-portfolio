// "MV" monogram, the same mark as the favicon (src/app/icon.svg).
export default function Monogram({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="var(--accent)" />
      <path
        d="M14 46V20l9 14 9-14v26M38 20l6 26 6-26"
        fill="none"
        stroke="var(--bg-primary)"
        strokeWidth={5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
