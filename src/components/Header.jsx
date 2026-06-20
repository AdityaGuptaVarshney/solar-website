import { useEffect, useState } from 'react'
import { BRAND, NAV } from '../data/content'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock background scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // close on Escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-menu-open' : ''}`}>
      <button
        className="hdr__backdrop"
        aria-hidden={!open}
        tabIndex={-1}
        onClick={() => setOpen(false)}
      />
      <div className="hdr__inner container">
        <a href="#hero" className="hdr__brand" onClick={(e) => go(e, '#hero')} aria-label={BRAND.name}>
          {BRAND.name}
        </a>

        <nav className={`hdr__nav ${open ? 'is-open' : ''}`} aria-label="Primary" aria-hidden={!open && undefined}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="hdr__link" onClick={(e) => go(e, n.href)}>
              {n.label}
            </a>
          ))}
          <a href="#end" className="hdr__nav-cta" onClick={(e) => go(e, '#end')}>
            Order Now
          </a>
        </nav>

        <div className="hdr__right">
          <a href="#end" className="hdr__account" onClick={(e) => go(e, '#end')}>
            Order Now
          </a>
          <button
            className={`hdr__burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
