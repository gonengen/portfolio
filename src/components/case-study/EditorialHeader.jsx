export function EditorialHeadline({ as: Tag = 'p', id, children, large = true }) {
  return (
    <Tag id={id} className={large
      ? 'max-w-[36ch] text-2xl font-normal leading-tight tracking-normal sm:text-3xl lg:text-4xl'
      : 'max-w-[36ch] text-xl font-normal leading-tight tracking-normal sm:text-2xl'}
    >
      {children}
    </Tag>
  )
}

export function EditorialProjectName({ as: Tag = 'h1', children, regular = true }) {
  return (
    <Tag className="editorial-project-name text-display text-display-oversized text-primary" style={regular ? { fontWeight: 400 } : undefined}>
      {children}
    </Tag>
  )
}

export function EditorialSectionHeader({ heading, headingId, caption, children }) {
  return (
    <div className="editorial-section-header editorial-divider grid gap-[var(--spacing-inner)] pt-[var(--spacing-element-y)] md:grid-cols-3 md:gap-[var(--spacing-element-x)]">
      <h2 id={headingId} className="font-sans text-base font-medium">{heading}</h2>
      {caption && <p className="editorial-chapter-caption text-sm md:col-span-2 md:text-right">{caption}</p>}
      {children}
    </div>
  )
}
