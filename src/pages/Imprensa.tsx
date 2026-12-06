import { article } from '../content/press'
import { site } from '../content/numbers'
import s from './Imprensa.module.css'

export default function Imprensa() {
  const a = article
  return (
    <div className={`page ${s.paper}`}>
      <article className={s.article}>
        <header className={s.masthead}>
          <p className={s.outlet}>{a.outlet}</p>
          <p className="mono">{a.section} · {a.date}</p>
        </header>
        <h1 className={s.title}>{a.title}</h1>
        <p className={s.dek}>{a.dek}</p>
        <p className={`mono ${s.byline}`}>{a.byline} · {a.readTime}</p>
        <div className={s.columns}>
          <aside className={s.facts} aria-label={site.pressNumbersLabel}>
            <p className="mono">{site.pressNumbers}</p>
            <dl>
              {a.facts.map(([v, l]) => <div key={l}><dt>{l}</dt><dd>{v}</dd></div>)}
            </dl>
          </aside>
          <div className={s.body}>
            {a.body.map((b, i) =>
              b.type === 'photo' ? (
                <figure key={i} className={s.figure}>
                  <img src={a.photo.src} alt={a.photo.alt} loading="lazy" />
                  <figcaption className="mono">{a.photo.caption}</figcaption>
                </figure>
              )
              : b.type === 'h' ? <h2 key={i}>{b.text}</h2>
              : b.type === 'quote' ? <blockquote key={i}><p>"{b.text}"</p><cite className="mono">{b.who}</cite></blockquote>
              : <p key={i}>{b.text}</p>,
            )}
          </div>
        </div>
        <p className={`mono ${s.disclaimer}`}>{a.disclaimer}</p>
      </article>
    </div>
  )
}
