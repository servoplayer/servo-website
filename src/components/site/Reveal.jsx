import { useEffect, useRef, useState } from 'react'

/**
 * Fades its children in the first time they scroll into view. Content is
 * visible immediately when IntersectionObserver is unavailable, and the
 * transition is disabled for users who prefer reduced motion (index.css).
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** Centered section header: eyebrow, title and optional subtitle. */
export function SectionHeader({ eyebrow, title, subtitle, align = 'center', className = '' }) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={`h-section ${eyebrow ? 'mt-4' : ''}`}>{title}</h2>
      {subtitle && <p className="lead mt-4">{subtitle}</p>}
    </Reveal>
  )
}
