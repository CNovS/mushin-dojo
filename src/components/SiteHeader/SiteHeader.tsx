import { useEffect, useState, type MouseEventHandler } from 'react'
import type { PagePath } from '../../types/navigation'
import { PAGE_LINKS } from '../../types/navigation'
import './SiteHeader.scss'
import logo from '../../../public/assets/logos/MUSHIN DOJO_Logo_Principal_Simplificado_Negro.svg'

interface SiteHeaderProps {
  pathname: PagePath
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}

export function SiteHeader({ pathname, onNavigate }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const desktopLinks = PAGE_LINKS
  const mobileLinks = PAGE_LINKS

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className="site-header">
      <a className="site-header__brand" href="#/" onClick={onNavigate} aria-label="Mushin Dojo, inicio">
        <img src={logo} alt="Mushin Dojo" fetchPriority="high" />
      </a>
      <button
        className="site-header__menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? 'Cerrar' : 'Menú'}</span>
        <span className={`site-header__menu-icon${menuOpen ? ' is-open' : ''}`} aria-hidden="true"><i /><i /></span>
      </button>
      <nav id="main-navigation" className={`site-header__navigation${menuOpen ? ' is-open' : ''}`} aria-label="Navegación principal">
        <div className="site-header__desktop-links">
          {desktopLinks.map((page) => (
            <a
              key={page.path}
              className={`${pathname === page.path ? 'is-active' : ''}${page.path === '/contacto' ? ' site-header__contact' : ''}`}
              href={`#${page.path}`}
              onClick={onNavigate}
              aria-current={pathname === page.path ? 'page' : undefined}
            >
              {page.label}
            </a>
          ))}
        </div>
        <div className="site-header__mobile-links">
          {mobileLinks.map((page) => (
            <a
              key={page.path}
              className={pathname === page.path ? 'is-active' : ''}
              href={`#${page.path}`}
              onClick={onNavigate}
              aria-current={pathname === page.path ? 'page' : undefined}
            >
              {page.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
