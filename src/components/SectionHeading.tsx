import type { HTMLAttributes } from 'react'

type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & {
  eyebrow: string
  title: string
  description?: string
}

function SectionHeading({
  eyebrow,
  title,
  description,
  className = '',
  ...props
}: SectionHeadingProps) {
  return (
    <header className={`section-heading ${className}`} {...props}>
      <p className="section-heading__eyebrow">{eyebrow}</p>
      <h1 className="section-heading__title">{title}</h1>
      {description && (
        <p className="section-heading__description">{description}</p>
      )}
    </header>
  )
}

export default SectionHeading
