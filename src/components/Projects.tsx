import { motion } from 'framer-motion'

import  { type Project, projectHeading } from '../data/portfolioData'
import { routes, withHashRoute } from '../routes'
import { ScreenshotThumbnail } from './ScreenshotThumbnail'

type ProjectsProps = {
  projects: Project[]
}

export function Projects({ projects }: ProjectsProps) {
  return (
    <motion.section
      id="projects"
      className="section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="section-heading">
        <span>{projectHeading.eyebrow}</span>
        <h2>{projectHeading.title}</h2>
      </div>

      <div className="project-list">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className="project-card"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
          >
            <div className="project-overview">
              <div className="project-copy">
                <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                {project.note && <p className="project-card-note">{project.note}</p>}
                <div className="project-links">
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noreferrer">
                      Visit live project <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      View on GitHub <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
              {project.screenshots && project.screenshots.length > 0 && (
                <div className="project-screenshots">
                  <ScreenshotThumbnail
                    src={project.screenshots[0]}
                    alt={`${project.title} screenshot`}
                    images={project.screenshots}
                  />
                </div>
              )}
            </div>

            <div className="case-study-details">
              <div className="case-detail">
                <h4>Problem</h4>
                <ul className="case-detail-list">
                  {project.challenge.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="case-detail">
                <h4>My contribution</h4>
                <ul className="case-detail-list">
                  {project.solution.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div className="case-detail">
                <h4>Outcome</h4>
                <ul className="case-detail-list">
                  {project.outcome.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>

            <ul className="tech-list" aria-label={`${project.title} technology stack`}>
              {project.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </motion.article>
        ))}
      </div>
      <a
        className="button primary builds-cta"
        href={withHashRoute(routes.builds)}
      >
        View other builds
      </a>
    </motion.section>
  )
}
