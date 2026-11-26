import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * iOS-style Dynamic Island notification pill triggered via
 * `window.dispatchEvent(new CustomEvent('dynamic-island', { detail: { icon, text } }))`.
 */
function DynamicIsland() {
  const [toast, setToast] = useState(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const handleEvent = (event) => {
      const detail = event.detail
      if (!detail?.text) return

      setToast({
        id: Date.now(),
        icon: detail.icon || '✦',
        text: detail.text,
      })

      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }

      timerRef.current = setTimeout(() => {
        setToast(null)
      }, 2100)
    }

    window.addEventListener('dynamic-island', handleEvent)
    return () => {
      window.removeEventListener('dynamic-island', handleEvent)
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  return createPortal(
    <div className="dynamic-island-anchor" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="dynamic-island-pill"
            initial={{ opacity: 0, y: -18, scale: 0.72 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.78 }}
            transition={{
              type: 'spring',
              stiffness: 480,
              damping: 32,
              mass: 0.75,
            }}
          >
            <span className="dynamic-island-icon" aria-hidden="true">
              {toast.icon}
            </span>
            <span className="dynamic-island-text">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  )
}

export default DynamicIsland
