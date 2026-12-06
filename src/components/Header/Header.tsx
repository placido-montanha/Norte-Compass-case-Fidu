import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { menuText, site } from '../../content/numbers'
import { stopScroll } from '../../lib/lenis'
import s from './Header.module.css'

const MENU_ID = 'menu-principal'
const FOCUSABLE = 'a[href], button:not([disabled])'

export default function Header() {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const wasOpen = useRef(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  // trava o scroll, isola o resto da página e cuida do foco
  useEffect(() => {
    stopScroll(open)
    document.documentElement.classList.toggle('menu-open', open)
    document.querySelectorAll<HTMLElement>('main, footer, .skip').forEach((el) => { el.inert = open })
    let frame = 0
    if (open) frame = requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>('a')?.focus())
    else if (wasOpen.current) toggle.current?.focus()
    wasOpen.current = open
    return () => cancelAnimationFrame(frame)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Tab não sai do cabeçalho enquanto o menu está aberto
  function trap(e: KeyboardEvent) {
    if (!open || e.key !== 'Tab') return
    const items = [...header.current!.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.getClientRects().length)
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }

  // clique fora das linhas do menu fecha
  function clickOutside(e: MouseEvent) {
    if (!(e.target as HTMLElement).closest('a')) setOpen(false)
  }

  const onMenuOnlyPage = ['/relatorio-2035', '/imprensa'].includes(pathname)

  return (
    <header ref={header} className={s.header} onKeyDown={trap}>
      <Link to="/historia" className={s.banner}>
        {site.bannerLead} <span>{site.bannerLink}</span>
      </Link>
      <div className={s.bar}>
        <Link to="/" className={s.logo}>Fidu<i aria-hidden="true" /></Link>
        <nav aria-label={site.navLabel} className={s.nav}>
          <NavLink to="/historia">{site.navStory}</NavLink>
          <NavLink to="/produto">{site.navProduct}</NavLink>
          <button
            ref={toggle}
            type="button"
            className={`${s.toggle} ${onMenuOnlyPage ? s.current : ''} ${open ? s.isOpen : ''}`}
            aria-expanded={open}
            aria-controls={MENU_ID}
            aria-label={open ? menuText.close : menuText.open}
            onClick={() => setOpen(!open)}
          >
            <span className={s.burger} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </nav>
      </div>
      <div ref={panel} id={MENU_ID} className={`${s.overlay} ${open ? s.open : ''}`} role="dialog" aria-modal="true" aria-label={menuText.dialog} inert={!open} onClick={clickOutside}>
        <ol className={s.list}>
          {menuText.items.map(([to, label], i) => (
            <li key={to} style={{ '--i': i } as React.CSSProperties}>
              <NavLink to={to} end onClick={() => setOpen(false)}>
                <span className={s.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ol>
        <p className={s.place}>{menuText.place}</p>
      </div>
    </header>
  )
}
