import { motion } from 'framer-motion'
import {
  FiCode,
  FiDatabase,
  FiLayout,
  FiMonitor,
  FiArrowUpRight,
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import WordReveal from './WordReveal'

function Profile() {
  const { t } = useLanguage()

  const focusIcons = [
    <FiCode key="code" />,
    <FiMonitor key="monitor" />,
    <FiLayout key="layout" />,
    <FiDatabase key="database" />,
  ]

  const focusAreas = t.profile.focusAreas.map((item, index) => ({
    ...item,
    icon: focusIcons[index],
  }))

  return (
    <section id="about" className="profile-section">
      <div className="container">

        {/* Section Header */}
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            {t.profile.sectionLabel}
          </span>

          <h2>
            <WordReveal
              startText={t.profile.headingStart}
              endText={t.profile.headingEnd}
            />
          </h2>

          <p>
            {t.profile.subheading}
          </p>
        </motion.div>

        {/* Main Profile */}
        <div className="profile-grid">

          <motion.div
            className="profile-intro"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >
            <span className="profile-number">
              01
            </span>

            <h3>
              {t.profile.introTitleStart}
              <br />
              {t.profile.introTitleMid}
              <span>{t.profile.introTitleEnd}</span>
            </h3>

            <p>
              {t.profile.introP1}
            </p>

            <p>
              {t.profile.introP2}
            </p>

            <a
              href="#experience"
              className="text-link"
            >
              {t.profile.exploreExp}
              <FiArrowUpRight />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="profile-stats"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.7 }}
          >

            <motion.div
              className="stat-card"
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <span>{t.profile.stats.graduatedLabel}</span>
              <strong>{t.profile.stats.graduatedYear}</strong>
              <small>{t.profile.stats.graduatedMajor}</small>
            </motion.div>

            <motion.div
              className="stat-card"
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <span>{t.profile.stats.academicLabel}</span>
              <strong>{t.profile.stats.academicGpa}</strong>
              <small>{t.profile.stats.academicScale}</small>
            </motion.div>

            <motion.div
              className="stat-card stat-card-wide"
              whileHover={{ y: -6, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <span>{t.profile.stats.educationLabel}</span>
              <strong>
                {t.profile.stats.educationSchool}
              </strong>
              <small>
                {t.profile.stats.educationDept}
              </small>
            </motion.div>

          </motion.div>

        </div>

        {/* Focus Areas */}
        <motion.div
          className="focus-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
        >
          <div>
            <span className="section-label">
              {t.profile.focusLabel}
            </span>

            <h3>
              {t.profile.focusTitleStart}
              <span>{t.profile.focusTitleEnd}</span>
            </h3>
          </div>
        </motion.div>

        <div className="focus-grid">

          {focusAreas.map((item, index) => (
            <motion.div
              className="focus-card"
              key={item.title}
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              whileHover={{
                y: -8,
                scale: 1.015,
                transition: { type: 'spring', stiffness: 320, damping: 22 },
              }}
              whileTap={{ scale: 0.985 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="focus-icon">
                {item.icon}
              </div>

              <div>
                <span className="focus-index">
                  0{index + 1}
                </span>

                <h4>{item.title}</h4>

                <p>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Profile