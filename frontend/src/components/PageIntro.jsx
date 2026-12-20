function PageIntro({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`page-intro${centered ? ' page-intro-centered' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1>{title}</h1>
      {description && <p className="page-intro-description">{description}</p>}
    </div>
  )
}

export default PageIntro
