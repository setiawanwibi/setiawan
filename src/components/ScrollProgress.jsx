import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Hairline top scroll progress indicator driven by page scroll position.
 */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{ scaleX }}
      aria-hidden="true"
    />
  )
}

export default ScrollProgress
