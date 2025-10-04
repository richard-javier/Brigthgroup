import React from 'react'
export default function Section({ id, title, subtitle, children }){
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="reveal" style={{marginBottom: '1rem'}}>
          <h2>{title}</h2>
          {subtitle && <p className="lead">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
