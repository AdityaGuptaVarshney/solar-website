import Reveal from './Reveal'
import Buttons from './Buttons'
import Icon from './Icon'
import Media from './Media'

// A full-width image banner followed by a compact text band: heading + intro on
// the left, then a row of feature columns (top rule + line icon + label + text).
// This is the repeating "product highlight" pattern down the Tesla solar page.
export default function Highlight({ data, alt = false, eager = false }) {
  const { id, heading, intro, features, ctas, media } = data
  const cols = features ? features.length : 0
  return (
    <section id={id} className={`hl ${alt ? 'hl--alt' : ''}`}>
      <div className="container">
        <Reveal className="hl__media-wrap" y={30} start="top 90%">
          <Media media={media} className="hl__media" alt={heading} eager={eager} />
        </Reveal>
        <div className="hl__band">
          <Reveal className="hl__head" childSelector=".hl__r" y={22} stagger={0.08} start="top 90%">
            <h2 className="h2 hl__r">{heading}</h2>
            {intro && <p className="lead hl__r">{intro}</p>}
          </Reveal>

        {features && (
          <Reveal className={`cols cols--${cols}`} childSelector=".col" y={22} stagger={0.1} start="top 90%">
            {features.map((f) => (
              <div className="col" key={f.title}>
                {f.icon && <Icon name={f.icon} className="col__icon" />}
                <h3 className="col__title">{f.title}</h3>
                <p className="col__text">{f.text}</p>
              </div>
            ))}
          </Reveal>
        )}

          {ctas && <Buttons ctas={ctas} className="hl__cta" />}
        </div>
      </div>
    </section>
  )
}
