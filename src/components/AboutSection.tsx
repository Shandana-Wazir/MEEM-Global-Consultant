import Container from './Container'
import './AboutSection.css'

function AboutSection() {
  return (
    <section className="about-section" aria-labelledby="about-title">
      <Container>
        <div className="about-section__layout">
          <div className="about-section__visual">
            <img
              className="about-section__image"
              src="/images/student-writing.jpg"
              alt="A student writing notes at a desk"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-section__content">
            <p className="about-section__eyebrow">About MEEM</p>
            <h2 className="about-section__title" id="about-title">
              Your Trusted Partner for Educational Opportunities in China
            </h2>
            <p className="about-section__description">
              MEEM is dedicated to guiding students who want to pursue higher
              education in China. We help students understand their educational
              options and navigate the admission journey through personalized
              guidance and professional assistance.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default AboutSection
