import { ChevronDown } from 'lucide-react'
import Container from './Container'
import './FAQSection.css'

const questions = [
  {
    question: 'What services does MEEM provide for students planning to study in China?',
    answer:
      'MEEM provides scholarship and university admission assistance, student visa guidance, university and course selection, application and document preparation, and study abroad counseling.',
  },
  {
    question: 'Does MEEM guarantee admission or student visa approval?',
    answer:
      'No. Universities make admission decisions, and relevant authorities decide visa applications. MEEM can provide guidance through the application and visa procedures, but outcomes are not guaranteed.',
  },
  {
    question: 'Can MEEM help me understand scholarship opportunities?',
    answer:
      'MEEM provides scholarship assistance. Availability, requirements, and decisions vary by scholarship, so confirm current information with the official university or scholarship source.',
  },
  {
    question: 'What can I discuss during an initial consultation?',
    answer:
      'You can discuss your academic goals, interests, and study preferences as you consider your education options in China.',
  },
  {
    question: 'Can MEEM guide me before I depart for China?',
    answer:
      'MEEM can provide guidance as you prepare for the transition to studying in China. Follow current instructions from your university and relevant authorities for your individual arrangements.',
  },
]

function FAQSection() {
  return (
    <section className="faq-section" aria-labelledby="faq-title">
      <Container>
        <div className="faq-section__layout">
          <header className="faq-section__heading">
            <p className="faq-section__eyebrow">Helpful information</p>
            <h2 className="faq-section__title" id="faq-title">
              Frequently Asked Questions
            </h2>
            <p className="faq-section__description">
              Clear answers to common questions about planning to study in
              China with MEEM.
            </p>
          </header>

          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details className="faq-item" key={question}>
                <summary className="faq-item__question">
                  <span>{question}</span>
                  <ChevronDown
                    size={19}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </summary>
                <p className="faq-item__answer">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default FAQSection
