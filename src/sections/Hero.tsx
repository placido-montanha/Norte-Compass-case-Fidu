import { Link } from 'react-router-dom'
import Scene from '../components/Scene/Scene'
import { site } from '../content/numbers'
import s from './sections.module.css'

export default function Hero() {
  return (
    <Scene>
      <h1 className={s.heroTitle}>
        <span className={s.mask}><span data-line>{site.heroLines[0]}</span></span>{' '}
        <span className={s.mask}><span data-line>{site.heroLines[1]}</span></span>{' '}
        <span className={s.mask}><span data-line><em>{site.heroLines[2]}</em></span></span>
      </h1>
      <p className={s.tagline}>{site.tagline}</p>
      <Link className="btn" to="/historia">{site.heroCta}</Link>
    </Scene>
  )
}
