import { useId, useRef, useState } from 'react'
import { ui, type Report } from '../../content/story'
import { scrollToElement } from '../../lib/lenis'
import { Collapse, Toggle } from '../Collapse/Collapse'
import s from './Clipping.module.css'

export default function Clipping({ report, tilt = -1.2 }: { report: Report; tilt?: number }) {
  const long = !!report.paragraphs
  const [open, setOpen] = useState(false)
  const headline = useRef<HTMLHeadingElement>(null)
  const id = useId()

  function toggle() {
    // ao fechar, volta até a manchete
    if (open) scrollToElement(headline.current!)
    setOpen(!open)
  }

  return (
    <article className={`${s.clip} ${long ? s.long : ''}`} style={{ rotate: `${long ? tilt / 3 : tilt}deg` }} data-reveal>
      <p className={s.meta}><strong>{report.outlet}</strong><span>{report.date}</span></p>
      <h3 ref={headline} lang={report.title.startsWith('Brazilian') ? 'en' : undefined}>{report.title}</h3>
      {report.dek && <p className={s.dek}>{report.dek}</p>}
      {report.body && <p className={s.body}>{report.body}</p>}
      {long && (
        <>
          {report.takeaway && <p className={s.takeaway}>{report.takeaway}</p>}
          <Collapse id={id} open={open}>
            <div className={s.columns}>
              {report.paragraphs!.map((p) => <p key={p}>{p}</p>)}
              {report.quote && (
                <blockquote className={s.quote}>
                  <p>"{report.quote.text}"</p>
                  <cite>{report.quote.who}</cite>
                </blockquote>
              )}
              {report.closing && <p>{report.closing}</p>}
              {report.box && (
                <aside className={s.box}>
                  <p className={s.boxTitle}>{report.box.title}</p>
                  <ol>{report.box.items.map((i) => <li key={i}>{i}</li>)}</ol>
                </aside>
              )}
            </div>
          </Collapse>
          <Toggle open={open} controls={id} onClick={toggle} label={ui.readArticle} closeLabel={ui.close} />
        </>
      )}
    </article>
  )
}
