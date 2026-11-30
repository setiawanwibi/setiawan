import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  FiBriefcase,
  FiBookOpen,
  FiCamera,
  FiArrowUpRight,
  FiExternalLink,
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import WordReveal from './WordReveal'

import bbpomImg from '../assets/experience/bbpom.jpg'
import sertifikatmulmed from '../assets/experience/sertifikatmulmed.png'
import fotographer from '../assets/experience/fotographer.png'
import plnInternshipImg from '../assets/experience/pln-internship.jpg'
import sertifikatkp from '../assets/experience/sertifikatkp.png'

function Experience() {
  const { t, language } = useLanguage()
  const [cardSlides, setCardSlides] = useState({})
  const [lightbox, setLightbox] = useState(null)
  const [isLightboxExpanded, setIsLightboxExpanded] = useState(false)
  const touchStartX = useRef(null)

  const experienceAssets = [
    {
      icon: <FiBriefcase />,
      image: bbpomImg,
      images: [bbpomImg],
      imageAlt: 'Balai Besar POM di Bandar Lampung',
    },
    {
      icon: <FiBookOpen />,
      image: sertifikatmulmed,
      images: [sertifikatmulmed],
      imageAlt: 'Multimedia Assistant Lecturer Certificate',
    },
    {
      icon: <FiCamera />,
      image: fotographer,
      images: [fotographer],
      imageAlt: 'Photography and video documentation',
    },
    {
      icon: <FiBriefcase />,
      image: plnInternshipImg,
      images: [plnInternshipImg, sertifikatkp],
      imageAlt: 'PT PLN (Persero) UP3 Tanjung Karang Internship',
    },
  ]

  const experiences = t.experience.items.map((item, index) => ({
    ...item,
    ...experienceAssets[index],
  }))

  const setSlide = (expIndex, nextIdx) => {
    setCardSlides((prev) => ({ ...prev, [expIndex]: nextIdx }))
  }

  useEffect(() => {
    if (!lightbox) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightbox(null)
      } else if (event.key === 'ArrowRight' && lightbox.images.length > 1) {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.images.length }
            : null
        )
      } else if (event.key === 'ArrowLeft' && lightbox.images.length > 1) {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null
        )
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [lightbox])
  
  return (
    <section id="experience" className="experience-section">
      <div className="container">

        {/* ================================
            SECTION HEADING
        ================================ */}

        <motion.div
          className="section-heading experience-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span className="section-label">
            {t.experience.sectionLabel}
          </span>

          <h2>
            <WordReveal
              startText={t.experience.headingStart}
              endText={t.experience.headingEnd}
            />
          </h2>

          <p>
            {t.experience.subheading}
          </p>
        </motion.div>


        {/* ================================
            EXPERIENCE TIMELINE
        ================================ */}

        <div className="experience-list">

          {experiences.map((experience, index) => (

            <motion.article
              className="experience-card"
              key={`${experience.year}-${experience.title}`}

              initial={{
                opacity: 0,
                y: 36,
                scale: 0.97,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}

              viewport={{
                once: false,
                amount: 0.15,
              }}

              whileHover={{
                y: -7,
                scale: 1.01,
                transition: { type: 'spring', stiffness: 300, damping: 22 },
              }}

              transition={{
                duration: 0.6,
                delay: Math.min(index * 0.1, 0.28),
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              {/* ================================
                  TIMELINE YEAR
              ================================ */}

              <div className="experience-year">

                <span>
                  {experience.year}
                </span>

                <div className="experience-line">
                  <span></span>
                </div>

              </div>


              {/* ================================
                  MAIN CONTENT
              ================================ */}

              <div className="experience-main">

                <div className="experience-top">

                  <motion.div
                    className="experience-icon"
                    whileHover={{
                      scale: 1.08,
                      rotate: -4,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                  >
                    {experience.icon}
                  </motion.div>


                  <div className="experience-heading-content">

                    <span className="experience-type">
                      {experience.type}
                    </span>

                    <h3>
                      {experience.title}
                    </h3>

                    <h4>
                      {experience.organization}
                    </h4>

                    <div className="experience-meta">

                      <span>
                        {experience.period}
                      </span>

                      <span className="experience-meta-dot">
                        ·
                      </span>

                      <span>
                        {experience.employment}
                      </span>

                      <span className="experience-meta-dot">
                        ·
                      </span>

                      <span>
                        {experience.mode}
                      </span>

                    </div>

                  </div>

                </div>


                {/* DESCRIPTION */}

                <p className="experience-description">
                  {experience.description}
                </p>


                {/* TAGS */}

                <div className="experience-tags">

                  {experience.tags.map((tag) => (
                    <span key={tag}>
                      {tag}
                    </span>
                  ))}

                </div>

              </div>


              {/* ================================
                  EVIDENCE
              ================================ */}

              <motion.div
                className="experience-evidence"
                whileHover={{
                  y: -4,
                }}
                transition={{
                  duration: 0.25,
                }}
              >

                <div
                  className="experience-image"
                  onClick={() =>
                    setLightbox({
                      title: `${experience.title} — ${experience.organization}`,
                      images: experience.images || [experience.image],
                      index: cardSlides[index] || 0,
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      setLightbox({
                        title: `${experience.title} — ${experience.organization}`,
                        images: experience.images || [experience.image],
                        index: cardSlides[index] || 0,
                      })
                    }
                  }}
                >

                  <img
                    src={
                      (experience.images &&
                        experience.images[cardSlides[index] || 0]) ||
                      experience.image
                    }
                    alt={experience.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="experience-image-overlay">

                    <span>
                      {t.experience.viewEvidence}
                    </span>

                    <FiExternalLink />

                  </div>

                </div>

                {experience.images && experience.images.length > 1 && (
                  <div
                    className="experience-image-switcher"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {experience.images.map((_, imgIdx) => (
                      <button
                        key={imgIdx}
                        type="button"
                        className={`exp-switch-pill ${
                          (cardSlides[index] || 0) === imgIdx ? 'active' : ''
                        }`}
                        onClick={() => setSlide(index, imgIdx)}
                      >
                        {imgIdx === 0
                          ? 'Cover'
                          : language === 'ID'
                          ? 'Sertifikat'
                          : 'Certificate'}
                      </button>
                    ))}
                  </div>
                )}

              </motion.div>


              {/* NUMBER */}

              <div className="experience-number">
                0{index + 1}
              </div>

            </motion.article>

          ))}

        </div>


        {/* ================================
            EXPERIENCE NOTE
        ================================ */}

        <motion.div
          className="experience-note"

          initial={{
            opacity: 0,
            y: 15,
          }}

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{
            once: false,
            amount: 0.2,
          }}

          transition={{
            duration: 0.6,
            delay: 0.25,
          }}
        >

          <span>
            {t.experience.noteText}
          </span>

          <a href="#projects">
            {t.experience.noteLink}
            <FiArrowUpRight />
          </a>

        </motion.div>

      </div>

      {createPortal(
        <AnimatePresence>
          {lightbox && (
            <motion.div
              className="exp-lightbox-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.32, 0.72, 0, 1] }}
              onClick={() => {
                setLightbox(null)
                setIsLightboxExpanded(false)
              }}
            >
              <motion.div
                className={`exp-lightbox-dialog ${
                  isLightboxExpanded ? 'expanded' : ''
                }`}
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 32,
                  mass: 0.85,
                }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="exp-lightbox-header">
                  <div className="mac-traffic-lights">
                    <button
                      type="button"
                      className="mac-dot mac-dot-red"
                      onClick={() => {
                        setLightbox(null)
                        setIsLightboxExpanded(false)
                      }}
                      aria-label="Close evidence"
                    />
                    <button
                      type="button"
                      className="mac-dot mac-dot-yellow"
                      onClick={() => {
                        setLightbox(null)
                        setIsLightboxExpanded(false)
                      }}
                      aria-label="Minimize evidence"
                    />
                    <button
                      type="button"
                      className="mac-dot mac-dot-green"
                      onClick={() => setIsLightboxExpanded((prev) => !prev)}
                      aria-label="Expand evidence"
                    />
                  </div>
                  <h4>{lightbox.title}</h4>
                  <button
                    type="button"
                    className="exp-lightbox-close"
                    onClick={() => {
                      setLightbox(null)
                      setIsLightboxExpanded(false)
                    }}
                    aria-label="Close evidence"
                  >
                    <FiX />
                  </button>
                </div>

                <div
                  className="exp-lightbox-media"
                  onTouchStart={(event) => {
                    touchStartX.current = event.touches[0].clientX
                  }}
                  onTouchEnd={(event) => {
                    if (
                      touchStartX.current === null ||
                      lightbox.images.length <= 1
                    ) {
                      return
                    }
                    const dx = event.changedTouches[0].clientX - touchStartX.current
                    touchStartX.current = null
                    if (Math.abs(dx) < 42) return
                    setLightbox((prev) =>
                      prev
                        ? {
                            ...prev,
                            index:
                              dx < 0
                                ? (prev.index + 1) % prev.images.length
                                : (prev.index - 1 + prev.images.length) %
                                  prev.images.length,
                          }
                        : null
                    )
                  }}
                >
                  <img
                    src={lightbox.images[lightbox.index]}
                    alt={`${lightbox.title} (${lightbox.index + 1})`}
                  />

                  {lightbox.images.length > 1 && (
                    <>
                      <span className="modal-gallery-counter">
                        {lightbox.index + 1} / {lightbox.images.length}
                      </span>

                      <button
                        type="button"
                        className="gallery-nav gallery-prev"
                        onClick={() =>
                          setLightbox((prev) => ({
                            ...prev,
                            index:
                              (prev.index - 1 + prev.images.length) %
                              prev.images.length,
                          }))
                        }
                        aria-label="Previous evidence"
                      >
                        <FiChevronLeft />
                      </button>

                      <button
                        type="button"
                        className="gallery-nav gallery-next"
                        onClick={() =>
                          setLightbox((prev) => ({
                            ...prev,
                            index: (prev.index + 1) % prev.images.length,
                          }))
                        }
                        aria-label="Next evidence"
                      >
                        <FiChevronRight />
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  )
}

export default Experience