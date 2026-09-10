import { useEffect, useState } from 'react'

function Navbar() {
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
    const sections = document.querySelectorAll(
      '#home, #about, #experience, #projects, #skills, #contact'
    )

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )

        if (visibleSections.length > 0) {
          setActiveSection(
            visibleSections[0].target.id
          )
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    )

    sections.forEach(section =>
      observer.observe(section)
    )

    return () => observer.disconnect()
  }, [])

  // ================================
  // ACTIONS
  // ================================

  const toggleTheme = () => {
    setIsLight(prev => !prev)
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

  const navItems = [
    {
      id: 'home',
      label: 'Home',
    },
    {
      id: 'about',
      label: 'About',
    },
    {
      id: 'experience',
      label: 'Experience',
    },
    {
      id: 'projects',
      label: 'Projects',
    },
    {
      id: 'skills',
      label: 'Skills',
    },
    {
      id: 'contact',
      label: 'Contact',
    },
  ]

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
          Muhammad Setiawan Wibisono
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
            </a>
          ))}

        </nav>


        {/* =================================
            NAVBAR ACTIONS
        ================================== */}

        <div className="navbar-actions">

          {/* Theme Toggle */}

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={
              isLight
                ? 'Switch to dark mode'
                : 'Switch to light mode'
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

          <div className="mobile-sidebar-title">

            <span className="mobile-sidebar-label">
              NAVIGATION
            </span>

            <span className="mobile-sidebar-count">
              06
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

          <span className="mobile-sidebar-bottom-label">
            Available for opportunities
          </span>


          <a
            href="#contact"
            onClick={closeMenu}
          >

            <span>
              Get in Touch
            </span>

            <span className="mobile-sidebar-cta-arrow">
              ↗
            </span>

          </a>

        </div>

      </aside>

    </header>
  )
}

export default Navbar