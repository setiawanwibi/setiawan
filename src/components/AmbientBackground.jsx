import { useEffect, useRef } from 'react'

/**
 * Renders a subtle, GPU-accelerated ambient background with slow-breathing
 * aurora orbs and a smooth cursor-following spotlight on fine-pointer devices.
 */
function AmbientBackground() {
  const spotlightRef = useRef(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches

    if (prefersReducedMotion || !hasFinePointer || !spotlightRef.current) {
      return
    }

    const spotlight = spotlightRef.current
    let targetX = window.innerWidth / 2
    let targetY = window.innerHeight / 3
    let currentX = targetX
    let currentY = targetY
    let rafId = null

    const handleMouseMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      spotlight.style.opacity = '1'
    }

    const handleMouseLeave = () => {
      spotlight.style.opacity = '0'
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.08
      currentY += (targetY - currentY) * 0.08
      spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`
      rafId = window.requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    rafId = window.requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [])

  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <div ref={spotlightRef} className="ambient-spotlight" />
    </div>
  )
}

export default AmbientBackground
