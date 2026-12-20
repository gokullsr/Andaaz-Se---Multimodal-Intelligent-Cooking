import { Eye } from 'lucide-react'

function CookingImageGallery({ images = [], isDemo = false, title = 'Notice the little changes' }) {
  if (images.length === 0) return null

  return (
    <section aria-label="Cooking images" className="cooking-gallery page-container">
      <div className="cooking-gallery-heading">
        <div>
          <p className="eyebrow">A visual guide</p>
          <h2>{title}</h2>
        </div>
        {isDemo && <span className="demo-badge">Demo images</span>}
      </div>
      <div className="cooking-gallery-grid">
        {images.map((image, index) => {
          const title = image.title || image.description || `Cooking image ${index + 1}`
          const src = image.src || image.url
          const time = image.time || image.timestamp

          if (!src) return null

          return (
            <figure className="cooking-gallery-item" key={`${src}-${index}`}>
              <img alt={image.alt || title} loading="lazy" src={src} />
              <figcaption>
                <span><Eye aria-hidden="true" size={13} /> {title}</span>
                {time && <time>{time}</time>}
              </figcaption>
              <span className="gallery-step-number">{String(index + 1).padStart(2, '0')}</span>
            </figure>
          )
        })}
      </div>
      {isDemo && <p className="gallery-disclaimer">Illustrative sample images; not extracted from an uploaded video.</p>}
    </section>
  )
}

export default CookingImageGallery
