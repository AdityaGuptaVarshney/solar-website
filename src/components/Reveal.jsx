import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useMediaQuery'

// Generic scroll-reveal: fades + slides its children up when they enter the viewport.
// `as` lets you pick the element tag; `delay`/`y`/`stagger` tune the motion.
export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  y = 40,
  delay = 0,
  duration = 1,
  stagger = 0.08,
  start = 'top 85%',
  childSelector = null, // if set, stagger direct matches instead of the wrapper itself
  ...rest
}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      gsap.set(childSelector ? el.querySelectorAll(childSelector) : el, { opacity: 1, y: 0 })
      return
    }

    const targets = childSelector ? el.querySelectorAll(childSelector) : el
    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced, y, delay, duration, stagger, start, childSelector])

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
