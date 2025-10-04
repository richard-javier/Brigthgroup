import React from 'react'
export default function AnimatedImage({ src, alt, sources=[] }){
  return (
    <figure className="img-zoom reveal" style={{margin:0}}>
      <picture>
        {sources.map((s, i) => <source key={i} srcSet={s.srcSet} type={s.type} />)}
        <img loading="lazy" src={src} alt={alt} />
      </picture>
    </figure>
  )
}
