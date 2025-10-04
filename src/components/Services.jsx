import React from 'react'
import Section from './Section.jsx'

export default function Services({ items = [], pricing }){
  return (
    <Section id="services" title="Servicios" subtitle="Actualización de edificaciones y uso de suelo, y regularización PB / PB-PA.">
      <div className="grid grid-3">
        {items.map((s, i) => (
          <article key={i} className="card reveal">
            <h3 style={{marginTop:0}}>{s}</h3>
            <p className="lead">Soluciones profesionales y asesoría integral.</p>
          </article>
        ))}
        <article className="card reveal">
          <h3 style={{marginTop:0}}>Precios referenciales</h3>
          <ul>
            <li>Regularización PB: <strong>${pricing?.PB}</strong></li>
            <li>Regularización PB-PA: <strong>${pricing?.PB_PA}</strong></li>
            <li style={{color:'#cbd5e1'}}>{pricing?.note}</li>
          </ul>
        </article>
      </div>
    </Section>
  )
}
