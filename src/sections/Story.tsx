import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Clipping from '../components/Clipping/Clipping'
import DataCard from '../components/DataCard/DataCard'
import MoreData from '../components/DataCard/MoreData'
import Feed from '../components/Feed/Feed'
import Pause from '../components/Pause/Pause'
import TechLane from '../components/TechLane/TechLane'
import SplitReveal from '../components/SplitReveal/SplitReveal'
import YearCounter from '../components/YearCounter/YearCounter'
import { closing, pause2030, stations, ui, type RealData } from '../content/story'
import { numbers } from '../content/numbers'
import { gsap, ScrollTrigger, reducedMotion } from '../lib/lenis'
import s from './sections.module.css'

// com algum cartão marcado como featured, os outros ficam dobrados
function Sources({ data }: { data: RealData[] }) {
  const marked = data.some((d) => d.featured)
  const shown = marked ? data.filter((d) => d.featured) : data
  const rest = marked ? data.filter((d) => !d.featured) : []
  return (
    <>
      <div className={s.cards}>{shown.map((d) => <DataCard key={d.url} data={d} />)}</div>
      {rest.length > 0 && <MoreData data={rest} label={ui.moreSources(rest.length)} className={`${s.cards} ${s.moreCards}`} />}
    </>
  )
}

export default function Story({ endTo }: { endTo: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [inside, setInside] = useState(false)

  useEffect(() => {
    const root = ref.current!
    const ctx = gsap.context(() => {
      ScrollTrigger.create({ trigger: root.firstElementChild, start: 'top 50%', end: 'bottom 60%', onToggle: (t) => setInside(t.isActive) })
      gsap.utils.toArray<HTMLElement>('[data-station]', root).forEach((el, i) => {
        ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (t) => t.isActive && setActive(i) })
      })
      if (reducedMotion()) return
      gsap.utils.toArray<HTMLElement>('[data-reveal]', root).forEach((item) => {
        // 2029 é o ponto baixo: ritmo mais lento
        const slow = item.closest('[data-station="2029"]') !== null
        gsap.from(item, { y: 36, opacity: 0, duration: slow ? 0.9 : 0.6, ease: slow ? 'power2.out' : 'expo.out', scrollTrigger: { trigger: item, start: 'top 96%', once: true } })
      })
    }, root)
    // as fontes mudam a altura do texto: recalcula as posições
    document.fonts.ready.then(() => ScrollTrigger.refresh())
    // qualquer mudança de altura (matéria aberta, fontes, imagem) recalcula as posições
    let height = document.body.offsetHeight
    let timer = 0
    const observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return
      height = document.body.offsetHeight
      clearTimeout(timer)
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200)
    })
    observer.observe(document.body)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
      ctx.revert()
    }
  }, [])

  return (
    <div ref={ref} className={s.story}>
      <div className={`${s.storyGrid} ${stations[active].year === 2029 ? s.onCold : stations[active].year === 2032 ? s.onDark : ''}`}>
        <div>
          {stations.map((st) => (
            <section key={st.id} id={`ano-${st.id}`} data-station={st.id} className={`${s.station} ${st.year === 2029 ? s.cold : ''} ${st.year === 2032 ? s.dark : ''}`}>
              <p className={s.year} aria-hidden="true">{st.year}</p>
              <h2 className="md">{st.year} · {st.heading}</h2>
              <TechLane tech={st.tech} first={st.year === 2026} />
              <SplitReveal className={s.mark}>{st.mark}</SplitReveal>
              {st.explain && (
                <aside className={s.explain} data-reveal>
                  <p className="mono">{st.explain.label}</p>
                  <p>{st.explain.text}</p>
                </aside>
              )}
              <div className={s.inlineFeed}><Feed kind={st.feed} compact /></div>
              {st.data && <Sources data={st.data} />}
              {st.pattern && (
                <div className={s.pattern} data-reveal>
                  <h3 className={s.patternTitle}>{st.pattern.title}</h3>
                  {st.pattern.intro && <p className={s.patternIntro}>{st.pattern.intro}</p>}
                  <p className={s.bet}>{st.pattern.bet}</p>
                  <MoreData data={st.pattern.data} label={ui.seeData} className={`${s.cards} ${s.moreCards}`} />
                </div>
              )}
              {st.reports?.map((r, i) => <Clipping key={r.title} report={r} tilt={i % 2 ? 1.4 : -1.2} />)}
              {st.note && (
                <blockquote className={s.note} data-reveal>
                  <p>{st.note}</p>
                  <cite>founder’s note</cite>
                </blockquote>
              )}
              {st.after && <SplitReveal className={s.after}>{st.after}</SplitReveal>}
              {st.afterExplain && (
                <aside className={s.explain} data-reveal>
                  <p className="mono">{st.afterExplain.label}</p>
                  <p>{st.afterExplain.text}</p>
                </aside>
              )}
              {st.year === 2030 && <div className={s.pauseSlot} data-reveal><Pause question={pause2030} /></div>}
            </section>
          ))}
        </div>
        <div className={s.phoneColumn}>
          <div className={s.phoneSticky}><Feed kind={stations[active].feed} /></div>
        </div>
      </div>

      <section className={s.today}>
        <div className="wrap">
          <h2 className="md">{ui.today}</h2>
          <p className={s.mark}>{ui.todayLine}</p>
          <dl className={s.numbers}>
            {numbers.map((n) => (
              <div key={n.label} data-reveal><dt>{n.label}</dt><dd>{n.value}</dd></div>
            ))}
          </dl>
          <div className={s.final}>
            <Pause question={closing} />
            <Link className="btn" to={endTo}>{ui.meet}</Link>
          </div>
        </div>
      </section>
      <YearCounter year={stations[active].year} visible={inside} />
    </div>
  )
}
