import Reveal from './Reveal'
import Media from './Media'
import { SLEEK } from '../data/content'

// "Sleek and Durable": a full-width banner, then a heading + a row of four panel
// close-up thumbnails with captions.
export default function SleekSection({ alt = false }) {
  return (
    <section id={SLEEK.id} className={`hl ${alt ? 'hl--alt' : ''}`}>
      <div className="container">
        <Reveal className="hl__media-wrap" y={30} start="top 90%">
          <Media media={SLEEK.media} className="hl__media" alt={SLEEK.heading} />
        </Reveal>
        <div className="hl__band">
          <Reveal className="hl__head" childSelector=".hl__r" y={22} stagger={0.08} start="top 90%">
            <h2 className="h2 hl__r">{SLEEK.heading}</h2>
            <p className="lead hl__r">{SLEEK.intro}</p>
          </Reveal>

          <Reveal className="thumbs" childSelector=".thumb" y={24} stagger={0.1} start="top 90%">
            {SLEEK.slides.map((s) => (
              <figure className="thumb" key={s.title}>
                <Media media={s.media} className="thumb__img" alt={s.title} />
                <figcaption>
                  <h3 className="thumb__title">{s.title}</h3>
                  <p className="thumb__text">{s.text}</p>
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
