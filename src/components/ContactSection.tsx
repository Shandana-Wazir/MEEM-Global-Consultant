import { useState, type FormEvent } from 'react'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Container from './Container'
import { businessInfo } from '../data/businessInfo'
import './ContactSection.css'

function ContactSection() {
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const phoneHref = `tel:${businessInfo.phone.replace(/\s/g, '')}`

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('fullName') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const program = String(formData.get('program') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    const whatsappMessage = [
      `Hello, my name is ${name}.`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      program ? `Interested study program: ${program}` : '',
      `Message: ${message}`,
    ]
      .filter(Boolean)
      .join('\n')

    const url = `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`
    setWhatsappUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      className="contact-section"
      aria-labelledby="contact-title"
      id="contact-section"
    >
      <Container>
        <header className="contact-section__heading">
          <p className="contact-section__eyebrow">Get in touch</p>
          <h2 className="contact-section__title" id="contact-title">
            Let's Start Your Journey to China Together
          </h2>
          <p className="contact-section__description">
            Have questions about studying in China? Our team is ready to guide
            you through university selection, admissions, scholarships, and the
            next steps of your educational journey.
          </p>
        </header>

        <div className="contact-layout">
          <aside className="contact-panel" aria-labelledby="contact-info-title">
            <div>
              <p className="contact-panel__eyebrow">MEEM Global Consultant</p>
              <h3 className="contact-panel__title" id="contact-info-title">
                Contact Information
              </h3>
              <p className="contact-panel__description">
                Reach out using the verified contact details below.
              </p>
            </div>

            <dl className="contact-details">
              <div className="contact-detail">
                <dt>
                  <span className="contact-detail__icon">
                    <Mail size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  Email
                </dt>
                <dd>Contact email to be confirmed</dd>
              </div>

              <div className="contact-detail">
                <dt>
                  <span className="contact-detail__icon">
                    <Phone size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  Phone / WhatsApp
                </dt>
                <dd>
                  <a href={phoneHref}>{businessInfo.phone}</a>
                  <a
                    className="contact-detail__whatsapp"
                    href={`https://wa.me/${businessInfo.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle
                      size={15}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    Chat on WhatsApp
                  </a>
                </dd>
              </div>

              <div className="contact-detail">
                <dt>
                  <span className="contact-detail__icon">
                    <MapPin size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  Office Address
                </dt>
                <dd>Office address to be confirmed</dd>
              </div>
            </dl>
          </aside>

          <div className="contact-form-card">
            <h3 className="contact-form-card__title">Send us a message</h3>
            <p className="contact-form-card__description">
              Share a few details and continue the conversation in WhatsApp.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__field">
                <label htmlFor="contact-full-name">Full Name</label>
                <input
                  id="contact-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-phone">
                  Phone Number <span>(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-program">
                  Interested Study Program <span>(optional)</span>
                </label>
                <input
                  id="contact-program"
                  name="program"
                  type="text"
                  placeholder="Your subject or study interest"
                />
              </div>

              <div className="contact-form__field contact-form__field--full">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                />
              </div>

              <div className="contact-form__submit">
                <button className="button button--primary" type="submit">
                  Continue to WhatsApp
                  <MessageCircle
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>
                <p>
                  Your message opens in WhatsApp. Review it and press Send
                  there; it is not sent automatically.
                </p>
              </div>
            </form>

            {whatsappUrl && (
              <p className="contact-form__status" role="status" aria-live="polite">
                If WhatsApp did not open,{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  use this link to continue
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default ContactSection
