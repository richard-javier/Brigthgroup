import { useEffect } from 'react'

export default function useRevealOnScroll(selector = '.reveal'){
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll(selector).forEach(el => el.classList.add('reveal--visible'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('reveal--visible')
          io.unobserve(entry.target)
        }
      })
    }, { threshold: 0.15 })
    document.querySelectorAll(selector).forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [selector])
}
