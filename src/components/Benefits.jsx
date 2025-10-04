import React from 'react'
import Section from './Section.jsx'
export default function Benefits({ items = [] }){
  return (
    <Section id="benefits" title="Beneficios">
      <div className="grid grid-2">
        {items.map((b, i) => (
          <article key={i} className="card reveal">
            <h3 style={{marginTop:0}}>{b}</h3>
            <p className="lead">Te acompañamos de principio a fin para lograrlo.</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
