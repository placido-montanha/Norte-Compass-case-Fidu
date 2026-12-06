import SplitReveal from '../components/SplitReveal/SplitReveal'
import { products, site } from '../content/numbers'
import s from './sections.module.css'

export default function Products() {
  return (
    <section className="section" id="o-que-fazemos">
      <div className="wrap">
        <p className="md">{site.productsLabel}</p>
        <SplitReveal as="h2" className="big">{site.productsTitle} <em>{site.productsTitleEm}</em></SplitReveal>
        <ul className={s.products}>
          {products.map((p) => (
            <li key={p.name}>
              <h3>{p.name}</h3>
              <p>{p.what}</p>
              <p className={s.example}>{p.example}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
