// Keep the verified outcome in the headline, not in a separate KPI badge.
function titleWithImpact(value, impact) {
  return { title: `${value} — ${impact}`, impact }
}

export const caseStudyTitles = {
  robonote: titleWithImpact('Turning Data into Decisions', 'Reducing Churn by 8%'),
  easy: titleWithImpact('From an Overlooked Feature to In-App Commerce', '6% User Adoption'),
}
