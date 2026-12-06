import { lazy, Suspense, useEffect, useState } from 'react'
import Hero from '../sections/Hero'

const HomeRest = lazy(() => import('./HomeRest'))
const wakeUp = ['scroll', 'pointerdown', 'pointermove', 'keydown', 'touchstart'] as const

export default function Home() {
  const [rest, setRest] = useState(false)

  // monta o resto no primeiro gesto, ou depois de um tempo parado
  useEffect(() => {
    const load = () => setRest(true)
    // baixa o resto em segundo plano, sem montar
    window.requestIdleCallback?.(() => void import('./HomeRest'))
    const timer = setTimeout(load, 8000)
    wakeUp.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }))
    return () => {
      clearTimeout(timer)
      wakeUp.forEach((e) => window.removeEventListener(e, load))
    }
  }, [])

  return (
    <>
      <Hero />
      <Suspense fallback={<div className="loading" />}>
        {rest ? <HomeRest /> : <div className="loading" />}
      </Suspense>
    </>
  )
}
