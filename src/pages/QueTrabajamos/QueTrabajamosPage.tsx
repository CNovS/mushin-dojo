import type { MouseEventHandler } from 'react'
import { EditorialPage } from '../../components/EditorialPage/EditorialPage'
import { InfoCard, type InfoCardContent } from '../../components/InfoCard/InfoCard'
import { Eyebrow } from '../../components/Eyebrow/Eyebrow'
import { workAreasPageContent } from '../../content/editorialPages'
import './QueTrabajamosPage.scss'

interface QueTrabajamosPageProps {
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}

const workAreas: readonly InfoCardContent[] = [
  { title: 'Foco y claridad', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Un espacio para ordenar prioridades.' },
  { title: 'Confianza', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Atención a los recursos de cada persona.' },
  { title: 'Momentos de presión', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Observar el contexto y responder con criterio.' },
  { title: 'Proceso y continuidad', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Construir una base estable paso a paso.' },
]

export function QueTrabajamosPage({ onNavigate }: QueTrabajamosPageProps) {
  return (
    <EditorialPage className="work-page" content={workAreasPageContent} onNavigate={onNavigate}>
      <section className="work-page__areas page-wrap">
        <div className="work-page__areas-heading">
          <Eyebrow>Ámbitos de trabajo</Eyebrow>
          <h2>Un proceso propio.<br /><span>Distintas formas de avanzar.</span></h2>
        </div>
        <div className="work-page__grid">
          {workAreas.map((area, index) => <InfoCard key={area.title} {...area} index={index} />)}
        </div>
      </section>
    </EditorialPage>
  )
}
