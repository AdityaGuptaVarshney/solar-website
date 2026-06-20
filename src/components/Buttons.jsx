// Tesla-style paired pill buttons. Anchor links that smooth-scroll to in-page
// sections (native smooth scroll — no smooth-scroll library, matching Tesla).
export default function Buttons({ ctas, className = '' }) {
  const onClick = (e, href) => {
    if (href && href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) {
        e.preventDefault()
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }
  return (
    <div className={`btn-group ${className}`}>
      {ctas.map((c) => (
        <a key={c.text} href={c.href} className={`btn btn--${c.variant}`} onClick={(e) => onClick(e, c.href)}>
          {c.text}
        </a>
      ))}
    </div>
  )
}
