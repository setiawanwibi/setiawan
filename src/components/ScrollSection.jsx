import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

/**
 * Wraps a portfolio section with smooth scroll-linked entrance and exit
 * transitions (opacity, vertical drift, and subtle scale).
 */
function ScrollSection({ children, isHero = false }) {
  const containerRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: isHero ? ['start start', 'end start'] : ['start 95%', 'end 5%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  })

  const opacity = useTransform(
    smoothProgress,
    isHero ? [0, 0.65, 1] : [0, 0.08, 0.92, 1],
    isHero ? [1, 1, 0.22] : [0.22, 1, 1, 0.22]
  )

  const y = useTransform(
    smoothProgress,
    isHero ? [0, 0.65, 1] : [0, 0.08, 0.92, 1],
    isHero ? [0, 0, -32] : [36, 0, 0, -28]
  )

  const scale = useTransform(
    smoothProgress,
    isHero ? [0, 0.65, 1] : [0, 0.08, 0.92, 1],
    isHero ? [1, 1, 0.985] : [0.982, 1, 1, 0.982]
  )

  if (shouldReduceMotion) {
    return <div ref={containerRef}>{children}</div>
  }

  return (
    <div ref={containerRef} className="scroll-section-wrapper">
      <motion.div
        style={{
          opacity,
          y,
          scale,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}

export default ScrollSection
