import React from 'react'
import Section from './Section.jsx'

export default function Responsibilities({ brightgroup=[], client=[] }){
  return (
    <Section id="responsibilities" title="Responsabilidades">
      <div className="grid grid-2">
        <div className="card reveal">
          <h3 style={{marginTop:0}}>Brightgroup</h3>
          <ul>
            {brightgroup.map((r,i)=><li key={i}>{r}</li>)}
          </ul>
        </div>
        <div className="card reveal">
          <h3 style={{marginTop:0}}>Cliente</h3>
          <ul>
            {client.map((r,i)=><li key={i}>{r}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  )
}
