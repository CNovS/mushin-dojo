import type { MouseEventHandler } from 'react'
import { EditorialPage } from '../../components/EditorialPage/EditorialPage'
import { aboutPageContent } from '../../content/editorialPages'
import './SobreNosotrosPage.scss'

interface SobreNosotrosPageProps {
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}

export function SobreNosotrosPage({ onNavigate }: SobreNosotrosPageProps) {
  return <EditorialPage className="about-page" content={aboutPageContent} onNavigate={onNavigate} />
}
