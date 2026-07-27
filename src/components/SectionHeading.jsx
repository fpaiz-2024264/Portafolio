function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  return (
    <div className={`section-heading ${align === 'left' ? 'section-heading--left' : ''}`}>
      {eyebrow && <span className="section-heading__eyebrow">{eyebrow}</span>}
      <h2 className="section-heading__title">{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  )
}

export default SectionHeading
