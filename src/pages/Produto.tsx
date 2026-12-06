import { useEffect, useRef, useState } from 'react'
import { products, site } from '../content/numbers'
import demoData from '../content/demo.json'
import { reducedMotion, scrollToTarget } from '../lib/lenis'
import s from './pages.module.css'

type Step = {
  product: string
  time: string
  title: string
  rows: string[][]
  actions: string[]
  hidden?: { label: string; text: string }
}
const steps = demoData.steps as Step[]
const { ad, bought } = demoData

// Shield tem três momentos: o anúncio sozinho, o alerta por cima dele e, se a pessoa compra mesmo assim, o aviso de compra.
type Phase = 'ad' | 'alert' | 'bought'

export default function Produto() {
  const [step, setStep] = useState(0)
  // com movimento reduzido não há animação: a primeira cena já nasce completa
  const [phase, setPhase] = useState<Phase>(() => (reducedMotion() ? 'alert' : 'ad'))
  const phone = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLParagraphElement>(null)
  const ran = useRef(reducedMotion())
  const touched = useRef(false)
  const fromList = useRef(false)

  // única animação automática: roda uma vez quando o celular entra na tela e para na escolha
  useEffect(() => {
    if (ran.current) return
    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || ran.current) return
      ran.current = true
      io.disconnect()
      timer = window.setTimeout(() => setPhase((p) => (p === 'ad' ? 'alert' : p)), 1400)
    }, { threshold: 0.5 })
    io.observe(phone.current!)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [])

  // o foco vai para o título do card a cada troca de passo (não na carga da página)
  // vindo da lista, o card também precisa ficar visível abaixo do cabeçalho (no celular ele fica abaixo da lista)
  useEffect(() => {
    if (!touched.current) return
    const el = title.current
    el?.focus({ preventScroll: true })
    if (el && fromList.current) {
      const top = (document.querySelector('header')?.getBoundingClientRect().bottom ?? 0) + 16
      const r = el.getBoundingClientRect()
      if (r.top < top || r.bottom > window.innerHeight - 16) scrollToTarget(el, top)
    }
    fromList.current = false
  }, [step, phase])

  const go = (i: number) => {
    touched.current = true
    ran.current = true
    const next = ((i % steps.length) + steps.length) % steps.length
    setStep(next)
    if (next === 0) setPhase('alert')
  }
  const act = (index: number) => {
    touched.current = true
    ran.current = true
    if (step === 0 && phase !== 'bought' && index === 1) setPhase('bought')
    else go(step + 1)
  }

  const current = steps[step]
  const shield = step === 0
  const showAlert = !shield || phase !== 'ad'
  const showBought = shield && phase === 'bought'
  const actions = showBought ? [bought.action] : current.actions

  return (
    <div className={`page night ${s.product}`}>
      <div className={`wrap ${s.split}`}>
        <div>
          <p className="md">{site.productLabel}</p>
          <h1 className="big">{site.productTitle} <em>{site.productTitleEm}</em></h1>
          <ol className={s.steps}>
            {steps.map((d, i) => (
              <li key={d.product}>
                <button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => { fromList.current = true; go(i) }}>
                  <span className="mono">{d.time}</span> {d.product}
                </button>
                <p>{products.find((p) => p.name === d.product)!.what}</p>
              </li>
            ))}
          </ol>
        </div>
        <div ref={phone} className={s.phone} role="region" aria-label={site.demoRegion}>
          <div className={s.screen} key={step}>
            <p className={`${s.clock} ${shield ? s.clockSmall : ''}`}>{current.time}</p>
            <div className={s.stack}>
              {shield && (
                <div className={s.ad}>
                  <p className="mono">{ad.kicker}</p>
                  <p className={s.adTitle}>{ad.title}</p>
                  <span className={s.urgency}>{ad.urgency}</span>
                </div>
              )}
              {showAlert && (
                <div className={`${s.alert} ${shield && !showBought ? s.amber : ''} ${shield ? s.alertIn : ''}`}>
                  <p className="mono">Fidu · {current.product}</p>
                  <p ref={title} tabIndex={-1} className={s.alertTitle}>{showBought ? bought.title : current.title}</p>
                  {current.hidden && (
                    <p className={s.hiddenText}><span>{current.hidden.label}</span> <b>{current.hidden.text}</b></p>
                  )}
                  {!showBought && current.rows.map(([label, value]) => (
                    <p key={label} className={s.row}><span>{label}</span><b>{value}</b></p>
                  ))}
                  <div className={s.actions}>
                    {actions.map((label, i) => (
                      <button key={label} type="button" className={i === 0 ? s.primary : undefined} onClick={() => act(i)}>{label}</button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
