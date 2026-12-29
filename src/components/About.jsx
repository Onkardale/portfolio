import { ArrowUpRight, Braces, Database, Workflow } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data'

const highlights = [
  { icon: Braces, title: 'Backend-focused', text: 'Java, Spring Boot, REST APIs and layered application architecture.' },
  { icon: Database, title: 'Data-driven', text: 'Relational database design, JPA, Hibernate and practical SQL.' },
  { icon: Workflow, title: 'AI curious', text: 'Exploring Spring AI, LangChain4j, RAG, memory and tool calling.' },
]

export default function About() {
  return (
    <section className="section section-light" id="about">
      <div className="container">
        <SectionHeading eyebrow="01 / ABOUT ME" title="Building with purpose." accent="Learning every day." />
        <div className="about-layout">
          <div className="about-text">
            <p className="about-lead">I'm a Java Full Stack Developer focused on building useful, reliable web applications.</p>
            <p>My work combines Java, Spring Boot, RESTful APIs, database design and React.js. I enjoy understanding how systems work behind the scenes—from authentication and backend architecture to clean user interfaces.</p>
            <p>I'm also exploring Generative AI integration with Spring AI and LangChain4j, and building projects that connect AI capabilities with real application workflows.</p>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16} /></a>
          </div>
          <div className="highlight-list">
            {highlights.map(({ icon: Icon, title, text }, i) => (
              <div className="highlight-card" key={title}>
                <div className="highlight-icon"><Icon size={21} /></div>
                <div><span className="highlight-number">0{i + 1}</span><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
