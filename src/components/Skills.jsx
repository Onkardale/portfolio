import { Code2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data'

export default function Skills() {
  return (
    <section className="section section-dark" id="skills">
      <div className="container">
        <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I" accent="work with." text="A growing toolkit across backend engineering, frontend development, databases and Generative AI." />
        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-top"><span className="skill-index">0{i + 1}</span><Code2 size={19} /></div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skill-tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
        <p className="skills-footnote">Technology list reflects tools and concepts from my projects, training and ongoing learning.</p>
      </div>
    </section>
  )
}
