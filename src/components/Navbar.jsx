import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'

function Navbar({ onOpenCommand }) {
  const { language, toggleLanguage, t } = useLanguage()

  const [isLight, setIsLight] = useState(() => {
    return localStorage.getItem('theme') === 'light'
  })

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    document.documentElement.classList.toggle('light', isLight)
    localStorage.setItem('theme', isLight ? 'light' : 'dark')
  }, [isLight])

  // ================================
  // ACTIVE SECTION ON SCROLL
  // ================================

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'education',
      'experience',
      'projects',
      'skills',
      'contact',
    ]

    let rafId = null

    const updateActiveSection = () => {
      rafId = null

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40

      if (nearBottom) {
        setActiveSection('contact')
        return
      }

      const triggerY = Math.max(140, window.innerHeight * 0.35)
      let current = 'home'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id
        }
      }

      setActiveSection(current)
    }

    const handleScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateActiveSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  // ================================
  // ACTIONS
  // ================================

  const toggleTheme = () => {
    setIsLight((prev) => {
      const next = !prev
      window.dispatchEvent(
        new CustomEvent('dynamic-island', {
          detail: {
            icon: next ? '☀' : '🌙',
            text: next ? 'Light Mode' : 'Dark Mode',
          },
        })
      )
      return next
    })
  }

  const handleLanguageToggle = () => {
    const nextLang = language === 'ID' ? 'EN' : 'ID'
    toggleLanguage()
    window.dispatchEvent(
      new CustomEvent('dynamic-island', {
        detail: {
          icon: '🌐',
          text: nextLang === 'ID' ? 'Bahasa Indonesia' : 'English',
        },
      })
    )
  }

  const toggleMenu = () => {
    setIsMenuOpen(prev => !prev)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  // ================================
  // NAVIGATION
  // ================================

  const navItems = t.navbar.items

  return (
    <header className="navbar">

      {/* =================================
          NAVBAR CONTAINER
      ================================== */}

      <div className="container navbar-container">

        {/* =================================
            LOGO
        ================================== */}

        <a
          href="#home"
          className="navbar-logo"
          onClick={closeMenu}
        >
          Setiawan.
        </a>


        {/* =================================
            DESKTOP NAVIGATION
        ================================== */}

        <nav className="navbar-menu">

          {navItems.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={
                activeSection === item.id
                  ? 'active'
                  : ''
              }
              onClick={() => {
                setActiveSection(item.id)
                closeMenu()
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.span
                  layoutId="navbar-active-indicator"
                  className="navbar-active-indicator"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 32,
                  }}
                />
              )}
            </a>
          ))}

        </nav>


        {/* =================================
            NAVBAR ACTIONS
        ================================== */}

        <div className="navbar-actions">

          {/* Command Palette Trigger */}

          {onOpenCommand && (
            <button
              type="button"
              className="cmd-trigger"
              onClick={onOpenCommand}
              aria-label="Open Spotlight command palette"
              title="Ctrl + K"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="13"
                height="13"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className="cmd-trigger-text">Spotlight</span>
              <kbd className="cmd-trigger-kbd">⌘K</kbd>
            </button>
          )}

          {/* Language Toggle */}

          <button
            type="button"
            className="lang-toggle"
            onClick={handleLanguageToggle}
            aria-label={t.navbar.langSwitchTitle}
            title={t.navbar.langSwitchTitle}
          >
            <span className={`lang-badge ${language === 'ID' ? 'active' : ''}`}>
              ID
            </span>
            <span className="lang-divider">/</span>
            <span className={`lang-badge ${language === 'EN' ? 'active' : ''}`}>
              EN
            </span>
          </button>

          {/* Theme Toggle */}

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={
              isLight
                ? t.navbar.themeDark
                : t.navbar.themeLight
            }
          >

            {isLight ? (

              /* Sun */

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                width="17"
                height="17"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                />

                <path d="M12 2v2" />
                <path d="M12 20v2" />

                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />

                <path d="M2 12h2" />
                <path d="M20 12h2" />

                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>

            ) : (

              /* Moon */

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                width="17"
                height="17"
                aria-hidden="true"
              >
                <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.7 6.7 0 0 0 9.8 9.8Z" />
              </svg>

            )}

          </button>


          {/* =================================
              MOBILE MENU BUTTON
          ================================== */}

          <button
            type="button"
            className={`navbar-toggle ${
              isMenuOpen ? 'active' : ''
            }`}
            onClick={toggleMenu}
            aria-label={
              isMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>

      </div>


      {/* =================================
          MOBILE MENU OVERLAY
      ================================== */}

      <div
        className={`mobile-sidebar-overlay ${
          isMenuOpen ? 'show' : ''
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />


      {/* =================================
          MOBILE TOP MENU
      ================================== */}

      <aside
        className={`mobile-sidebar ${
          isMenuOpen ? 'open' : ''
        }`}
        aria-hidden={!isMenuOpen}
      >

        {/* =================================
            MENU HEADER
        ================================== */}

        <div className="mobile-sidebar-header">

          <div className="mac-traffic-lights">
            <button
              type="button"
              className="mac-dot mac-dot-red"
              onClick={closeMenu}
              aria-label="Close navigation menu"
            />
            <button
              type="button"
              className="mac-dot mac-dot-yellow"
              onClick={closeMenu}
              aria-label="Minimize navigation menu"
            />
            <span className="mac-dot mac-dot-green" aria-hidden="true" />
          </div>

          <div className="mobile-sidebar-title">

            <span className="mobile-sidebar-label">
              {t.navbar.mobileNavLabel}
            </span>

            <span className="mobile-sidebar-count">
              {String(navItems.length).padStart(2, '0')}
            </span>

          </div>


          {/* Close Button */}

          <button
            type="button"
            className="mobile-sidebar-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <span></span>
            <span></span>
          </button>

        </div>


        {/* =================================
            MOBILE NAVIGATION
        ================================== */}

        <nav className="mobile-sidebar-menu">

          {navItems.map((item, index) => (

            <a
              key={item.id}
              href={`#${item.id}`}
              className={
                activeSection === item.id
                  ? 'active'
                  : ''
              }
              onClick={() => {
                setActiveSection(item.id)
                closeMenu()
              }}
            >

              {/* Number */}

              <span className="mobile-nav-number">
                {String(index + 1).padStart(2, '0')}
              </span>


              {/* Label */}

              <span className="mobile-nav-label">
                {item.label}
              </span>


              {/* Arrow */}

              <span className="mobile-nav-arrow">
                ↗
              </span>

            </a>

          ))}

        </nav>


        {/* =================================
            MOBILE MENU BOTTOM
        ================================== */}

        <div className="mobile-sidebar-bottom">

          <div className="mobile-sidebar-lang">
            <span className="mobile-sidebar-lang-label">
              {language === 'ID' ? 'Bahasa' : 'Language'}
            </span>
            <button
              type="button"
              className="lang-toggle"
              onClick={handleLanguageToggle}
              aria-label={t.navbar.langSwitchTitle}
              title={t.navbar.langSwitchTitle}
            >
              <span className={`lang-badge ${language === 'ID' ? 'active' : ''}`}>
                ID
              </span>
              <span className="lang-divider">/</span>
              <span className={`lang-badge ${language === 'EN' ? 'active' : ''}`}>
                EN
              </span>
            </button>
          </div>

          <div className="mobile-sidebar-cta-row">
            <div className="mobile-sidebar-status">
              <span className="hero-status-dot" aria-hidden="true" />
              <span className="mobile-sidebar-bottom-label">
                {t.navbar.mobileAvailable}
              </span>
            </div>

            <a
              href="#contact"
              className="mobile-sidebar-cta-btn"
              onClick={closeMenu}
            >
              <span>
                {t.navbar.mobileCta}
              </span>

              <span className="mobile-sidebar-cta-arrow">
                ↗
              </span>
            </a>
          </div>

        </div>

        <div className="ios-home-indicator" aria-hidden="true" />

      </aside>

    </header>
  )
}

export default Navbar