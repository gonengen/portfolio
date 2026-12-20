export default function EditorialSectionHeading({ id, title, caption }) {
  return (
    <div className="type-caption grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[var(--spacing-element-y)]">
      <h2 id={id}>{title}</h2>
      <span className="editorial-divider" aria-hidden="true" />
      <p className="text-right">{caption}</p>
    </div>
  )
}
