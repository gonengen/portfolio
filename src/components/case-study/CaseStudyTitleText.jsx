export default function CaseStudyTitleText({ title, impact, separateImpact = false }) {
  if (!impact || !title.endsWith(impact)) return title

  const headline = title.slice(0, -impact.length)
  if (separateImpact) return <>{headline.replace(/\s+—\s*$/, '')}<br /><strong>{impact}</strong></>
  return <>{headline}<strong>{impact}</strong></>
}
