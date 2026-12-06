import { useState } from 'react'
import { Link } from 'react-router-dom'
import { founderLetter, objections, plans, revenue } from '../content/numbers'
import { report as r } from '../content/report'
import R from './Relatorio.module.css'
import s from './pages.module.css'

// fixed exchange rate for the whole site: US$ 1 = R$ 5.50
const RATE = 5.5

function money(value: number) {
  const n = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 1 })
  const big = (v: number) => (v >= 1e9 ? `${n(v / 1e9)} billion` : `${n(v / 1e6)} million`)
  return { brl: `R$ ${big(value)}`, usd: `(about $${big(value / RATE)})` }
}

function Calculator() {
  const c = r.calc
  const [share, setShare] = useState(c.defaultShare)
  const [arpu, setArpu] = useState(c.defaultArpu)
  const users = c.market * (share / 100)
  const fmt = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 1 })
  const total = money(users * arpu * 12)
  return (
    <div className={s.calc}>
      <p className={s.badge}>{c.badge}</p>
      <label htmlFor="share">{c.shareLabel} <b>{fmt(share)}%</b></label>
      <input id="share" type="range" min={1} max={40} step={0.5} value={share} onChange={(e) => setShare(Number(e.target.value))} />
      <label htmlFor="arpu">{c.arpuLabel} <b>R$ {arpu.toLocaleString('en-US', { minimumFractionDigits: 2 })}</b></label>
      <input id="arpu" type="range" min={1} max={20} step={0.5} value={arpu} onChange={(e) => setArpu(Number(e.target.value))} />
      <output htmlFor="share arpu">
        <span>{total.brl}</span><small>{total.usd}</small> {c.perYear} {fmt(users / 1e6)} {c.millionPeople}
      </output>
      <p className="mono">{c.note}</p>
    </div>
  )
}

function Columns({ data, unit }: { data: [string, number][]; unit?: string }) {
  const max = Math.max(...data.map(([, v]) => v))
  return (
    <div className={R.columns} role="img" aria-label={data.map(([k, v]) => `${k}: ${v}${unit ?? ''}`).join(', ')}>
      {data.map(([k, v]) => (
        <div key={k} className={R.col}>
          <b>{v.toLocaleString('en-US')}</b>
          <i style={{ '--v': `${(v / max) * 100}%` } as React.CSSProperties} />
          <span>{k}</span>
        </div>
      ))}
    </div>
  )
}

function Bars({ data, max = 100, suffix = '%' }: { data: { label: string; pct: number; note?: string }[]; max?: number; suffix?: string }) {
  return (
    <ul className={R.bars}>
      {data.map((d) => (
        <li key={d.label}>
          <span className={R.barLabel}>{d.label}{d.note && <small>{d.note}</small>}</span>
          <span className={R.track}><i style={{ width: `${(d.pct / max) * 100}%` }} /></span>
          <b>{d.pct.toLocaleString('en-US')}{suffix}</b>
        </li>
      ))}
    </ul>
  )
}

export default function Relatorio() {
  return (
    <div className={R.page}>
      <header className={R.hero}>
        <p className="md">{r.kicker}</p>
        <h1 className={R.title}>{r.title} <em>{r.titleEm}</em></h1>
        <p className={R.sub}>{r.sub}</p>
        <dl className={R.headline}>
          {r.headline.map((h) => <div key={h.label}><dd>{h.value}</dd><dt>{h.label}</dt></div>)}
        </dl>
      </header>

      <section className={R.letter}>
        <p className="md">{r.founderLabel}</p>
        {founderLetter.map((p) => <p key={p}>{p}</p>)}
        <p className={R.sign}>{r.founderSign}</p>
      </section>

      <section className={R.block}>
        <h2>{r.adsPerDay.title}</h2>
        <p className={R.lead}>{r.adsPerDay.lead}</p>
        <Columns data={r.adsPerDay.data} />
        <p className={R.caption}>{r.adsPerDay.caption}</p>
      </section>

      <section className={R.block}>
        <h2>{r.levels.title}</h2>
        <p className={R.lead}>{r.levels.lead}</p>
        <Bars data={r.levels.data} />
        <p className={R.caption}>{r.levels.caption}</p>
        <p className={R.insight}>{r.levels.insight}</p>
      </section>

      <section className={R.block}>
        <h2>{r.pause.title}</h2>
        <p className={R.lead}>{r.pause.lead}</p>
        <Bars data={r.pause.data} />
        <p className={R.insight}>{r.pause.insight}</p>
      </section>

      <section className={`${R.block} ${R.dark}`}>
        <h2>{r.brands.title}</h2>
        <p className={R.lead}>{r.brands.lead}</p>
        <Bars data={r.brands.data} max={7} />
        <p className={R.caption}>{r.brands.caption}</p>
        <p className={R.insight}>{r.brands.insight}</p>
      </section>

      <section className={R.block}>
        <h2>{r.banks.title}</h2>
        <dl className={R.headline}>
          {r.banks.stats.map((h) => <div key={h.label}><dd>{h.value}</dd><dt>{h.label}</dt></div>)}
        </dl>
      </section>

      <section className={R.block}>
        <h2>{r.usa.title}</h2>
        <p className={R.lead}>{r.usa.lead}</p>
        <Columns data={r.usa.data} />
        <p className={R.caption}>{r.usa.caption}</p>
        <p className={R.insight}>{r.usa.insight}</p>
      </section>

      <section className={R.block}>
        <h2>{r.whoPays}</h2>
        <table className={s.table}>
          <thead className="mono"><tr><th scope="col">{r.line}</th><th scope="col">{r.priceLogic}</th></tr></thead>
          <tbody>
            {plans.map((p) => <tr key={p.line}><th scope="row">{p.line}</th><td><b>{p.price}</b><br />{p.logic}</td></tr>)}
          </tbody>
        </table>
        <h3 className={R.h3}>{r.revenueTitle}</h3>
        <Bars data={revenue.map((x) => ({ label: x.label, pct: x.pct }))} />
        {objections.map((o) => <div key={o.q}><h3 className={R.h3}>{o.q}</h3><p>{o.a}</p></div>)}
      </section>

      <section className={R.block}>
        <h2>{r.howMuch}</h2>
        <Calculator />
      </section>

      <section className={R.block}>
        <h2>{r.trust}</h2>
        <ul className={R.logos}>{r.partners.map((p) => <li key={p}>{p}</li>)}</ul>
        <p className={R.caption}>{r.trustMore}</p>
      </section>

      <section className={R.block}>
        <h2>{r.methodTitle}</h2>
        <p className={R.caption}>{r.method}</p>
        <p className={R.caption}>{r.fiction}</p>
      </section>

      <section className={R.closing}>
        <p>{r.closing}</p>
        <Link to="/produto" className="btn">{r.seeFidu}</Link>
      </section>
    </div>
  )
}
