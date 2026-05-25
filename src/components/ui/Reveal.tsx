import type { CSSProperties, ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  direction?: RevealDirection
}

const directionOffsets: Record<RevealDirection, { x: string; y: string }> = {
  up: { x: '0px', y: '24px' },
  down: { x: '0px', y: '-24px' },
  left: { x: '24px', y: '0px' },
  right: { x: '-24px', y: '0px' },
  none: { x: '0px', y: '0px' },
}

function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') {
      return true
    }

    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
  })
  const offset = directionOffsets[direction]

  useEffect(() => {
    const element = ref.current

    if (!element || isVisible) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        rootMargin: '0px 0px -10% 0px',
        threshold: 0.12,
      },
    )

    observer.observe(element)

    return () => observer.disconnect()
  }, [isVisible])

  return (
    <div
      ref={ref}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={
        {
          '--reveal-delay': `${delay}ms`,
          '--reveal-x': offset.x,
          '--reveal-y': offset.y,
        } as CSSProperties
      }
    >
      {children}
    </div>
  )
}

export default Reveal
