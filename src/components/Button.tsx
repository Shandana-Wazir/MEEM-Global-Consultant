import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = {
  children: ReactNode
  variant?: ButtonVariant
  href?: string
  external?: boolean
  type?: 'button' | 'submit' | 'reset'
}

function Button({
  children,
  variant = 'primary',
  href,
  external,
  type = 'button',
}: ButtonProps) {
  if (href) {
    const className = `button button--${variant}`

    return (
      <a
        className={className}
        href={href}
        {...(external
          ? { target: '_blank', rel: 'noreferrer' }
          : {})}
      >
        {children}
      </a>
    )
  }

  const className = `button button--${variant}`

  return (
    <button className={className} type={type}>
      {children}
    </button>
  )
}

export default Button
