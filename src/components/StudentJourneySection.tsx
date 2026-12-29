import { useEffect, useRef } from 'react'
import {
  Building2,
  ClipboardCheck,
  Files,
  MessagesSquare,
  Plane,
  type LucideIcon,
} from 'lucide-react'
import Container from './Container'
import './StudentJourneySection.css'

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: MessagesSquare,
    title: 'Initial Consultation',
    description:
      'Understand your academic goals, interests, and study preferences.',
  },
  {
    icon: Building2,
    title: 'University & Program Selection',
    description: 'Explore suitable universities and academic programs.',
  },
  {
    icon: Files,
    title: 'Application Preparation',
    description:
      'Get guidance with application forms and required documentation.',
  },
  {
    icon: ClipboardCheck,
    title: 'Admission & Visa Guidance',
    description:
      'Receive support in understanding admission and student visa procedures.',
  },
  {
    icon: Plane,
    title: 'Pre-Departure Preparation',
    description:
      'Get guidance to prepare for your transition to studying in China.',
  },
]

function StudentJourneySection() {
  const timelineRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    const stepsToReveal =
      timeline.querySelectorAll<HTMLElement>('.journey-step')
    const revealAll = () =>
      stepsToReveal.forEach((step) => step.classList.add('is-visible'))

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      revealAll()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -24px 0px' },
    )

    stepsToReveal.forEach((step) => observer.observe(step))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      className="student-journey-section"
      aria-labelledby="student-journey-title"
      id="student-journey"
    >
      <Container>
        <header className="student-journey-section__heading">
          <p className="student-journey-section__eyebrow">Your next steps</p>
          <h2
            className="student-journey-section__title"
            id="student-journey-title"
          >
            Your Journey to Studying in China
          </h2>
          <p className="student-journey-section__subtitle">
            We guide you through the important steps of your international
            education journey.
          </p>
        </header>

        <ol className="journey-timeline" ref={timelineRef}>
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li className="journey-step" key={title}>
              <span className="journey-step__icon" aria-hidden="true">
                <Icon size={23} strokeWidth={1.7} />
              </span>
              <div className="journey-step__content">
                <p className="journey-step__number">
                  Step {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="journey-step__title">{title}</h3>
                <p className="journey-step__description">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

export default StudentJourneySection
