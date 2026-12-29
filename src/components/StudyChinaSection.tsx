import {
  BookOpen,
  Building2,
  Compass,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import Container from './Container'
import './StudyChinaSection.css'

const features: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: BookOpen,
    title: 'Diverse Academic Programs',
    description:
      'Explore a wide range of academic disciplines and educational pathways.',
  },
  {
    icon: UsersRound,
    title: 'International Learning Environment',
    description:
      'Experience a multicultural academic environment and connect with students from different backgrounds.',
  },
  {
    icon: Building2,
    title: 'Modern Educational Facilities',
    description:
      'Discover universities offering modern learning resources and academic facilities.',
  },
  {
    icon: Compass,
    title: 'Cultural Experience',
    description:
      'Experience Chinese culture, traditions, and a new international environment.',
  },
]

function StudyChinaSection() {
  return (
    <section
      className="study-china-section"
      aria-labelledby="study-china-title"
      id="study-in-china"
    >
      <Container>
        <header className="study-china-section__heading">
          <p className="study-china-section__eyebrow">Study in China</p>
          <h2 className="study-china-section__title" id="study-china-title">
            Why Choose China for Higher Education?
          </h2>
          <p className="study-china-section__description">
            Explore educational opportunities in China, discover diverse
            academic programs, and experience an international learning
            environment.
          </p>
        </header>

        <div className="study-feature-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article className="study-feature-card" key={title}>
              <span className="study-feature-card__icon">
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="study-feature-card__title">{title}</h3>
              <p className="study-feature-card__description">{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default StudyChinaSection
