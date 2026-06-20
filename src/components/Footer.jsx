import { FOOTER_LINKS } from '../data/content'

// Minimal Tesla-style footer: a centered row of small links.
export default function Footer() {
  return (
    <footer className="ftr">
      <ul className="ftr__links">
        {FOOTER_LINKS.map((l, i) => (
          <li key={l}>
            {i === 0 ? <span className="ftr__copy">{l}</span> : <a href="#hero" className="ftr__link">{l}</a>}
          </li>
        ))}
      </ul>
    </footer>
  )
}
