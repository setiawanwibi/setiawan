import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiSearch,
  FiArrowRight,
  FiCopy,
  FiCheck,
  FiSun,
  FiMoon,
  FiGlobe,
  FiFileText,
  FiX,
  FiFolder,
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import { baseProjects } from './Projects'

/**
 * Raycast/Vercel-style Ctrl+K / Cmd+K command palette for quick navigation
 * and portfolio actions.
 */
function CommandPalette({ isOpen, onClose }) {
  const { language, toggleLanguage, t } = useLanguage()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [emailCopied, setEmailCopied] = useState(false)
  const inputRef = useRef(null)

  const commands = useMemo(() => {
    const isId = language === 'ID'

    const navCommands = t.navbar.items.map((item) => ({
      id: `nav-${item.id}`,
      group: isId ? 'Navigasi' : 'Navigation',
      label: item.label,
      hint: `#${item.id}`,
      icon: <FiArrowRight />,
      action: () => {
        const el = document.getElementById(item.id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' })
        }
        onClose()
      },
    }))

    const isLight = document.documentElement.classList.contains('light')

    const actionCommands = [
      {
        id: 'action-copy-email',
        group: isId ? 'Aksi Cepat' : 'Quick Actions',
        label: emailCopied
          ? isId
            ? 'Email Disalin! (wibi202229@gmail.com)'
            : 'Email Copied! (wibi202229@gmail.com)'
          : isId
          ? 'Salin Alamat Email'
          : 'Copy Email Address',
        hint: 'wibi202229@gmail.com',
        icon: emailCopied ? <FiCheck /> : <FiCopy />,
        action: () => {
          navigator.clipboard?.writeText('wibi202229@gmail.com')
          setEmailCopied(true)
          setTimeout(() => {
            setEmailCopied(false)
            onClose()
          }, 700)
        },
      },
      {
        id: 'action-theme',
        group: isId ? 'Aksi Cepat' : 'Quick Actions',
        label: isLight
          ? isId
            ? 'Ganti ke Mode Gelap'
            : 'Switch to Dark Mode'
          : isId
          ? 'Ganti ke Mode Terang'
          : 'Switch to Light Mode',
        hint: isLight ? 'Dark' : 'Light',
        icon: isLight ? <FiMoon /> : <FiSun />,
        action: () => {
          const themeBtn = document.querySelector('.theme-toggle')
          if (themeBtn) {
            themeBtn.click()
          }
          onClose()
        },
      },
      {
        id: 'action-lang',
        group: isId ? 'Aksi Cepat' : 'Quick Actions',
        label: isId ? 'Switch Language to English' : 'Ganti Bahasa ke Indonesia',
        hint: language === 'ID' ? 'EN' : 'ID',
        icon: <FiGlobe />,
        action: () => {
          toggleLanguage()
          onClose()
        },
      },
      {
        id: 'action-resume',
        group: isId ? 'Aksi Cepat' : 'Quick Actions',
        label: t.hero.resumeBtn,
        hint: 'PDF',
        icon: <FiFileText />,
        action: () => {
          window.open('/cv-setiawan-wibisono.pdf', '_blank', 'noopener,noreferrer')
          onClose()
        },
      },
    ]

    const projectCommands = baseProjects.map((proj) => {
      const itemT = t.projects.items[proj.id] || {}
      const label = proj.systemName
        ? `${proj.systemName} — ${itemT.title || ''}`
        : itemT.title || ''
      return {
        id: `project-${proj.id}`,
        group: isId ? 'Proyek' : 'Projects',
        label,
        hint: itemT.category || proj.year,
        icon: <FiFolder />,
        action: () => {
          onClose()
          setTimeout(() => {
            window.dispatchEvent(
              new CustomEvent('open-project', { detail: proj.id })
            )
          }, 80)
        },
      }
    })

    return [...navCommands, ...projectCommands, ...actionCommands]
  }, [language, t, emailCopied, onClose, toggleLanguage])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 40)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowDown') {
        event.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        )
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setSelectedIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        )
      } else if (event.key === 'Enter' && filtered[selectedIndex]) {
        event.preventDefault()
        filtered[selectedIndex].action()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, filtered, selectedIndex, onClose])

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cmd-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
          onClick={onClose}
        >
          <motion.div
            className="cmd-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{
              type: 'spring',
              stiffness: 440,
              damping: 32,
              mass: 0.8,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cmd-window-bar">
              <div className="mac-traffic-lights">
                <button
                  type="button"
                  className="mac-dot mac-dot-red"
                  onClick={onClose}
                  aria-label="Close Spotlight"
                />
                <button
                  type="button"
                  className="mac-dot mac-dot-yellow"
                  onClick={onClose}
                  aria-label="Minimize Spotlight"
                />
                <span className="mac-dot mac-dot-green" aria-hidden="true" />
              </div>
              <span className="mac-window-title">Spotlight Search</span>
            </div>
            <div className="cmd-input-row">
              <FiSearch className="cmd-search-icon" />
              <input
                ref={inputRef}
                type="text"
                className="cmd-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  language === 'ID'
                    ? 'Ketik perintah atau bagian halaman...'
                    : 'Type a command or jump to section...'
                }
              />
              <button
                type="button"
                className="cmd-close-btn"
                onClick={onClose}
                aria-label="Close command palette"
              >
                <FiX />
              </button>
            </div>

            <div className="cmd-list">
              {filtered.length === 0 ? (
                <div className="cmd-empty">
                  {language === 'ID'
                    ? 'Tidak ada hasil ditemukan.'
                    : 'No matching commands found.'}
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-item ${idx === selectedIndex ? 'active' : ''}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.action}
                  >
                    <span className="cmd-item-left">
                      <span className="cmd-item-icon">{item.icon}</span>
                      <span className="cmd-item-label">{item.label}</span>
                    </span>
                    <span className="cmd-item-hint">{item.hint}</span>
                  </button>
                ))
              )}
            </div>

            <div className="cmd-footer">
              <span>↑↓ {language === 'ID' ? 'Pilih' : 'Navigate'}</span>
              <span>↵ {language === 'ID' ? 'Buka' : 'Select'}</span>
              <span>Esc {language === 'ID' ? 'Tutup' : 'Close'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}

export default CommandPalette
