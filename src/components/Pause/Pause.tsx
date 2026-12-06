import s from './Pause.module.css'

/** O momento-assinatura: a Fidu pergunta. Usado só 3 vezes por página. */
export default function Pause({ question }: { question: string }) {
  return (
    <div className={s.pause}>
      <span className={s.dot} aria-hidden="true" />
      <p className={s.who}>Fidu</p>
      <p className={s.q}>{question}</p>
    </div>
  )
}
