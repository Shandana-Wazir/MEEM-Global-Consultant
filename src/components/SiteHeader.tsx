import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import Button from './Button'
import { businessInfo } from '../data/businessInfo'

const studyLinks = [
  'Study in China Overview',
  'Chinese Universities',
  'CSC Scholarships',
  'Admission Process',
  'China Student Visa',
]

function PhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M6.2 2.5H4.5c-.9 0-1.6.7-1.5 1.6.5 6.8 5.9 12.2 12.7 12.7.9.1 1.6-.6 1.6-1.5v-1.7c0-.7-.5-1.3-1.2-1.5l-2.4-.6c-.5-.1-1 .1-1.4.5l-.8 1c-2.1-1-3.8-2.7-4.8-4.8l1-.8c.4-.4.6-.9.5-1.4l-.6-2.4c-.2-.7-.8-1.2-1.4-1.2Z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 2.1a7.7 7.7 0 0 0-6.6 11.7l-.9 3.2 3.3-.9A7.8 7.8 0 1 0 10 2.1Zm0 14a6.2 6.2 0 0 1-3.2-.9l-.2-.1-1.9.5.5-1.8-.1-.2a6.2 6.2 0 1 1 4.9 2.5Zm3.4-4.6c-.2-.1-1.1-.6-1.3-.6-.2-.1-.3-.1-.5.1l-.6.7c-.1.2-.2.2-.4.1-.2-.1-.8-.3-1.5-.9-.6-.5-.9-1.1-1-1.3-.1-.2 0-.3.1-.4l.3-.4.2-.3v-.4c0-.1-.5-1.2-.7-1.6-.2-.4-.4-.3-.5-.3h-.4c-.1 0-.4.1-.6.3-.2.2-.8.8-.8 1.8s.8 2.1.9 2.2c.1.1 1.6 2.4 3.9 3.3.5.2.8.3 1.1.4.5.2.9.1 1.3.1.4-.1 1.1-.5 1.2-.9.2-.4.2-.8.1-.9-.1-.2-.3-.2-.5-.3Z" />
    </svg>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={open ? 'navigation-chevron navigation-chevron--open' : 'navigation-chevron'}
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="m3.5 6 4.5 4 4.5-4" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10 5l5 5-5 5" />
    </svg>
  )
}

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  )
}

function SiteHeader() {
  const [studyOpen, setStudyOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const headerRef = useRef<HTMLElement>(null)
  const studyButtonRef = useRef<HTMLButtonElement>(null)
  const studyMenuRef = useRef<HTMLUListElement>(null)
  const mobileButtonRef = useRef<HTMLButtonElement>(null)
  const phoneHref = `tel:${businessInfo.phone.replace(/\s/g, '')}`
  const whatsappHref = `https://wa.me/${businessInfo.whatsapp}`

  function closeMenus() {
    setStudyOpen(false)
    setMobileOpen(false)
  }

  function announcePending(destination: string) {
    const shouldReturnToMobileMenu = mobileOpen
    const shouldReturnToStudyTrigger = studyOpen
    setAnnouncement(`${destination} navigation is planned for a later phase.`)
    closeMenus()

    if (shouldReturnToMobileMenu) {
      mobileButtonRef.current?.focus()
    } else if (shouldReturnToStudyTrigger) {
      studyButtonRef.current?.focus()
    }
  }

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setStudyOpen(false)
        setMobileOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (studyOpen) {
          setStudyOpen(false)
          studyButtonRef.current?.focus()
        } else if (mobileOpen) {
          setMobileOpen(false)
          mobileButtonRef.current?.focus()
        }
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileOpen, studyOpen])

  function focusStudyItem(index: number) {
    const items = studyMenuRef.current?.querySelectorAll<HTMLButtonElement>(
      '.study-menu__item',
    )
    items?.[index]?.focus()
  }

  function handleStudyTriggerKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setStudyOpen(true)
      requestAnimationFrame(() => {
        focusStudyItem(event.key === 'ArrowDown' ? 0 : studyLinks.length - 1)
      })
    }
  }

  function handleStudyMenuKeyDown(
    event: React.KeyboardEvent<HTMLUListElement>,
  ) {
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '.study-menu__item',
      ),
    )
    const activeIndex = items.findIndex((item) => item === document.activeElement)

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const direction = event.key === 'ArrowDown' ? 1 : -1
      focusStudyItem((activeIndex + direction + items.length) % items.length)
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      focusStudyItem(event.key === 'Home' ? 0 : items.length - 1)
    }
  }

  function handleNavigationBlur(event: React.FocusEvent<HTMLElement>) {
    if (
      event.relatedTarget instanceof Node &&
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      setStudyOpen(false)
      setMobileOpen(false)
    }
  }

  return (
    <header className="site-header" ref={headerRef}>
      <div className="top-contact-bar">
        <Container className="top-contact-bar__inner">
          <p className="top-contact-bar__message">
            Your Journey to China Starts Here.
          </p>
          <div className="top-contact-bar__links">
            <a className="top-contact-bar__link" href={phoneHref}>
              <PhoneIcon />
              <span>{businessInfo.phone}</span>
            </a>
            <a
              className="top-contact-bar__link top-contact-bar__link--whatsapp"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with MEEM Global Consultant on WhatsApp"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
          </div>
        </Container>
      </div>

      <div className="main-navigation">
        <Container className="main-navigation__inner">
          <a
            className="brand"
            href="/"
            aria-label={`${businessInfo.name}, home`}
            onClick={() => setAnnouncement('Home')}
          >
            <span className="brand__name">MEEM</span>
            <span className="brand__descriptor">GLOBAL CONSULTANT</span>
          </a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
            onClick={() => {
              setMobileOpen((open) => !open)
              setStudyOpen(false)
              setAnnouncement('')
            }}
            ref={mobileButtonRef}
          >
            <MenuIcon open={mobileOpen} />
          </button>

          <nav
            className="main-navigation__links"
            id="primary-navigation"
            aria-label="Main navigation"
            data-open={mobileOpen}
            onBlur={handleNavigationBlur}
          >
            <a className="navigation-link navigation-link--active" href="/" aria-current="page">
              Home
            </a>
            <button
              className="navigation-link"
              type="button"
              onClick={() => announcePending('About Us')}
            >
              About Us
            </button>
            <button
              className="navigation-link"
              type="button"
              onClick={() => announcePending('Services')}
            >
              Services
            </button>
            <div className="navigation-dropdown">
              <button
                className="navigation-link navigation-link--dropdown"
                type="button"
                id="study-menu-trigger"
                aria-expanded={studyOpen}
                aria-controls="study-menu"
                onClick={() => {
                  setStudyOpen((open) => !open)
                  setAnnouncement('')
                }}
                onKeyDown={handleStudyTriggerKeyDown}
                ref={studyButtonRef}
              >
                Study in China
                <ChevronIcon open={studyOpen} />
              </button>
              <ul
                className="study-menu"
                id="study-menu"
                aria-labelledby="study-menu-trigger"
                hidden={!studyOpen}
                onKeyDown={handleStudyMenuKeyDown}
                ref={studyMenuRef}
              >
                {studyLinks.map((label) => (
                  <li key={label}>
                    <button
                      className="study-menu__item"
                      type="button"
                      onClick={() => announcePending(label)}
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <button
              className="navigation-link"
              type="button"
              onClick={() => announcePending('Contact Us')}
            >
              Contact Us
            </button>
            <Button href={whatsappHref} external>
              Get Guidance <ArrowIcon />
            </Button>
          </nav>
        </Container>
      </div>

      <p
        className={
          announcement
            ? 'navigation-announcement navigation-announcement--visible'
            : 'navigation-announcement'
        }
        role="status"
        aria-live="polite"
      >
        {announcement}
      </p>
    </header>
  )
}

export default SiteHeader
