export default function EditorialSectionHeading({ as: Title = 'h2', id, title, caption }) {
  return (
    <div className="type-caption grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[var(--spacing-element-y)]">
      <Title id={id}>{title}</Title>
      <span className="editorial-divider" aria-hidden="true" />
      <p className="text-right">{caption}</p>
    </div>
  )
}
