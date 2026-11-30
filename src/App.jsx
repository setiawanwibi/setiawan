import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Profile from './components/Profile'

import LoadingScreen from './components/LoadingScreen'
import AmbientBackground from './components/AmbientBackground'
import CommandPalette from './components/CommandPalette'
import DynamicIsland from './components/DynamicIsland'
import AmbientAudio from './components/AmbientAudio'

const Education = lazy(() => import('./components/Education'))
const Experience = lazy(() => import('./components/Experience'))
const Projects = lazy(() => import('./components/Projects'))
const Skills = lazy(() => import('./components/Skills'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function App() {
  const [loading, setLoading] = useState(true)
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

      {/* Ambient Background Sound */}

      <AmbientAudio />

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
        <Suspense fallback={null}>
          <Education />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
          <Footer />
        </Suspense>
      </main>

    </div>
  )
}

export default App