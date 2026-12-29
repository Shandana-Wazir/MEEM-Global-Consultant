import {
  ArrowUpRight,
  Building2,
  Landmark,
  MapPin,
  type LucideIcon,
} from 'lucide-react'
import Container from './Container'
import './ScholarshipSection.css'

const scholarships: {
  icon: LucideIcon
  title: string
  description: string
  sourceGuidance: string
  officialUrl?: string
}[] = [
  {
    icon: Landmark,
    title: 'Chinese Government Scholarship (CSC)',
    description:
      'A government scholarship pathway for international students. Program details and application routes should be checked through official sources.',
    sourceGuidance:
      'For current information, consult the official Campus China scholarship portal.',
    officialUrl: 'https://www.campuschina.org/',
  },
  {
    icon: Building2,
    title: 'University Scholarships',
    description:
      'Scholarships offered by individual universities. Availability and application requirements vary by institution.',
    sourceGuidance:
      'Check the official international admissions or scholarship page of the university you are considering.',
  },
  {
    icon: MapPin,
    title: 'Provincial Government Scholarships',
    description:
      'Scholarships administered by provincial authorities. Programs and application information vary by location.',
    sourceGuidance:
      'Check the official provincial government or education department source for the relevant location.',
  },
]

function ScholarshipSection() {
  return (
    <section
      className="scholarship-section"
      aria-labelledby="scholarship-title"
      id="scholarships"
    >
      <Container>
        <header className="scholarship-section__heading">
          <p className="scholarship-section__eyebrow">
            Scholarship Opportunities
          </p>
          <h2 className="scholarship-section__title" id="scholarship-title">
            Explore Scholarship Opportunities in China
          </h2>
          <p className="scholarship-section__description">
            Understand different scholarship opportunities and get guidance on
            eligibility, application requirements, and documentation.
          </p>
        </header>

        <div className="scholarship-grid">
          {scholarships.map(
            ({
              icon: Icon,
              title,
              description,
              sourceGuidance,
              officialUrl,
            }) => (
              <article className="scholarship-card" key={title}>
                <span className="scholarship-card__icon">
                  <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <h3 className="scholarship-card__title">{title}</h3>
                <p className="scholarship-card__description">{description}</p>
                <details className="scholarship-card__details">
                  <summary className="scholarship-card__learn-more">
                    Learn More
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="scholarship-card__source">
                    <p>{sourceGuidance}</p>
                    {officialUrl && (
                      <a
                        href={officialUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open the official Campus China scholarship portal in a new tab"
                      >
                        Official Campus China portal
                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </details>
              </article>
            ),
          )}
        </div>
      </Container>
    </section>
  )
}

export default ScholarshipSection
