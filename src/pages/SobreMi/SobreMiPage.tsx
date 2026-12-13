import type { MouseEventHandler } from 'react'
import { InfoCard, type InfoCardContent } from '../../components/InfoCard/InfoCard'
import { Eyebrow } from '../../components/Eyebrow/Eyebrow'
import { TextLink } from '../../components/TextLink/TextLink'
import logoSymbol from '../../../public/assets/referencias/ESFERA.svg'
import './SobreMiPage.scss'

const profileNotes: readonly InfoCardContent[] = [
  { title: 'Escucha', description: 'Un acompañamiento que empieza por comprender a la persona y su momento.' },
  { title: 'Criterio', description: 'Una mirada profesional, clara y honesta sobre cada proceso.' },
  { title: 'Presencia', description: 'Atención al aquí y ahora, incluso cuando todo alrededor se acelera.' },
  { title: 'Proceso', description: 'Respeto por los ritmos individuales y el camino de cada deportista.' },
]

interface SobreMiPageProps {
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}

export function SobreMiPage({ onNavigate }: SobreMiPageProps) {
  return (
    <main className="sobre-mi-page">
      <section className="sobre-mi-page__intro page-wrap">
        <Eyebrow>Sobre mí</Eyebrow>
        <h1>Mushin Dojo es el centro.<br /><span>Sr. X forma parte del camino.</span></h1>
        <p>Una breve presentación de la persona que acompaña el proyecto. La marca, su filosofía y el proceso de cada deportista siguen siendo los protagonistas.</p>
      </section>
      <section className="sobre-mi-page__profile page-wrap">
        <div className="sobre-mi-page__profile-label"><span>01</span><span>La persona</span></div>
        <div className="sobre-mi-page__profile-content">
          <figure className="sobre-mi-page__profile-image">
            <img src={logoSymbol} alt="Esfera de Mushin Dojo, imagen provisional para el retrato de Sr. X" />
            <figcaption>Retrato de Sr. X · imagen provisional</figcaption>
          </figure>
          <div className="sobre-mi-page__profile-copy">
            <h2>Sr. X</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Una presentación breve, cercana y centrada en cómo su trabajo forma parte de Mushin Dojo.</p>
            <TextLink href="#/contacto" onClick={onNavigate}>Conversemos</TextLink>
          </div>
        </div>
      </section>
      <section className="sobre-mi-page__notes page-wrap">
        <div className="sobre-mi-page__notes-heading">
          <Eyebrow>Una forma de acompañar</Eyebrow>
          <h2>Algunas claves<br /><span>del proceso.</span></h2>
        </div>
        <div className="sobre-mi-page__grid">
          {profileNotes.map((note, index) => <InfoCard key={note.title} {...note} index={index} />)}
        </div>
      </section>
    </main>
  )
}
