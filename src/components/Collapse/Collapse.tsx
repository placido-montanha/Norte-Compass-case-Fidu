import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ScrollTrigger, reducedMotion } from '../../lib/lenis'
import s from './Collapse.module.css'

const DURATION = 450

/** Área que desdobra com altura e opacidade. Fechada, fica `hidden`: fora do foco e do leitor de tela. */
export function Collapse({ id, open, children }: { id: string; open: boolean; children: ReactNode }) {
  const [shown, setShown] = useState(open)
  const [expanded, setExpanded] = useState(open)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const wait = reducedMotion() ? 0 : DURATION + 20
    let frame = 0
    if (open) {
      setShown(true)
      // dois quadros: o primeiro tira o hidden, o segundo dispara a transição
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setExpanded(true)) })
    } else {
      setExpanded(false)
    }
    const timer = setTimeout(() => {
      if (open) setExpanded(true)
      else setShown(false)
      // a altura da página mudou: o celular fixo e a faixa de tecnologia precisam recalcular
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, wait)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
  }, [open])

  return (
    <div id={id} className={`${s.collapse} ${expanded ? s.expanded : ''}`} hidden={!shown} inert={!open}>
      <div className={s.inner}>{children}</div>
    </div>
  )
}

export function Toggle({ open, controls, onClick, label, closeLabel }: { open: boolean; controls: string; onClick: () => void; label: string; closeLabel: string }) {
  return (
    <button type="button" className={s.toggle} aria-expanded={open} aria-controls={controls} onClick={onClick}>
      {open ? closeLabel : label}
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
