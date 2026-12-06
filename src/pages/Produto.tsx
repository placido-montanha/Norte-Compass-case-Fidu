import { useEffect, useState } from 'react'
import { products, site } from '../content/numbers'
import demo from '../content/demo.json'
import { reducedMotion } from '../lib/lenis'
import s from './pages.module.css'

export default function Produto() {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => !reducedMotion())
  const current = demo[step]
  const go = (i: number) => { setStep(i % demo.length); setPlaying(false) }

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setStep((step + 1) % demo.length), 4500)
    return () => clearTimeout(timer)
  }, [step, playing])

  return (
    <div className={`page night ${s.product}`}>
      <div className={`wrap ${s.split}`}>
        <div>
          <p className="md">{site.productLabel}</p>
          <h1 className="big">{site.productTitle} <em>{site.productTitleEm}</em></h1>
          <ol className={s.steps}>
            {demo.map((d, i) => (
              <li key={d.product}>
                <button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => go(i)}>
                  <span className="mono">{d.time}</span> {d.product}
                </button>
                <p>{products.find((p) => p.name === d.product)!.what}</p>
              </li>
            ))}
          </ol>
          <button type="button" className="btn ghost" onClick={() => setPlaying(!playing)}>{playing ? site.demoPause : site.demoPlay}</button>
        </div>
        <div className={s.phone} role="region" aria-label={site.demoRegion} aria-live={playing ? 'off' : 'polite'}>
          <div className={s.screen} key={step}>
            <p className={s.clock}>{current.time}</p>
            <div className={`${s.alert} ${current.product === 'Shield' ? s.amber : ''}`}>
              <p className="mono">Fidu · {current.product}</p>
              <p className={s.alertTitle}>{current.title}</p>
              {current.rows.map(([label, value]) => (
                <p key={label} className={s.row}><span>{label}</span><b>{value}</b></p>
              ))}
              <div className={s.actions}>
                <button type="button" className={s.primary} onClick={() => go(step + 1)}>{current.action}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
