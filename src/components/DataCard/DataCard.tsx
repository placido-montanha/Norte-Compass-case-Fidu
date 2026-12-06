import { ui, type RealData } from '../../content/story'
import s from './DataCard.module.css'

// reveal=false dentro de áreas dobráveis, que já têm a própria animação
export default function DataCard({ data, reveal = true }: { data: RealData; reveal?: boolean }) {
  return (
    <article className={s.card} data-reveal={reveal || undefined}>
      <p className={s.badge}>{ui.realData}</p>
      <p className={s.text}>{data.text}</p>
      <a href={data.url} target="_blank" rel="noreferrer">{ui.source}: {data.source} ↗</a>
    </article>
  )
}
