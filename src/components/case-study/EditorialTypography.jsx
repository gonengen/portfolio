function EditorialInline({ content }) {
  if (typeof content === 'string') return content

  return content.map((part, index) => {
    if (typeof part === 'string') return part
    if (part.emphasis === 'strong') return <strong key={index}>{part.text}</strong>
    if (part.emphasis === 'italic') return <em key={index}>{part.text}</em>
    return part.text
  })
}

export function EditorialProse({ heading, paragraphs, headingLevel: Heading = 'h2' }) {
  return (
    <div className="editorial-prose editorial-narrative-prose">
      {heading && <Heading>{heading}</Heading>}
      {paragraphs.map((paragraph, index) => (
        <p key={index}><EditorialInline content={paragraph} /></p>
      ))}
    </div>
  )
}

export function EditorialHighlight({ variant, text }) {
  const treatment = variant === 'pull-quote' ? 'pull-quote' : 'insight'
  return <p className={`editorial-highlight editorial-highlight--${treatment}`}>{text}</p>
}
