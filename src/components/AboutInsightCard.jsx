export default function AboutInsightCard({ icon, iconAlt, lead, emphasis, className = '' }) {
  return (
    <article
      className={`flex w-full flex-col items-start gap-[var(--spacing-element-y)] rounded-[var(--radius-xl)] bg-container px-[var(--spacing-element-x)] py-[var(--spacing-element-y)] sm:flex-row sm:items-center ${className}`.trim()}
    >
      <div className="size-32 shrink-0 overflow-hidden rounded-[var(--radius-lg)] bg-surface-primary">
        <img src={icon} alt={iconAlt} className="size-full object-cover" loading="lazy" />
      </div>
      <p className="min-w-0 flex-1 type-body">
        <span className="text-secondary">{lead}</span>{' '}
        <em className="type-body-quote text-primary">{emphasis}</em>
      </p>
    </article>
  )
}
