// Central GSAP setup. Registers plugins once and exports configured instances.
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Respect users who prefer reduced motion: GSAP's matchMedia lets us scope
// animations so they simply don't run for `prefers-reduced-motion`.
export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export { gsap, ScrollTrigger }
