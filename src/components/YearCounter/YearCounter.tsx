import s from './YearCounter.module.css'

export default function YearCounter({ year, visible }: { year: number; visible: boolean }) {
  return (
    <div className={`${s.counter} ${visible ? s.on : ''}`} aria-hidden="true">
      {String(year).split('').map((digit, i) => (
        <span key={i} className={s.window}>
          <span className={s.reel} style={{ transform: `translateY(-${Number(digit) * 10}%)` }}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <b key={n}>{n}</b>)}
          </span>
        </span>
      ))}
    </div>
  )
}
