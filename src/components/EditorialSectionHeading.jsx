export default function EditorialSectionHeading({ as: Title = 'h2', id, title, caption, showDivider = true, tone = 'secondary' }) {
  return (
    <div className={`type-caption grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[var(--spacing-element-y)] ${tone === 'secondary' ? 'text-secondary' : ''}`}>
      <Title id={id}>{title}</Title>
      <span className={showDivider ? 'editorial-divider' : undefined} aria-hidden="true" />
      <p className="text-right">{caption}</p>
    </div>
  )
}
