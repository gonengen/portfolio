import { CrossTitle } from './splitDotTitle'
import { parseHighlight } from './parseHighlight'

export default function HeroSection({ title, context, heroImage, heroImageAlt, projectName = false, caseStudy = false }) {
  const { label, body } = parseHighlight(context)

  return (
    <section className="flex w-full flex-col gap-[var(--spacing-stack)]">
      <div className={`flex w-full flex-col gap-[var(--spacing-element-x)] ${caseStudy ? 'case-study-headline-row' : ''}`}>
        <h1 className={caseStudy ? 'case-study-headline case-study-headline--legacy' : 'w-full'}>
          <CrossTitle text={title} projectName={projectName} />
        </h1>

        {context && (
          <p className="max-w-[960px] type-body text-primary">
            <span className="text-secondary">{label}</span>
            {body ? ` ${body}` : ''}
          </p>
        )}
      </div>

      {heroImage && (
        <div className="w-full overflow-hidden rounded-media">
          <img
            src={heroImage}
            alt={heroImageAlt || title}
            className="block w-full h-auto object-cover max-md:max-h-[320px] max-md:object-bottom"
            loading="eager"
          />
        </div>
      )}
    </section>
  )
}
