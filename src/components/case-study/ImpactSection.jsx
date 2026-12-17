function ImpactCard({ value, suffix = '%', label, detail, compact }) {
  return (
    <div className="flex shrink-0 flex-col items-start gap-[var(--spacing-inner)]">
      <div className="flex items-end gap-[var(--spacing-inner)]">
        <p className={compact ? 'text-display text-4xl leading-none text-primary md:text-5xl' : 'impact-value text-display text-[128px] leading-none tracking-[-2.56px] text-primary max-lg:text-7xl max-md:text-6xl'}>
          {value}
        </p>
        {suffix && <p className="text-display-s text-primary">{suffix}</p>}
      </div>
      <div>
        <p className={compact ? 'text-base text-primary' : 'impact-caption text-2xl font-light leading-[1.6] text-secondary'}>{label}</p>
        {detail && <p className="impact-detail text-primary">{detail}</p>}
      </div>
    </div>
  )
}

export default function ImpactSection({ metrics, compact = false }) {
  return (
    <section className={compact ? 'editorial-divider grid grid-cols-1 gap-[var(--spacing-element-y)] py-[var(--spacing-element-y)] sm:grid-cols-3' : 'impact-section flex w-full flex-wrap content-center items-center justify-between gap-y-[var(--spacing-section)]'}>
      {metrics.map((metric) => (
        <ImpactCard
          key={metric.label}
          value={metric.value}
          suffix={metric.suffix}
          label={metric.label}
          detail={metric.detail}
          compact={compact}
        />
      ))}
    </section>
  )
}
