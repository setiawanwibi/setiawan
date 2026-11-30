import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/useLanguage'

function LoadingScreen({ onComplete }) {
  const { t } = useLanguage()

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 1150)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="loading-screen intro-tech"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -28,
      }}
      transition={{
        duration: 0.45,
        ease: [0.32, 0.72, 0, 1],
      }}
    >
      <motion.div
        className="intro-tech-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="intro-tech-wordmark">
          Setiawan<span>.</span>
        </div>

        <p className="intro-tech-role">{t.loading.role}</p>

        <div className="intro-tech-bar" aria-hidden="true">
          <motion.div
            className="intro-tech-bar-fill"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default LoadingScreen
