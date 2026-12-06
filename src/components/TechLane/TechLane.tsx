import { techAssumption, ui, type Tech } from '../../content/story'
import s from './TechLane.module.css'

// Escala logarítmica: US$ 45 por minuto (2025) = barra cheia, US$ 0,000001 = barra vazia.
const MAX = Math.log10(45)
const MIN = Math.log10(0.000001)
const width = (cost: number) => Math.max(2, ((Math.log10(cost) - MIN) / (MAX - MIN)) * 100)

function price(cost: number) {
  if (cost >= 0.01) return `$${cost.toFixed(2)}`
  const perDollar = Math.round(1 / cost)
  return perDollar >= 1000
    ? `${Math.round(perDollar / 1000).toLocaleString('en-US')}K min per $1`
    : `${perDollar.toLocaleString('en-US')} min per $1`
}

export default function TechLane({ tech, first }: { tech: Tech; first?: boolean }) {
  return (
    <aside className={s.lane} aria-label={ui.technology} data-reveal>
      <div className={s.top}>
        <span className={s.label}>{ui.technology}</span>
        <span className={tech.real ? s.real : s.proj}>{tech.real ? ui.realData : ui.projection}</span>
      </div>
      <p className={s.headline}>{tech.headline}</p>
      <div className={s.meter}>
        <span className={s.what}>{ui.oneMinute}</span>
        <span className={s.value}>{price(tech.cost)}</span>
      </div>
      <div className={s.track} aria-hidden="true"><i style={{ width: `${width(tech.cost)}%` }} /></div>
      {tech.sources && (
        <p className={s.sources}>
          {tech.sources.map((src) => (
            <a key={src.url} href={src.url} target="_blank" rel="noreferrer">{ui.source}: {src.source} ↗</a>
          ))}
        </p>
      )}
      {first && <p className={s.assumption}>{techAssumption}</p>}
    </aside>
  )
}
