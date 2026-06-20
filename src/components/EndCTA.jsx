import Reveal from './Reveal'
import Buttons from './Buttons'
import Media from './Media'

// Final order CTA: full-width image with centered overlay heading + buttons.
export default function EndCTA({ data }) {
  return (
    <section id={data.id} className="endcta on-dark">
      <Media media={data.media} className="endcta__bg" alt="" />
      <span className="endcta__overlay" aria-hidden="true" />
      <div className="container endcta__inner">
        <Reveal childSelector=".ec__r" y={24} stagger={0.08} start="top 90%">
          <h2 className="endcta__title ec__r">{data.heading}</h2>
          {data.sub && <p className="endcta__sub ec__r">{data.sub}</p>}
          <div className="ec__r">
            <Buttons ctas={data.ctas} className="endcta__btns" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
