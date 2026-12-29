import {
  BookOpenCheck,
  Building2,
  Files,
  GraduationCap,
  MessagesSquare,
  Plane,
  type LucideIcon,
} from 'lucide-react'
import Container from './Container'
import './ServicesSection.css'

const services: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: GraduationCap,
    title: 'Scholarship Assistance',
    description:
      'Assistance exploring fully and partially funded scholarship opportunities.',
  },
  {
    icon: Building2,
    title: 'University Admission Assistance',
    description:
      'Guidance with admission applications to universities in China.',
  },
  {
    icon: Plane,
    title: 'Student Visa Assistance',
    description:
      'Guidance through the student visa process for studying in China.',
  },
  {
    icon: BookOpenCheck,
    title: 'University & Course Selection',
    description:
      'Support comparing university and course options based on your academic interests.',
  },
  {
    icon: Files,
    title: 'Application & Document Preparation',
    description:
      'Help preparing applications and organizing required documents.',
  },
  {
    icon: MessagesSquare,
    title: 'Study Abroad Counseling',
    description:
      'Counseling to help you consider your education options in China.',
  },
]

function ServicesSection() {
  return (
    <section
      className="services-section"
      aria-labelledby="services-title"
      id="services"
    >
      <Container>
        <header className="services-section__heading">
          <p className="services-section__eyebrow">How We Can Help</p>
          <h2 className="services-section__title" id="services-title">
            Support for Your Study Journey
          </h2>
          <p className="services-section__intro">
            Explore the guidance and assistance MEEM offers for students
            planning to study in China.
          </p>
        </header>

        <div className="services-grid">
          {services.map(({ icon: Icon, title, description }) => (
            <article className="service-card" key={title}>
              <span className="service-card__icon">
                <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="service-card__title">{title}</h3>
              <p className="service-card__description">{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ServicesSection
