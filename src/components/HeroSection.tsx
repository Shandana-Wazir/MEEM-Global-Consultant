import {
  ArrowUpRight,
  ClipboardCheck,
  GraduationCap,
  Sparkles,
  UserRoundCheck,
  type LucideIcon,
} from 'lucide-react'
import Button from './Button'
import Container from './Container'
import { businessInfo } from '../data/businessInfo'
import './HeroSection.css'

const trustItems: { icon: LucideIcon; label: string }[] = [
  { icon: UserRoundCheck, label: 'Personalized Student Guidance' },
  { icon: GraduationCap, label: 'Scholarship Assistance' },
  { icon: ClipboardCheck, label: 'End-to-End Admission Support' },
]

const whatsappUrl = (message: string) =>
  `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(message)}`

function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="hero__layout">
          <div className="hero__content">
            <p className="hero__eyebrow">
              <Sparkles size={15} strokeWidth={1.8} aria-hidden="true" />
              YOUR GATEWAY TO GLOBAL EDUCATION
            </p>
            <h1 className="hero__title" id="hero-title">
              Your Journey to a Brighter Future Starts{' '}
              <span>in China.</span>
            </h1>
            <p className="hero__description">
              Discover world-class educational opportunities in China with
              MEEM. From university selection to admission guidance and
              scholarship assistance, we support you at every step of your
              academic journey.
            </p>
            <div className="hero__actions">
              <Button
                href={whatsappUrl(
                  'Hello, I would like to explore study opportunities in China.',
                )}
                external
              >
                Explore Study Opportunities
                <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
              </Button>
              <Button
                href={whatsappUrl(
                  'Hello, I would like to ask about a free consultation for studying in China.',
                )}
                variant="secondary"
                external
              >
                Get Free Consultation
              </Button>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__image-frame">
              <img
                className="hero__image"
                src="/images/student-in-library.jpg"
                alt="A student walking among bookshelves in a university library"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className="hero__image-accent" aria-hidden="true" />
          </div>
        </div>

        <ul className="hero-trust" aria-label="How MEEM supports students">
          {trustItems.map(({ icon: Icon, label }) => (
            <li className="hero-trust__item" key={label}>
              <span className="hero-trust__icon">
                <Icon size={21} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export default HeroSection
