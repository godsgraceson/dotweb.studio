import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { OrderPreview } from './OrderPreview'
import { projects } from '../content'
import { SectionHeading, WhatsAppLink } from './ui'

const categories = ['All work', ...new Set(projects.map(project => project.category))]

function ProjectMockup({ project }) {
  return (
    <div className={`project-art project-${project.style}`} aria-hidden="true">
      <div className={`device device-${project.frame}`}>
        <div className="device-bar"><i /><i /><i /></div>
        <div className="demo-page">
          {project.style === 'software' ? <OrderPreview /> : <>
          <img
            src={`${import.meta.env.BASE_URL}images/${project.style}.webp`}
            alt=""
            width="900"
            height={project.style === 'ecommerce' ? 600 : 507}
            loading="lazy"
            decoding="async"
          />
          <div className="demo-layout">
            <div className="demo-header">
              <span>{project.name}</span>
              <span className="demo-nav" />
            </div>
            <div className="demo-copy">
              <span>{project.headline}</span>
              <i />
            </div>
          </div>
          </>}
        </div>
      </div>
    </div>
  )
}

export function Portfolio() {
  const [category, setCategory] = useState(categories[0])
  const visibleProjects = category === categories[0]
    ? projects
    : projects.filter(project => project.category === category)

  return (
    <section id="portfolio" className="section portfolio-section" aria-labelledby="portfolio-title">
      <div className="container">
        <SectionHeading
          label="Portfolio"
          id="portfolio-title"
          description="Explore studio concepts for storefronts, service businesses and internal tools."
        >
          Selected <em>concepts.</em>
        </SectionHeading>
        <div className="filters" role="group" aria-label="Filter demo projects">
          {categories.map(option => (
            <button
              key={option}
              className="filter"
              aria-pressed={category === option}
              aria-controls="portfolio-projects"
              onClick={() => setCategory(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">{visibleProjects.length} demo {visibleProjects.length === 1 ? 'project' : 'projects'} shown.</p>
        <div id="portfolio-projects" className="project-grid">
          {visibleProjects.map(project => (
            <article className="project" key={project.name}>
              <ProjectMockup project={project} />
              <div className="project-details">
                <div>
                  <p className="project-category">{project.category} <span>·</span> Demo</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                </div>
                <WhatsAppLink
                  className="icon-link"
                  label={`Discuss a project like ${project.name} on WhatsApp`}
                  message={`Hi Dotweb Studio! I saw the ${project.name} demo and would like to discuss a similar project.`}
                >
                  <ArrowUpRight size={20} aria-hidden="true" />
                </WhatsAppLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
