import type { ElementType, ReactNode } from 'react'

interface HeadingProps {
  level: 1 | 2 | 3 | 4
  children: ReactNode
  className?: string
}

const sizes = {
  1: 'text-display-lg-mobile md:text-display-lg',
  2: 'text-headline-md md:text-headline-lg',
  3: 'text-[26px] leading-[34px] md:text-headline-md',
  4: 'text-[20px] leading-[28px]',
}

export function Heading({ level, children, className = '' }: HeadingProps) {
  const Tag = `h${level}` as ElementType

  return (
    <Tag
      className={`font-serif text-primary text-3d ${sizes[level]} ${className}`}
    >
      {children}
    </Tag>
  )
}

interface LabelProps {
  children: ReactNode
  className?: string
}

export function Label({ children, className = '' }: LabelProps) {
  return (
    <p className={`text-label-lg uppercase tracking-wider ${className}`}>
      {children}
    </p>
  )
}
