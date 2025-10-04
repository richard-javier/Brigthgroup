import React from 'react'
import Section from './Section.jsx'

export default function Process({ phases = [] }){
  return (
    <Section id="process" title="Proceso por fases">
      <div className="grid grid-3">
        {phases.map((p, i) => (
          <article key={i} className="card reveal">
            <h3 style={{marginTop:0}}>{p.title}</h3>
            <p>{p.description}</p>
            <p><strong>{p.payment}</strong></p>
          </article>
        ))}
      </div>
    </Section>
  )
}
