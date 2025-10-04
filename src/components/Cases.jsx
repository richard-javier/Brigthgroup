import React from 'react'
import Section from './Section.jsx'
export default function Cases({ items=[] }){
  return (
    <Section id="cases" title="Casos de uso / Ejemplos">
      <div className="grid grid-3">
        {items.map((c,i)=>(
          <article key={i} className="card reveal">
            <h3 style={{marginTop:0}}>{c}</h3>
            <p className="lead">Evaluamos tu situación y te guiamos en cada paso.</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
