import React, { useEffect } from 'react'
import content from './data/content.json'
import useRevealOnScroll from './hooks/useRevealOnScroll.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Benefits from './components/Benefits.jsx'
import Process from './components/Process.jsx'
import Responsibilities from './components/Responsibilities.jsx'
import Cases from './components/Cases.jsx'
import Restrictions from './components/Restrictions.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App(){
  useRevealOnScroll()

  useEffect(()=>{
    // Respect hash on load for keyboard users
    if (location.hash){
      const el = document.querySelector(location.hash)
      if (el) el.setAttribute('tabindex','-1')
    }
  }, [])

  return (
    <div>
      <Header />
      <Hero serviceTitle={content.serviceTitle} contact={content.contact} />
      <Services items={content.services} pricing={content.pricing} />
      <Benefits items={content.benefits} />
      <Process phases={content.process.phases} />
      <Responsibilities brightgroup={content.responsibilities.brightgroup} client={content.responsibilities.client} />
      <Cases items={content.cases} />
      <Restrictions buildings={content.restrictions.buildings} soilUse={content.restrictions.soilUse} note={content.restrictions.note} />
      <About about={content.about} values={content.values} strengths={content.strengths} />
      <Contact contact={content.contact} />
      <Footer company={content.company} />
    </div>
  )
}
