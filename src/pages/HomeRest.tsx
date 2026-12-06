import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import IntroVideo from '../components/IntroVideo/IntroVideo'
import Manifesto from '../sections/Manifesto'
import Night from '../sections/Night'
import Story from '../sections/Story'
import Products from '../sections/Products'
import SplitReveal from '../components/SplitReveal/SplitReveal'
import { plans, site, testimonial } from '../content/numbers'
import { ScrollTrigger } from '../lib/lenis'
import s from './pages.module.css'

// tudo abaixo do hero, carregado depois da primeira pintura
export default function HomeRest() {
  useEffect(() => ScrollTrigger.refresh(), [])
  return (
    <>
      <Manifesto />
      <IntroVideo sheet />
      <Night />
      <Story endTo="/produto" />
      <Products />
      <section className="section">
        <div className={`wrap ${s.split}`}>
          <figure className={s.quote}>
            <blockquote><SplitReveal>"{testimonial.quote}"</SplitReveal></blockquote>
            <figcaption className="mono">{testimonial.who}</figcaption>
          </figure>
          <div>
            <h2 className="md">{site.banksLabel}</h2>
            <p>{plans[3].logic}</p>
            <p>{site.banksLine}</p>
          </div>
        </div>
      </section>
      <section className={`section night ${s.cta}`}>
        <h2 className="big">{site.ctaTitle} <em>{site.ctaTitleEm}</em></h2>
        <Link className="btn" to="/produto">{site.ctaButton}</Link>
      </section>
    </>
  )
}
