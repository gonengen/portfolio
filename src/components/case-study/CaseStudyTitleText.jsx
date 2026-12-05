export default function CaseStudyTitleText({ title, impact }) {
  if (!impact || !title.endsWith(impact)) return title

  return <>{title.slice(0, -impact.length)}<strong>{impact}</strong></>
}
