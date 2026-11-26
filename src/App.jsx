import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Profile from './components/Profile'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
// import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

import LoadingScreen from './components/LoadingScreen'
import AmbientBackground from './components/AmbientBackground'
import CommandPalette from './components/CommandPalette'
import DynamicIsland from './components/DynamicIsland'

function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return !sessionStorage.getItem('portfolio_loaded')
    } catch {
      return true
    }
  })
  const [cmdOpen, setCmdOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCmdOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="app">

      {/* Loading Screen */}

      <AnimatePresence>
        {loading && (
          <LoadingScreen
            onComplete={() => setLoading(false)}
          />
        )}
      </AnimatePresence>


      {/* Ambient Background */}

      <AmbientBackground />

      {/* Dynamic Island Notification */}

      <DynamicIsland />

      {/* Command Palette (Ctrl+K / Cmd+K) */}

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
      />

      {/* Portfolio */}

      <Navbar onOpenCommand={() => setCmdOpen(true)} />

      <main>
        <Hero />
        <Profile />
        <Education />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </main>

    </div>
  )
}

export default App