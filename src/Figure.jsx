export default function Figure({ img, eager }) {
  return (
    <figure>
      <img
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading={eager ? 'eager' : 'lazy'}
      />
      <figcaption>
        {img.caption}
        <span className="credit">
          {img.kind || 'Photo'}: <a href={img.creditUrl}>{img.credit}</a>,{' '}
          {img.licenseUrl ? <a href={img.licenseUrl}>{img.license}</a> : img.license}
        </span>
      </figcaption>
    </figure>
  )
}
