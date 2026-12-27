function EditorialInline({ content }) {
  if (typeof content === 'string') return content

  return content.map((part, index) => {
    if (typeof part === 'string') return part
    if (part.emphasis === 'strong') return <strong className="type-body-quote" key={index}>{part.text}</strong>
    if (part.emphasis === 'italic') return <em className="type-body-quote" key={index}>{part.text}</em>
    return part.text
  })
}

export function EditorialProse({ heading, paragraphs, headingLevel: Heading = 'h2' }) {
  return (
    <div className="editorial-prose editorial-narrative-prose type-body">
      {heading && <Heading className="type-caption">{heading}</Heading>}
      {paragraphs.map((paragraph, index) => (
        <p key={index}><EditorialInline content={paragraph} /></p>
      ))}
    </div>
  )
}

export function EditorialHighlight({ children, as: Tag = 'p', size }) {
  return <Tag className={`editorial-narrative-prose ${size === 'feature' ? 'type-case-study-highlight' : 'type-body-quote'}`}>{children}</Tag>
}
