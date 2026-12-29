import { ArrowRight } from 'lucide-react'
import Button from './Button'
import Container from './Container'
import { businessInfo } from '../data/businessInfo'
import './StudyJourneyCta.css'

function StudyJourneyCta() {
  const message = encodeURIComponent(
    'Hello, I would like to ask about a free consultation for studying in China.',
  )
  const contactUrl = `https://wa.me/${businessInfo.whatsapp}?text=${message}`

  return (
    <section
      className="study-journey-cta"
      aria-labelledby="study-journey-cta-title"
    >
      <Container>
        <div className="study-journey-cta__content">
          <div>
            <p className="study-journey-cta__eyebrow">Your next step</p>
            <h2
              className="study-journey-cta__title"
              id="study-journey-cta-title"
            >
              Ready to Start Your Study Journey in China?
            </h2>
            <p className="study-journey-cta__description">
              Let MEEM guide you through your educational journey with
              personalized support.
            </p>
          </div>
          <Button href={contactUrl} external>
            Get Free Consultation
            <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  )
}

export default StudyJourneyCta
