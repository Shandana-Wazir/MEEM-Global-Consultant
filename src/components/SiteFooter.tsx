import { ArrowUpRight } from 'lucide-react'
import Container from './Container'
import { businessInfo } from '../data/businessInfo'
import './SiteFooter.css'

const footerLinks = [
  { label: 'About MEEM', href: '#about-title' },
  { label: 'Services', href: '#services' },
  { label: 'Study in China', href: '#study-in-china' },
  { label: 'Scholarships', href: '#scholarships' },
  { label: 'Student Journey', href: '#student-journey' },
  { label: 'FAQs', href: '#faq-title' },
  { label: 'Contact', href: '#contact-section' },
]

function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a className="site-footer__logo" href="/" aria-label="MEEM home">
              <span>MEEM</span>
              <small>GLOBAL CONSULTANT</small>
            </a>
            <p>{businessInfo.positioning}</p>
          </div>

          <nav className="site-footer__navigation" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              {footerLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__contact">
            <h2>Contact</h2>
            <a href={`tel:${businessInfo.phone.replace(/\s/g, '')}`}>
              {businessInfo.phone}
            </a>
            <a
              href={`https://wa.me/${businessInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <p>Email and office address to be confirmed</p>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} {businessInfo.name}
          </p>
          <a href="#contact-section">Get in touch</a>
        </div>
      </Container>
    </footer>
  )
}

export default SiteFooter
