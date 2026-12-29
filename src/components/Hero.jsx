
import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Download
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

import { profile } from '../data'

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-grid container">

        <div className="hero-copy">

          <div className="eyebrow">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
            <span className="eyebrow-line" />
          </div>

          <p className="hero-kicker">Hello, I'm</p>

          <h1>Onkar <span>Dale.</span></h1>

          <h2>Java Full Stack Developer</h2>

          <p className="hero-description">
            I build scalable backend systems, responsive web
            applications and practical AI-powered experiences.
          </p>

          <div className="hero-location">
            <MapPin size={16} />
            {profile.location}
          </div>

          <div className="hero-actions">

            <a className="button button-primary" href="#projects">
              Explore my work
              <ArrowUpRight size={17} />
            </a>

            <a
              className="button button-ghost"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={17} />
              Download CV
            </a>

          </div>

          <div className="social-links">

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={19} />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
            >
              <span className="at-icon">@</span>
            </a>

          </div>
        </div>

        <div className="hero-art" aria-label="Developer introduction graphic">

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="code-card card-back">
            <span>01</span>
            <code>const developer = &#123;</code>
            <code>&nbsp; focus: "Backend + AI",</code>
            <code>&nbsp; mindset: "Build & learn"</code>
            <code>&#125;</code>
          </div>

          <div className="profile-orb">
            <div className="orb-inner">
              <span className="orb-initials">OD</span>
              <span className="orb-caption">
                JAVA · FULL STACK · AI
              </span>
            </div>
          </div>

          <div className="floating-chip chip-java">
            <span className="chip-symbol">☕</span> Java
          </div>

          <div className="floating-chip chip-spring">
            <span className="chip-symbol">✳</span> Spring Boot
          </div>

          <div className="floating-chip chip-ai">
            <span className="chip-symbol">✧</span> GenAI
          </div>

          <div className="hero-art-note">
            <span className="note-line" />
            Turning ideas into applications
          </div>

        </div>
      </div>

      <a href="#about" className="scroll-cue">
        <ArrowDown size={15} />
        SCROLL TO EXPLORE
      </a>

    </section>
  )
}
