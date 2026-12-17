export function EditorialHeadline({ as: Tag = 'p', id, children }) {
  return (
    <Tag id={id} className="type-h1 max-w-[36ch]"
    >
      {children}
    </Tag>
  )
}

export function EditorialProjectName({ as: Tag = 'h1', children }) {
  return (
    <Tag className="editorial-project-name type-display text-primary">
      {children}
    </Tag>
  )
}

export function EditorialSectionHeader({ heading, headingId, caption, children }) {
  return (
    <div className="editorial-section-header editorial-divider grid gap-[var(--spacing-inner)] pt-[var(--spacing-element-y)] md:grid-cols-3 md:gap-[var(--spacing-element-x)]">
      <h2 id={headingId} className="type-caption">{heading}</h2>
      {caption && <p className="type-caption md:col-span-2 md:text-right">{caption}</p>}
      {children}
    </div>
  )
}
