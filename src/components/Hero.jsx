import Reveal from './Reveal'
import Buttons from './Buttons'
import { HERO } from '../data/content'

// Full-screen video hero: centered title near the top, CTAs anchored at the
// bottom (the Tesla solar hero composition).
export default function Hero() {
  return (
    <section id={HERO.id} className="hero on-dark">
      <video className="hero__media" autoPlay muted loop playsInline poster={HERO.poster} aria-hidden="true">
        <source src={HERO.video} type="video/mp4" />
      </video>
      <span className="hero__scrim" aria-hidden="true" />

      <div className="container hero__inner">
        <Reveal className="hero__top" childSelector=".hero__r" y={24} stagger={0.1} start="top 99%">
          <h1 className="hero__title hero__r">{HERO.heading}</h1>
          <p className="hero__sub hero__r">{HERO.sub}</p>
        </Reveal>
        <div className="hero__bottom">
          <Buttons ctas={HERO.ctas} />
          <p className="hero__note">{HERO.foot}</p>
        </div>
      </div>
    </section>
  )
}
