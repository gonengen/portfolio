export default function EditorialSectionHeading({ as: Title = 'h2', id, title, caption, showDivider = true, focusable = false }) {
  return (
    <div className="type-caption grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[var(--spacing-element-y)]">
      <Title id={id} tabIndex={focusable ? -1 : undefined}>{title}</Title>
      <span className={showDivider ? 'editorial-divider' : undefined} aria-hidden="true" />
      <p className="text-right">{caption}</p>
    </div>
  )
}
