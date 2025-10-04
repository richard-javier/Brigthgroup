import React from 'react'
import useRevealOnScroll from '../hooks/useRevealOnScroll.js'
import AnimatedImage from './AnimatedImage.jsx'

export default function Hero({ serviceTitle, contact }){
  useRevealOnScroll()
  return (
    <section id="hero" className="section" aria-label="Introducción">
      <div className="container" style={{display:'grid', gap:'1.2rem', alignItems:'center', gridTemplateColumns:'1.1fr .9fr'}}>
        <div className="reveal">
          <h1 style={{fontSize: 'clamp(1.8rem, 1.2rem + 2.2vw, 2.6rem)', margin:'0 0 .4rem'}}>SERVICIO DE: {serviceTitle}.</h1>
          <p className="lead">Evita multas, legaliza tu negocio y asegura permisos de funcionamiento.</p>
          <div style={{display:'flex', gap:'.6rem', flexWrap:'wrap', marginTop:'.8rem'}}>
            <a className="btn" href="#contact">Solicitar evaluación</a>
            <a className="btn" href="tel:+593963762602" style={{background:'#0ea5e9'}}>Contactar</a>
          </div>
          <ul style={{display:'flex', gap:'1rem', flexWrap:'wrap', marginTop:'1rem', padding:0, listStyle:'none', color:'#cbd5e1'}}>
            <li>Tel: {contact.phone}</li>
            <li>Email: {contact.email}</li>
          </ul>
        </div>
        <AnimatedImage
          alt="Equipo técnico revisando planos"
          src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200"
          sources={[
            { type: 'image/avif', srcSet: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&fm=avif' },
            { type: 'image/webp', srcSet: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&fm=webp' }
          ]}
        />
      </div>
    </section>
  )
}
