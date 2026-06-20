// Minimal thin line icons (24x24, stroke = currentColor) used above feature
// columns, in the spirit of Tesla's product-highlight icons.
const P = {
  dollar: (
    <>
      <line x1="12" y1="2.5" x2="12" y2="21.5" />
      <path d="M17 6.2C17 4.4 14.8 3.3 12 3.3S7 4.6 7 6.8s2.4 3 5 3.4 5 1.5 5 3.6-2.2 3.4-5 3.4-5-1-5-2.8" />
    </>
  ),
  percent: (
    <>
      <line x1="19" y1="5" x2="5" y2="19" />
      <circle cx="6.8" cy="6.8" r="2.3" />
      <circle cx="17.2" cy="17.2" r="2.3" />
    </>
  ),
  leaf: (
    <>
      <path d="M4 20s.8-9 8-12c4.2-1.7 8.2-1 8.2-1s.4 8.2-5 12c-4.2 3-11.2 1-11.2 1z" />
      <path d="M8.5 15.5c2-2 4.5-3 7-3.6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2.5" x2="12" y2="5" />
      <line x1="12" y1="19" x2="12" y2="21.5" />
      <line x1="2.5" y1="12" x2="5" y2="12" />
      <line x1="19" y1="12" x2="21.5" y2="12" />
      <line x1="5.2" y1="5.2" x2="6.9" y2="6.9" />
      <line x1="17.1" y1="17.1" x2="18.8" y2="18.8" />
      <line x1="18.8" y1="5.2" x2="17.1" y2="6.9" />
      <line x1="6.9" y1="17.1" x2="5.2" y2="18.8" />
    </>
  ),
  bolt: <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11.5H12l1-7.5z" />,
  battery: (
    <>
      <rect x="2.5" y="8" width="15" height="9" rx="2" />
      <line x1="20.5" y1="11" x2="20.5" y2="14" />
      <path d="M10.5 9.8 8.8 12.5h2.4l-1.7 2.7" />
    </>
  ),
  plug: (
    <>
      <line x1="9" y1="2.5" x2="9" y2="6.5" />
      <line x1="15" y1="2.5" x2="15" y2="6.5" />
      <path d="M6.5 6.5h11v3a5.5 5.5 0 0 1-11 0v-3z" />
      <line x1="12" y1="15" x2="12" y2="21.5" />
    </>
  ),
  sliders: (
    <>
      <line x1="3.5" y1="8" x2="20.5" y2="8" />
      <line x1="3.5" y1="16" x2="20.5" y2="16" />
      <circle cx="9" cy="8" r="2.2" />
      <circle cx="15" cy="16" r="2.2" />
    </>
  ),
  activity: <polyline points="3 13 7 13 10 5 14 19 17 13 21 13" />,
  bell: (
    <>
      <path d="M6 9.5a6 6 0 0 1 12 0c0 4.5 1.8 5.8 1.8 5.8H4.2S6 14 6 9.5z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </>
  ),
  pencil: (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16v4z" />
      <line x1="14" y1="6" x2="18" y2="10" />
    </>
  ),
  home: (
    <>
      <path d="M3 11l9-7 9 7" />
      <path d="M5 9.6V20h14V9.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
      <path d="M8.5 12l2.2 2.2L15.5 9.5" />
    </>
  ),
}

export default function Icon({ name, className = '' }) {
  if (!P[name]) return null
  return (
    <svg
      className={`icon ${className}`}
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {P[name]}
    </svg>
  )
}
