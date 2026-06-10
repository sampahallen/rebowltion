import type { ReactNode } from 'react'

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'text'
  children: ReactNode
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
  as?: 'button' | 'span'
  disabled?: boolean
}

const variants = {
  primary:
    'bg-primary-container text-surface-bright border border-primary-container hover:bg-primary',
  secondary:
    'bg-surface border border-primary-container text-primary-container hover:bg-surface-container-high',
  text: 'text-primary-container font-bold hover:text-primary',
}

export function Button({
  variant,
  children,
  onClick,
  className = '',
  type = 'button',
  ariaLabel,
  as = 'button',
  disabled = false,
}: ButtonProps) {
  const base =
    variant === 'text'
      ? 'inline-flex min-h-[44px] items-center justify-center text-body-md transition-colors'
      : 'inline-flex min-h-[44px] items-center justify-center rounded-md px-lg py-sm text-label-lg uppercase tracking-wider transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary'

  if (as === 'span') {
    return (
      <span aria-label={ariaLabel} className={`${base} ${variants[variant]} ${className}`}>
        {children}
      </span>
    )
  }

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
