// Responsive <picture> for a {desktop, tablet, mobile} media set.
export default function Media({ media, alt = '', className = '', eager = false }) {
  return (
    <picture className={className}>
      <source media="(max-width: 600px)" srcSet={media.mobile} />
      <source media="(max-width: 1000px)" srcSet={media.tablet} />
      <img src={media.desktop} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </picture>
  )
}
