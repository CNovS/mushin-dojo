import type { MouseEventHandler } from 'react'
import './SiteFooter.scss'
import logoAzul from '../../../public/assets/logos/MUSHIN DOJO_Logo_Principal_AzulOscuro.svg'
import simboloAzul from '../../../public/assets/logos/MUSHIN DOJO_Símbolo_2_AzulOscuro.svg'

interface SiteFooterProps {
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <a href="#/" className="site-footer__brand" onClick={onNavigate} aria-label="Mushin Dojo, inicio">
          <img src={logoAzul} alt="Mushin Dojo" />
        </a>
        <div className="site-footer__legal">
          <img src={simboloAzul} alt="" aria-hidden="true" />
          <span>© {currentYear} Mushin Dojo</span>
        </div>
      </div>
    </footer>
  )
}
