import React from 'react'
export default function Footer({ company }){
  const year = new Date().getFullYear()
  return (
    <footer>
      <div className="container">
        <p>© {year} {company}. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
