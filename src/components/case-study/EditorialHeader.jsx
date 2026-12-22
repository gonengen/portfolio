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

export function EditorialProjectHeader({
  headline,
  subtitle,
  name,
  headlineAside,
  nameAside,
}) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-[var(--spacing-tight-x)] pb-[var(--spacing-element-y)]">
        {subtitle ? (
          <div className="flex flex-col gap-[var(--spacing-element-y)]">
            <EditorialHeadline as="h1">{headline}</EditorialHeadline>
            <p className="type-caption">{subtitle}</p>
          </div>
        ) : <EditorialHeadline as="h1">{headline}</EditorialHeadline>}
        {headlineAside}
      </div>
      <div className="editorial-name-row editorial-divider flex items-baseline justify-between gap-[var(--spacing-tight-x)] py-[var(--spacing-element-y)]">
        <EditorialProjectName as="p">{name}</EditorialProjectName>
        {nameAside}
      </div>
    </>
  )
}

export function EditorialSectionHeader({ heading, headingId, caption, children }) {
  return (
    <div className="editorial-section-header editorial-divider grid gap-[var(--spacing-inner)] pt-[var(--spacing-element-y)] md:grid-cols-3 md:gap-[var(--spacing-element-x)]">
      <h2 id={headingId} className="type-caption text-secondary">{heading}</h2>
      {caption && <p className="type-caption text-secondary md:col-span-2 md:text-right">{caption}</p>}
      {children}
    </div>
  )
}
