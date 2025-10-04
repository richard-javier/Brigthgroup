import React from 'react'
import Section from './Section.jsx'
export default function About({ about, values=[], strengths=[] }){
  return (
    <Section id="about" title="Quiénes somos" subtitle="Nuestra misión, valores y fortalezas">
      <div className="grid grid-2">
        <article className="card reveal">
          <p>{about}</p>
          <h3>Valores</h3>
          <ul>{values.map((v,i)=><li key={i}>{v}</li>)}</ul>
        </article>
        <article className="card reveal">
          <h3 style={{marginTop:0}}>Fortalezas</h3>
          <ul>{strengths.map((s,i)=><li key={i}>{s}</li>)}</ul>
        </article>
      </div>
    </Section>
  )
}
