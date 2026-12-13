import { useState, type FormEvent, type MouseEventHandler } from 'react'
import { Eyebrow } from '../../components/Eyebrow/Eyebrow'
import { TextLink } from '../../components/TextLink/TextLink'
import './ContactPage.scss'
import esfera from '../../../public/assets/referencias/ESFERA.svg'

interface ContactPageProps {
  onNavigate: MouseEventHandler<HTMLAnchorElement>
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [formNotice, setFormNotice] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormNotice(true)
  }

  return (
    <main className="contact-page">
      <section className="contact-page__hero page-wrap">
        <Eyebrow>El siguiente paso</Eyebrow>
        <h1>Todo empieza<br />con una <span>conversación.</span></h1>
        <p className="contact-page__intro">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cuéntanos qué necesitas y encontraremos un momento para hablar.</p>
        <div className="contact-page__details">
          <div><span className="contact-page__label">Escríbenos</span><span className="contact-page__value">[Email de contacto]</span></div>
          <div><span className="contact-page__label">Dónde encontrarnos</span><span className="contact-page__value">[Ciudad o ubicación]</span></div>
        </div>
        <img className="contact-page__sphere" src={esfera} alt="" aria-hidden="true" fetchPriority="high"/>
      </section>
      <section className="contact-page__form-section page-wrap">
        <div className="contact-page__form-heading">
          <Eyebrow>Contacto directo</Eyebrow>
          <h2>Cuéntanos qué necesitas.</h2>
          <p>Los datos directos de contacto se añadirán cuando estén confirmados.</p>
        </div>
        <form className="contact-page__form" onSubmit={handleSubmit}>
          <label className="contact-page__field">
            <span>Nombre</span>
            <input name="name" type="text" autoComplete="name" placeholder="Tu nombre" required />
          </label>
          <label className="contact-page__field">
            <span>Correo electrónico</span>
            <input name="email" type="email" autoComplete="email" placeholder="nombre@ejemplo.com" required />
          </label>
          <label className="contact-page__field contact-page__field--full">
            <span>¿En qué podemos acompañarte?</span>
            <textarea name="message" rows={5} placeholder="Escribe tu mensaje" required />
          </label>
          <div className="contact-page__submit-row">
            <button type="submit">Preparar mensaje <span aria-hidden="true">↗</span></button>
            <p className="contact-page__form-status" role="status" aria-live="polite">
              {formNotice ? 'El formulario está maquetado, pero aún no tiene un canal de envío configurado.' : 'La conexión del formulario se añadirá junto con los datos de contacto.'}
            </p>
          </div>
        </form>
      </section>
      <section className="contact-page__note">
        <div className="page-wrap contact-page__note-inner">
          <p>Un espacio para escuchar,<br /><span>entender y avanzar.</span></p>
          <TextLink href="#/quienes-somos" onClick={onNavigate}>Conoce Mushin Dojo</TextLink>
        </div>
      </section>
    </main>
  )
}
