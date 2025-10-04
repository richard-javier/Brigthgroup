import React from 'react'
import Section from './Section.jsx'

export default function Restrictions({ buildings=[], soilUse=[], note }){
  return (
    <Section id="restrictions" title="Restricciones">
      {note && <p className="container lead reveal">{note}</p>}
      <div className="container grid grid-2" style={{marginTop:'1rem'}}>
        <div className="card reveal">
          <h3 style={{marginTop:0}}>Quienes no podrán aplicar (edificaciones)</h3>
          <ul>{buildings.map((r,i)=><li key={i}>{r}</li>)}</ul>
        </div>
        <div className="card reveal">
          <h3 style={{marginTop:0}}>Quienes no podrán regularizar su uso de suelo (actividad)</h3>
          <ul>{soilUse.map((r,i)=><li key={i}>{r}</li>)}</ul>
        </div>
      </div>
    </Section>
  )
}
