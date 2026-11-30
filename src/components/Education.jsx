import { motion } from 'framer-motion'
import {
  FiBookOpen,
  FiAward,
  FiArrowUpRight,
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import WordReveal from './WordReveal'

function Education() {
  const { t } = useLanguage()

  const education = t.education.items
  const academicFocus = t.education.academicFocusList

  return (
    <section id="education" className="education-section">
      <div className="container">

        {/* Heading */}

        <motion.div
          className="section-heading education-heading"
          initial={{
            opacity: 0,
            y: 30,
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
          }}
        >
          <span className="section-label">
            {t.education.sectionLabel}
          </span>

          <h2>
            <WordReveal
              startText={t.education.headingStart}
              endText={t.education.headingEnd}
            />
          </h2>

          <p>
            {t.education.subheading}
          </p>
        </motion.div>

        {/* Main Grid */}

        <div className="education-grid">

          {/* Timeline */}

          <div className="education-list">

            {education.map((item, index) => (
              <motion.article
                className={`education-item ${
                  item.featured
                    ? 'education-item-featured'
                    : ''
                }`}
                key={item.institution}
                initial={{
                  opacity: 0,
                  x: -30,
                  scale: 0.97,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                viewport={{
                  once: false,
                  amount: 0.15,
                }}
                whileHover={{
                  y: -5,
                  scale: 1.01,
                  transition: { type: 'spring', stiffness: 320, damping: 22 },
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >

                <div className="education-period">
                  {item.period}
                </div>

                <div className="education-marker">
                  <div></div>
                </div>

                <div className="education-content">

                  <span className="education-level">
                    {item.level}
                  </span>

                  <h3>
                    {item.degree}
                  </h3>

                  <h4>
                    {item.institution}
                  </h4>

                  <p>
                    {item.detail}
                  </p>

                  {item.highlight && (
                    <div className="education-highlight">
                      <FiAward />

                      <span>
                        {item.highlight}
                      </span>
                    </div>
                  )}

                </div>

              </motion.article>
            ))}

          </div>

          {/* Academic Focus */}

          <motion.aside
            className="education-side"
            initial={{
              opacity: 0,
              x: 30,
              scale: 0.97,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            viewport={{
              once: false,
              amount: 0.15,
            }}
            whileHover={{
              y: -6,
              scale: 1.01,
              transition: { type: 'spring', stiffness: 320, damping: 22 },
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <div className="education-side-icon">
              <FiBookOpen />
            </div>

            <span className="section-label">
              {t.education.sideLabel}
            </span>

            <h3>
              {t.education.sideTitleStart}
              <span>{t.education.sideTitleEnd}</span>
            </h3>

            <p>
              {t.education.sideDescription}
            </p>

            <div className="academic-focus-list">

              {academicFocus.map((focus) => (
                <span key={focus}>
                  {focus}
                </span>
              ))}

            </div>

            <a
              href="#projects"
              className="education-link"
            >
              {t.education.sideLink}
              <FiArrowUpRight />
            </a>

          </motion.aside>

        </div>

      </div>
    </section>
  )
}

export default Education