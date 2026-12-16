import type { ElementType } from 'react'
import { cn } from '../../utils/cn'

// A headline whose words rise out of a blur one after another.
// `highlight` (part of `text`) is drawn in the shimmering orange gradient.
// Screen readers get the plain sentence once; the animated word pieces are hidden from them.

interface AnimatedHeadlineProps {
  text: string
  highlight?: string
  as?: ElementType
  className?: string
  delay?: number // ms before the first word
  step?: number // ms between words
}

export default function AnimatedHeadline({
  text,
  highlight = '',
  as: Tag = 'h1',
  className,
  delay = 150,
  step = 70,
}: AnimatedHeadlineProps) {
  // Split into [before, highlight, after] and remember which words are highlighted.
  const index = highlight ? text.indexOf(highlight) : -1
  const parts =
    index < 0
      ? [{ text, highlighted: false }]
      : [
          { text: text.slice(0, index), highlighted: false },
          { text: highlight, highlighted: true },
          { text: text.slice(index + highlight.length), highlighted: false },
        ]
  const words = parts.flatMap((part) =>
    part.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, highlighted: part.highlighted })),
  )

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map(({ word, highlighted }, i) => (
          <span key={i}>
            {/* Outer span animates in; the inner one carries the gradient shimmer
                (one element can only run one of these animations at a time). */}
            <span className="inline-block motion-safe:animate-word-in" style={{ animationDelay: `${delay + i * step}ms` }}>
              <span className={cn(highlighted && 'text-gradient')}>{word}</span>
            </span>
            {i < words.length - 1 && ' '}
          </span>
        ))}
      </span>
    </Tag>
  )
}
