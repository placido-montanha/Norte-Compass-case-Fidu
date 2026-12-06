import { lazy, Suspense, useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { scrollToTop, startLenis } from './lib/lenis'
import Header from './components/Header/Header'
import Home from './pages/Home'
import { site } from './content/numbers'

const Historia = lazy(() => import('./pages/Historia'))
const Produto = lazy(() => import('./pages/Produto'))
const Relatorio = lazy(() => import('./pages/Relatorio'))
const Imprensa = lazy(() => import('./pages/Imprensa'))

const titles: Record<string, string> = {
  '/': site.title,
  '/historia': 'Our story · Fidu',
  '/produto': 'Product · Fidu',
  '/relatorio-2035': 'Fidu Research 2035',
  '/imprensa': 'In the press · Fidu',
}

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => startLenis(), [])
  useEffect(() => {
    scrollToTop()
    document.title = titles[pathname] ?? titles['/']
  }, [pathname])

  return (
    <>
      <a className="skip" href="#conteudo">{site.skip}</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Suspense fallback={<div className="loading" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/produto" element={<Produto />} />
            <Route path="/relatorio-2035" element={<Relatorio />} />
            <Route path="/imprensa" element={<Imprensa />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="footer">
        <p>{site.footer}</p>
        <Link to="/imprensa">{site.inPress}</Link>
      </footer>
    </>
  )
}
