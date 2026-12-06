import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../content'
import { OrderPreview } from './OrderPreview'

const concepts = ['architecture', 'software', 'ecommerce'].map(style => projects.find(project => project.style === style))

export function FeaturedConcept() {
  const [index, setIndex] = useState(0)
  const project = concepts[index]
  function move(direction) {
    setIndex(current => (current + direction + concepts.length) % concepts.length)
  }
  return (
    <figure className="featured-concept">
      <div className={'concept-frame concept-' + project.style} aria-hidden="true">
        {project.style === 'software' ? <OrderPreview /> : <>
          <img src={import.meta.env.BASE_URL + 'images/' + project.style + '.webp'} alt="" width="900" height="507" fetchPriority={index === 0 ? 'high' : 'auto'} />
          <div className="concept-page"><b>{project.name}</b><span>{project.headline}</span></div>
        </>}
      </div>
      <figcaption>
        <div aria-live="polite" aria-atomic="true"><small>Studio concept</small><strong>{project.name} <i>/</i> {project.style === 'architecture' ? 'Portfolio' : project.category}</strong></div>
        <div className="concept-controls">
          <button type="button" aria-label="Previous concept" onClick={() => move(-1)}><ArrowLeft size={17} /></button>
          <button type="button" aria-label="Next concept" onClick={() => move(1)}><ArrowRight size={17} /></button>
        </div>
      </figcaption>
    </figure>
  )
}
