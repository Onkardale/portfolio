import { GraduationCap, Award } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { education, training } from '../data'

export default function Education() {
  return (
    <section className="section section-dark" id="education">
      <div className="container">
        <SectionHeading eyebrow="04 / BACKGROUND" title="Education &" accent="learning." />
        <div className="education-layout">
          <div className="timeline">
            {education.map((item, i) => (
              <div className="timeline-item" key={item.degree}>
                <div className="timeline-marker"><GraduationCap size={17} /></div>
                <div className="timeline-content">
                  <div className="timeline-meta"><span>{item.year}</span><span>{item.note}</span></div>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="training-panel">
            <div className="training-heading"><Award size={21} /><h3>Training & focus areas</h3></div>
            {training.map(item => <div className="training-item" key={item}><span>↗</span>{item}</div>)}
            <div className="language-note"><span>LANGUAGES</span><p>English · Hindi · Marathi</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}
