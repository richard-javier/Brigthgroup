import React, { useId } from 'react'
import Section from './Section.jsx'

export default function Contact({ contact }){
  const id = useId()
  return (
    <Section id="contact" title="Contacto" subtitle="¿Listo para comenzar? Envíanos un mensaje.">
      <div className="grid grid-2">
        <article className="card reveal">
          <p><strong>Tel:</strong> {contact.phone}</p>
          <p><strong>Email:</strong> <a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <p><strong>Dirección:</strong> {contact.address}</p>
          <div style={{marginTop:'1rem'}}>
            <iframe
              title="Mapa"
              aria-label="Mapa de ubicación"
              width="100%" height="240" loading="lazy"
              style={{border:0, borderRadius: '12px'}}
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Guayaquil%20Ecuador&output=embed">
            </iframe>
          </div>
        </article>
        <form className="card reveal" onSubmit={(e)=>{e.preventDefault(); alert('¡Gracias! Te contactaremos pronto.')}} noValidate>
          <div style={{display:'grid', gap:'.6rem'}}>
            <label htmlFor={id+'-name'}>Nombre</label>
            <input id={id+'-name'} name="name" required placeholder="Tu nombre" />
            <label htmlFor={id+'-email'}>Email</label>
            <input id={id+'-email'} type="email" name="email" required placeholder="tucorreo@dominio.com" />
            <label htmlFor={id+'-msg'}>Mensaje</label>
            <textarea id={id+'-msg'} name="message" rows="4" required placeholder="Cuéntanos tu caso"></textarea>
            <button className="btn" type="submit">Enviar</button>
          </div>
        </form>
      </div>
    </Section>
  )
}
