export default function CaseStudyTitleText({ title, impact, separateImpact = false }) {
  if (!impact || !title.endsWith(impact)) return title

  const headline = title.slice(0, -impact.length)
  if (separateImpact) return <>{headline.replace(/\s+—\s*$/, '')}<br />{impact}</>
  return <>{headline}<strong>{impact}</strong></>
}
