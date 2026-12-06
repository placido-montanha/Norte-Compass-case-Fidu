import { useEffect, useState } from 'react'
import { boxes } from '../Scene/layers'
import { reducedMotion } from '../../lib/lenis'

// posição do polegar relativa à caixa da Júlia
const j = boxes['julia-base']
const t = boxes.thumb
const style = {
  position: 'absolute' as const,
  left: `${((t.left - j.left) / j.width) * 100}%`,
  top: `${((t.top - j.top) / j.height) * 100}%`,
  width: `${(t.width / j.width) * 100}%`,
}

/** Stop-motion do polegar. Com `frame` é controlado pelo scroll; sem ele, rola o feed a cada 2 a 4 s. */
export default function Flipbook({ frame }: { frame?: number }) {
  const [auto, setAuto] = useState(0)
  useEffect(() => {
    if (frame !== undefined || reducedMotion()) return
    let timer: number
    const step = (i: number) => {
      setAuto(i % 4)
      timer = window.setTimeout(() => step((i % 4) + 1), i % 4 === 0 ? 2000 + Math.random() * 2000 : 110)
    }
    timer = window.setTimeout(() => step(1), 2500)
    return () => clearTimeout(timer)
  }, [frame])
  const current = frame ?? auto
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <img key={i} src={`/assets/scene/julia/thumb-${i + 1}.webp`} alt="" style={{ ...style, opacity: i === current ? 1 : 0 }} />
      ))}
    </>
  )
}
