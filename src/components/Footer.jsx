
import { ArrowUpRight } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">

        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">OD</span>
          <span>
            onkar<span className="brand-dot">.</span>
          </span>
        </a>

        <p>
          Designed & built by Onkar Dale · {new Date().getFullYear()}
        </p>

        <div className="footer-socials">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={18} />
          </a>

          <a href="#home" aria-label="Back to top">
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </footer>
  )
}
