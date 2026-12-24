function ImpactCard({ value, suffix = '%', label, detail, outlined }) {
  return (
    <div className={`flex min-w-0 flex-col items-start gap-[var(--spacing-inner)] ${outlined ? 'editorial-kpi-card rounded-[16px] border p-[var(--spacing-element-x)]' : ''}`}>
      <p className="type-display text-primary">{value}{suffix}</p>
      {outlined ? <p className="type-caption text-primary">{label}{detail && ` · ${detail}`}</p> : <div>
        <p className="impact-caption type-caption text-secondary">{label}</p>
        {detail && <p className="type-caption text-primary">{detail}</p>}
      </div>}
    </div>
  )
}

export default function ImpactSection({ metrics, compact = false, outlined = false }) {
  return (
    <section className={outlined ? 'grid w-full gap-[var(--spacing-element-x)] md:grid-cols-2' : compact ? 'editorial-divider grid grid-cols-1 gap-[var(--spacing-element-y)] py-[var(--spacing-element-y)] sm:grid-cols-3' : 'impact-section flex w-full flex-wrap content-center items-center justify-between gap-y-[var(--spacing-section)]'}>
      {metrics.map((metric) => (
        <ImpactCard
          key={metric.label}
          value={metric.value}
          suffix={metric.suffix}
          label={metric.label}
          detail={metric.detail}
          outlined={outlined}
        />
      ))}
    </section>
  )
}
