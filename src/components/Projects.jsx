
import {
  ArrowUpRight,
  ExternalLink,
  Sparkles
} from 'lucide-react'

import { FaGithub } from 'react-icons/fa'

import SectionHeading from './SectionHeading'
import { projects } from '../data'

export default function Projects() {
  return (
    <section className="section section-light" id="projects">
      <div className="container">

        <SectionHeading
          eyebrow="03 / SELECTED WORK"
          title="Projects that turn"
          accent="ideas into products."
          text="A selection of full-stack and AI-focused applications I've built or am actively developing."
        />

        <div className="projects-grid">

          {projects.map((project) => (
            <article
              className={`project-card ${
                project.featured ? 'project-featured' : ''
              }`}
              key={project.number}
            >

              <div className="project-visual">

                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-visual-icon">
                  <Sparkles size={31} />
                </div>

                <span className="project-type">
                  {project.type}
                </span>

                <span className="project-status">
                  {project.status}
                </span>

              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="project-links">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub size={16} />
                    Source code
                    <ArrowUpRight size={14} />
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={16} />
                      Live demo
                      <ArrowUpRight size={14} />
                    </a>
                  )}

                </div>
              </div>

            </article>
          ))}

        </div>
      </div>
    </section>
  )
}
