import { useEffect, useRef, type ElementType, type ReactNode } from 'react'
import { gsap, SplitText, reducedMotion } from '../../lib/lenis'

// revela o texto linha por linha quando entra na tela
export default function SplitReveal({ as: Tag = 'p', className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (reducedMotion()) return
    const el = ref.current!
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      aria: 'none',
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 105,
          duration: 0.7,
          ease: 'expo.out',
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 95%', once: true },
        }),
    })
    return () => split.revert()
  }, [])
  return <Tag ref={ref} className={className}>{children}</Tag>
}
