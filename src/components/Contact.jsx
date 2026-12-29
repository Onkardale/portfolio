
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

import SectionHeading from './SectionHeading'
import { profile } from '../data'

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">

        <SectionHeading
          eyebrow="05 / GET IN TOUCH"
          title="Have an opportunity?"
          accent="Let's connect."
          text="I'm interested in Java Developer and Full Stack Developer opportunities where I can contribute, learn and grow."
        />

        <div className="contact-panel">

          <div className="contact-main">

            <p className="contact-label">
              LET'S BUILD SOMETHING
            </p>

            <a
              className="contact-email"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
              <ArrowUpRight size={23} />
            </a>

            <p className="contact-subtext">
              Feel free to reach out for opportunities,
              collaborations or a conversation about technology.
            </p>

          </div>

          <div className="contact-details">

            <a href={`mailto:${profile.email}`}>
              <Mail size={17} />
              <span>{profile.email}</span>
            </a>

            <a href={`tel:${profile.phone.replaceAll(' ', '')}`}>
              <Phone size={17} />
              <span>{profile.phone}</span>
            </a>

            <div>
              <MapPin size={17} />
              <span>{profile.location}</span>
            </div>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub size={17} />
              <span>github.com/Onkardale</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin size={17} />
              <span>LinkedIn profile</span>
            </a>

          </div>
        </div>
      </div>
    </section>
  )
}
