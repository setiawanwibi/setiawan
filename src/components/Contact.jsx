import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FiArrowUpRight,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiMessageCircle,
  FiCopy,
  FiCheck,
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import WordReveal from './WordReveal'

function Contact() {
  const { t, language } = useLanguage()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = (event) => {
    event.preventDefault()
    event.stopPropagation()

    navigator.clipboard?.writeText('wibi202229@gmail.com')
    setCopied(true)
    window.dispatchEvent(
      new CustomEvent('dynamic-island', {
        detail: {
          icon: '✓',
          text:
            language === 'ID'
              ? 'Email disalin ke clipboard'
              : 'Email copied to clipboard',
        },
      })
    )
    setTimeout(() => setCopied(false), 2000)
  }

  const contacts = [
    {
      icon: <FiMail />,
      label: 'Email',
      value: 'wibi202229@gmail.com',
      href: 'mailto:wibi202229@gmail.com',
    },
    {
      icon: <FiLinkedin />,
      label: 'LinkedIn',
      value: 'Muhammad Setiawan Wibisono',
      href: 'https://www.linkedin.com/in/muhammad-setiawan-wibisono-37a047314/',
    },
    {
      icon: <FiGithub />,
      label: 'GitHub',
      value: 'github.com/setiawanwibi',
      href: 'https://github.com/setiawanwibi',
    },
  ]

  return (
    <section id="contact" className="contact-section">
      <div className="container">

        <motion.div
          className="contact-wrapper"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >

          {/* Ambient effects */}
          <div className="contact-glow contact-glow-blue"></div>
          <div className="contact-glow contact-glow-yellow"></div>
          <div className="contact-grid"></div>

          {/* macOS Window Bar */}
          <div className="contact-window-bar">
            <div className="mac-traffic-lights" aria-hidden="true">
              <span className="mac-dot mac-dot-red" />
              <span className="mac-dot mac-dot-yellow" />
              <span className="mac-dot mac-dot-green" />
            </div>
            <span className="mac-window-title">
              {t.contact.eyebrow}
            </span>
          </div>

          {/* Main Content */}
          <div className="contact-content">

            <motion.div
              className="contact-eyebrow"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              <div className="contact-eyebrow-icon">
                <FiMessageCircle />
              </div>

              <span>{t.contact.eyebrow}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <WordReveal
                startText={t.contact.headingStart}
                endText={t.contact.headingEnd}
              />
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {t.contact.description}
            </motion.p>

            {/* Contact Cards */}
            <div className="contact-actions">

              {contacts.map((contact, index) => (
                <motion.a
                  href={contact.href}
                  target={
                    contact.label === 'Email'
                      ? undefined
                      : '_blank'
                  }
                  rel={
                    contact.label === 'Email'
                      ? undefined
                      : 'noreferrer'
                  }
                  className="contact-card"
                  key={contact.label}
                  initial={{
                    opacity: 0,
                    y: 25,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: false,
                    amount: 0.15,
                  }}
                  transition={{
                    delay: 0.35 + index * 0.1,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -6,
                  }}
                >

                  <div className="contact-icon">
                    {contact.icon}
                  </div>

                  <div className="contact-info">
                    <span>
                      {contact.label}
                    </span>

                    <strong>
                      {contact.value}
                    </strong>
                  </div>

                  {contact.label === 'Email' ? (
                    <button
                      type="button"
                      className={`contact-copy-btn ${copied ? 'copied' : ''}`}
                      onClick={handleCopyEmail}
                      aria-label={language === 'ID' ? 'Salin email' : 'Copy email'}
                      title={language === 'ID' ? 'Salin email' : 'Copy email'}
                    >
                      {copied ? <FiCheck /> : <FiCopy />}
                      <span>
                        {copied
                          ? (language === 'ID' ? 'Disalin' : 'Copied')
                          : (language === 'ID' ? 'Salin' : 'Copy')}
                      </span>
                    </button>
                  ) : (
                    <FiArrowUpRight
                      className="contact-arrow"
                    />
                  )}

                </motion.a>
              ))}

            </div>

          </div>

          {/* Bottom Bar */}
          <motion.div
            className="contact-bottom"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: 0.65, duration: 0.6 }}
          >

            <div className="contact-currently">
              <span>{t.contact.currentlyLabel}</span>

              <strong>
                {t.contact.currentlyStatus}
              </strong>
            </div>

            <div className="availability">
              <span className="availability-dot"></span>

              <span className="availability-text">
                {t.contact.available}
              </span>
            </div>

          </motion.div>

        </motion.div>

      </div>
    </section>
  )
}

export default Contact