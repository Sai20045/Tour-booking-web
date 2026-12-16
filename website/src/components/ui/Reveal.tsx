import { useEffect, useRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '../../utils/cn'

// Fades its content up when it scrolls into view (once).
// The hiding/animation lives in index.css (.reveal), inside a
// prefers-reduced-motion check, so content is never hidden for those users.

interface RevealProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  as?: ElementType
  delay?: number // ms, to stagger items in a grid
}

export default function Reveal({ children, as: Tag = 'div', delay = 0, className, style, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    // Older browsers without IntersectionObserver: just show it.
    if (!('IntersectionObserver' in window)) {
      element.classList.add('is-visible')
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add('is-visible')
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn('reveal', className)}
      style={{ ...style, '--reveal-delay': `${delay}ms` } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  )
}
