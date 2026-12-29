import {
  ClipboardCheck,
  Files,
  MessagesSquare,
  UserRoundCheck,
  type LucideIcon,
} from 'lucide-react'
import Container from './Container'
import './WhyChooseSection.css'

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: UserRoundCheck,
    title: 'Personalized Guidance',
    description:
      'Support based on individual academic goals and preferences.',
  },
  {
    icon: MessagesSquare,
    title: 'Student-Focused Approach',
    description:
      'Clear communication and guidance throughout the process.',
  },
  {
    icon: Files,
    title: 'Application Support',
    description:
      'Assistance with understanding application requirements and documentation.',
  },
  {
    icon: ClipboardCheck,
    title: 'End-to-End Guidance',
    description: 'Support across different stages of the study journey.',
  },
]

function WhyChooseSection() {
  return (
    <section
      className="why-choose-section"
      aria-labelledby="why-choose-title"
    >
      <Container>
        <header className="why-choose-section__heading">
          <p className="why-choose-section__eyebrow">The MEEM approach</p>
          <h2 className="why-choose-section__title" id="why-choose-title">
            Why Students Choose MEEM
          </h2>
          <p className="why-choose-section__description">
            We focus on making the international education journey easier
            through personalized guidance and student-focused support.
          </p>
        </header>

        <div className="why-choose-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="why-choose-card" key={title}>
              <span className="why-choose-card__icon">
                <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="why-choose-card__title">{title}</h3>
              <p className="why-choose-card__description">{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default WhyChooseSection
