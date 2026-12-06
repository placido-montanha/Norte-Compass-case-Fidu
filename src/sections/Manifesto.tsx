import SplitReveal from '../components/SplitReveal/SplitReveal'
import { site, thesis, whatItIs } from '../content/numbers'
import s from './sections.module.css'

export default function Manifesto() {
  return (
    <section className={`section ${s.thesis}`}>
      <div className="wrap">
        <p className="md">{site.thesisLabel}</p>
        <div className={s.thesisGrid}>
          <SplitReveal as="h2" className={s.thesisTitle}>{thesis}</SplitReveal>
          <SplitReveal className={s.thesisText}>{whatItIs}</SplitReveal>
        </div>
      </div>
    </section>
  )
}
