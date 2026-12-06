import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, SplitText)

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

export function startLenis() {
  // no toque, a rolagem nativa já é suave
  if (reducedMotion() || window.matchMedia('(pointer: coarse), (max-width: 700px)').matches) return () => {}
  lenis = new Lenis()
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time: number) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
}

// rola até o elemento só se ele estiver acima da área visível, deixando espaço pro cabeçalho
export function scrollToElement(el: HTMLElement, offset = 110) {
  const top = el.getBoundingClientRect().top
  if (top >= offset) return
  const y = window.scrollY + top - offset
  if (lenis) lenis.scrollTo(y)
  else window.scrollTo({ top: y, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

// rola até o alvo, estando ele acima ou abaixo (scrollToElement só sobe)
export function scrollToTarget(el: HTMLElement, offset = 0) {
  const y = window.scrollY + el.getBoundingClientRect().top - offset
  if (lenis) lenis.scrollTo(y)
  else window.scrollTo({ top: y, behavior: reducedMotion() ? 'auto' : 'smooth' })
}

export function stopScroll(stop: boolean) {
  if (stop) lenis?.stop()
  else lenis?.start()
}

export { gsap, ScrollTrigger, SplitText }
