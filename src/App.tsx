import SiteHeader from './components/SiteHeader'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import StudyChinaSection from './components/StudyChinaSection'
import ScholarshipSection from './components/ScholarshipSection'
import StudyJourneyCta from './components/StudyJourneyCta'
import StudentJourneySection from './components/StudentJourneySection'
import WhyChooseSection from './components/WhyChooseSection'
import FAQSection from './components/FAQSection'
import ContactSection from './components/ContactSection'
import SiteFooter from './components/SiteFooter'

function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <StudyChinaSection />
        <ScholarshipSection />
        <StudyJourneyCta />
        <StudentJourneySection />
        <WhyChooseSection />
        <FAQSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
