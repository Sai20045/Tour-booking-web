import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

// Centers content and applies consistent horizontal padding on every screen size.
// Every section of the site is wrapped in a Container so edges line up.

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  as?: ElementType
}

export default function Container({ children, className, as: Tag = 'div', ...rest }: ContainerProps) {
  return (
    <Tag className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)} {...rest}>
      {children}
    </Tag>
  )
}
