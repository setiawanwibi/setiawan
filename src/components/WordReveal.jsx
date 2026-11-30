import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Splits a heading into words and animates each word sequentially
 * using GSAP + ScrollTrigger as the heading enters the viewport.
 */
function WordReveal({ startText = '', endText = '' }) {
  const containerRef = useRef(null)

  const startWords = startText.trim() ? startText.trim().split(/\s+/) : []
  const endWords = endText.trim() ? endText.trim().split(/\s+/) : []

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll('.gsap-word-inner')
      if (!words.length) return

      gsap.fromTo(
        words,
        {
          y: 18,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            toggleActions: 'play none none reverse',
            invalidateOnRefresh: true,
          },
        }
      )
    }, containerRef)

    const t1 = setTimeout(() => ScrollTrigger.refresh(), 150)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 600)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      ctx.revert()
    }
  }, [startText, endText])

  return (
    <span ref={containerRef} className="gsap-word-reveal">
      {startWords.map((word, index) => (
        <span key={`s-${index}-${word}`} className="gsap-word-mask">
          <span className="gsap-word-inner">{word}</span>
          {(index < startWords.length - 1 || endWords.length > 0) && '\u00A0'}
        </span>
      ))}
      {endWords.length > 0 && (
        <span className="gsap-word-accent">
          {endWords.map((word, index) => (
            <span key={`e-${index}-${word}`} className="gsap-word-mask">
              <span className="gsap-word-inner">{word}</span>
              {index < endWords.length - 1 && '\u00A0'}
            </span>
          ))}
        </span>
      )}
    </span>
  )
}

export default WordReveal
