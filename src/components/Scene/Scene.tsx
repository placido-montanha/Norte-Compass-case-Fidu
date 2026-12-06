import { useEffect, useRef, type CSSProperties } from 'react'
import { boxes } from './layers'
import Julia from './Julia'
import s from './Scene.module.css'
import { gsap, reducedMotion } from '../../lib/lenis'
import { preloadScene } from '../../lib/preload'

type Name = keyof typeof boxes
const pos = (name: Name) =>
  ({
    '--l': `${boxes[name].left}%`,
    '--t': `${boxes[name].top}%`,
    '--w': `${boxes[name].width}%`,
  }) as CSSProperties

const Img = ({ name, w, h, sizes }: { name: string; w: number; h: number; sizes: string }) => (
  <img
    src={`/assets/scene/${name}.webp`}
    srcSet={`/assets/scene/${name}.webp ${w}w, /assets/scene/${name}@2x.webp ${w * 2}w`}
    sizes={sizes}
    width={w}
    height={h}
    alt=""
  />
)

let introPlayed = false

export default function Scene({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (reducedMotion()) return
    const el = root.current!
    const mobile = window.matchMedia('(max-width: 700px), (max-width: 900px) and (orientation: portrait)').matches
    let alive = true

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)

      // parallax no scroll (briefing 5.2)
      const depth: [string, number][] = mobile
        ? [['floor', 0], ['cart', 15], ['julia', 25], ['receipt', 40], ['title', 60]]
        : [['floor', 5], ['shadow', 8], ['cart', 15], ['lamp', 15], ['julia', 25], ['receipt', 40], ['title', 60]]
      depth.forEach(([key, pct]) => {
        gsap.to(q(`[data-depth="${key}"]`), {
          y: () => -(pct / 100) * el.offsetHeight * (key === 'title' ? 0.6 : 0.2),
          ...(key === 'title' ? { opacity: 0 } : {}),
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
        })
      })

      // intro (briefing 5.1), no máximo 2,5 s
      if (!introPlayed) {
        // no celular o título já nasce visível (LCP) e não há tela de abertura
        const enter = q('[data-enter]')
        const julia = q('[data-julia]')
        gsap.set([...enter, ...julia], { y: '60vh' })
        if (!mobile) {
          gsap.set(q('[data-line]'), { yPercent: 110 })
          gsap.set(q('[data-veil]'), { display: 'grid' })
        }
        gsap.set(q('[data-light]'), { opacity: 0 })
        preloadScene().then(() => {
          if (!alive) return
          ctx.add(() => {
            const tl = gsap.timeline({ onComplete: () => { introPlayed = true } })
            if (!mobile) {
              tl.to(q('[data-veil]'), { opacity: 0, duration: 0.35, delay: 0.25 }).set(q('[data-veil]'), { display: 'none' })
            }
            tl.to(enter, { y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08 }, mobile ? 0 : '<-0.2')
            if (!mobile) tl.to(q('[data-line]'), { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.1 }, '<0.2')
            tl.to(julia, { y: 0, duration: 1, ease: 'expo.out' }, '<0.15')
              .to(q('[data-light]'), { opacity: 1, duration: 0.4 }, '-=0.45')
          })
        })
      }
    }, el)

    // mouse (briefing 5.3), só em ponteiro fino
    let off = () => {}
    if (window.matchMedia('(pointer: fine)').matches) {
      const layers = gsap.utils.toArray<HTMLElement>('[data-mouse]', el).map((layer) => ({
        amount: Number(layer.dataset.mouse),
        x: gsap.quickTo(layer, 'x', { duration: 0.8, ease: 'power3.out' }),
      }))
      const light = el.querySelector<HTMLElement>('[data-light]')!
      const lx = gsap.quickTo(light, 'x', { duration: 1.2, ease: 'power3.out' })
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5
        layers.forEach((l) => l.x(-nx * 2 * l.amount))
        lx(nx * 30)
      }
      el.addEventListener('pointermove', move)
      off = () => el.removeEventListener('pointermove', move)
    }

    return () => {
      alive = false
      off()
      ctx.revert()
    }
  }, [])

  return (
    <section ref={root} className={s.hero}>
      <div className={s.wall} aria-hidden="true" />
      <div className={s.floor} data-depth="floor" aria-hidden="true" />
      <div className={s.stage}>
        <div className={s.shadows} data-depth="shadow" aria-hidden="true">
          <i className={s.shadowCart} />
          <i className={s.shadowStool} />
        </div>
        <div className={`${s.layer} ${s.lamp}`} style={pos('tag-lamp')} data-depth="lamp">
          <div data-mouse="4"><div data-enter><Img name="tag-lamp" w={150} h={285} sizes="(max-width: 700px) 15vw, 12vw" /></div></div>
        </div>
        <div className={`${s.layer} ${s.cart}`} style={pos('cart-plant')} data-depth="cart">
          <div data-mouse="6"><div data-enter><Img name="cart-plant" w={300} h={340} sizes="(max-width: 700px) 40vw, 23vw" /></div></div>
        </div>
        <div className={`${s.layer} ${s.julia}`} style={pos('julia-base')} data-depth="julia">
          <div data-mouse="8">
            <div data-julia className={s.rel}>
              <Julia />
              <div className={s.light} data-light aria-hidden="true"><i /></div>
            </div>
          </div>
        </div>
        <div className={`${s.layer} ${s.receipt}`} style={pos('receipt')} data-depth="receipt">
          <div data-mouse="12"><div data-enter><Img name="receipt" w={730} h={183} sizes="(max-width: 700px) 108vw, 55vw" /></div></div>
        </div>
      </div>
      <div className={s.title} data-depth="title">{children}</div>
      <div className={s.veil} data-veil aria-hidden="true">02:07</div>
    </section>
  )
}
