import { useEffect, useRef, useState } from 'react'
import Julia from '../components/Scene/Julia'
import Pause from '../components/Pause/Pause'
import { opening } from '../content/story'
import { ScrollTrigger, reducedMotion } from '../lib/lenis'
import s from './sections.module.css'

// 7 mudanças, uma a cada terço de tela: as 3 frases da cena, a pausa, o bloqueio, a manhã e o corte
const STEPS = opening.scene.length + 4
const AFTER = opening.scene.length

/** A noite de 4 de março: a cena avança com o scroll, com barra de progresso. */
export default function Night({ first = false, sheet = false }: { first?: boolean; sheet?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [still] = useState(reducedMotion)
  const [step, setStep] = useState(0)
  const [frame, setFrame] = useState(0)
  const Title = first ? 'h1' : 'h2'

  useEffect(() => {
    if (still) return
    const fills = bar.current!.querySelectorAll<HTMLElement>('b')
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        const next = Math.min(STEPS - 1, Math.floor(progress * STEPS))
        // a barra anda a cada pixel, mesmo entre um passo e outro
        fills.forEach((f, i) => { f.style.transform = `scaleX(${Math.min(1, Math.max(0, progress * STEPS - i))})` })
        setStep(next)
        // o polegar rola o feed e para quando a pausa chega
        setFrame(next < AFTER ? Math.floor(progress * 48) % 4 : 0)
      },
    })
    return () => trigger.kill()
  }, [still])

  const beat = (visible: boolean) => `${s.beat} ${still || visible ? s.on : ''}`

  return (
    <section ref={ref} id="comeco-da-historia" tabIndex={-1} className={`${s.night} ${sheet ? s.sheet : ''} ${still ? s.still : ''}`} style={{ '--steps': STEPS } as React.CSSProperties} aria-label={`${opening.title} ${opening.titleEm}`}>
      <div className={`${s.pin} ${!still && step >= AFTER ? s.paused : ''}`}>
        <div className={s.glow} aria-hidden="true" />
        <div className={s.nightText}>
          <p className="mono">{opening.date} · {opening.time}</p>
          <Title className={s.nightTitle}>{opening.title} <em>{opening.titleEm}</em></Title>
          <div className={s.beats}>
            <div className={beat(step < AFTER)}>
              {opening.scene.map((l, i) => <p key={l} className={`${s.line} ${still || step >= i ? s.lineOn : ''}`}>{l}</p>)}
            </div>
            <div className={beat(step === AFTER)}><Pause question={opening.question} /></div>
            <div className={beat(step === AFTER + 1)}>
              <p>{opening.closes}</p>
              <p>{opening.blocked} <strong className={s.blocked}>{opening.blockedWord}</strong></p>
            </div>
            <div className={beat(step === AFTER + 2)}>
              <p className="mono">{opening.morningLabel}</p>
              <p className={s.notification}><b>Fidu · Claim</b>{opening.morning}</p>
            </div>
            <div className={beat(step === AFTER + 3)}><p className={s.cut}>{opening.cut}</p></div>
          </div>
        </div>
        <div className={s.nightJulia}>
          <div className={s.juliaBox}><Julia frame={still ? 0 : frame} /></div>
        </div>
        {!still && (
          <div ref={bar} className={s.progress} aria-hidden="true">
            {Array.from({ length: STEPS }, (_, i) => <i key={i}><b /></i>)}
          </div>
        )}
      </div>
    </section>
  )
}
