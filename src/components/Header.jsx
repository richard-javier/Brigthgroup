import React, { useState, useEffect } from 'react'

export default function Header(){
  const [expanded, setExpanded] = useState(false)

  // Simple scroll-spy
  useEffect(() => {
    const links = Array.from(document.querySelectorAll('nav a[href^="#"]'))
    const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = '#' + entry.target.id
        const link = document.querySelector(`nav a[href="${id}"]`)
        if(link) link.setAttribute('aria-current', entry.isIntersecting ? 'true' : 'false')
      })
    }, { threshold: 0.6 })
    sections.forEach(s => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="site-header">
      <div className="container nav">
        <div className="brand" aria-label="Brightgroup S.A.S.">
          <span className="logo" aria-hidden="true"></span>
          <span>Brightgroup S.A.S.</span>
        </div>
        <nav aria-label="Principal" aria-expanded={expanded}>
          <button className="nav-toggle" aria-expanded={expanded} aria-controls="menu" onClick={() => setExpanded(v => !v)}>
            Menú
          </button>
          <ul id="menu">
            <li><a href="#hero">Inicio</a></li>
            <li><a href="#services">Servicios</a></li>
            <li><a href="#benefits">Beneficios</a></li>
            <li><a href="#process">Proceso</a></li>
            <li><a href="#responsibilities">Responsabilidades</a></li>
            <li><a href="#cases">Casos</a></li>
            <li><a href="#restrictions">Restricciones</a></li>
            <li><a href="#about">Nosotros</a></li>
            <li><a href="#contact">Contacto</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
