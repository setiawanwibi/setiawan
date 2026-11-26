import { useEffect, useState } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  FiArrowUpRight,
  FiDownload,
  FiMapPin
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'

function Hero() {
  const { t, language } = useLanguage()
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false })
  const [hasDragged, setHasDragged] = useState(false)
  const [localTime, setLocalTime] = useState(() =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  )

  useEffect(() => {
    const updateClock = () => {
      setLocalTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
      )
    }
    const timer = setInterval(updateClock, 30000)
    return () => clearInterval(timer)
  }, [])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const dragX = useMotionValue(0)
  const dragY = useMotionValue(0)

  // Resting distance from strap top anchor (-145px) to ring center (~60px)
  const REST_LENGTH = 205
  const STRAP_CSS_HEIGHT = 225

  const strapScaleY = useTransform([dragX, dragY], ([x, y]) => {
    const dy = Math.max(40, REST_LENGTH + y)
    const dist = Math.hypot(x, dy)
    // Keep +28px overlap tucked behind the ring so no gap ever appears
    return (dist + 28) / STRAP_CSS_HEIGHT
  })

  const strapRotate = useTransform([dragX, dragY], ([x, y]) => {
    const dy = Math.max(40, REST_LENGTH + y)
    return (Math.atan2(-x, dy) * 180) / Math.PI
  })

  const cardSwing = useTransform(dragX, [-160, 0, 160], [16, 0, -16])

  const handleLanyardDragEnd = (_, info) => {
    animate(dragX, 0, {
      type: 'spring',
      stiffness: 145,
      damping: 7.5,
      mass: 1.4,
      velocity: info.velocity.x * 0.35,
    })
    animate(dragY, 0, {
      type: 'spring',
      stiffness: 170,
      damping: 8,
      mass: 1.35,
      velocity: info.velocity.y * 0.35,
    })
  }

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 22,
  })

  const handleCardMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    mouseX.set(px - 0.5)
    mouseY.set(py - 0.5)
    setGlarePos({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      active: true,
    })
  }

  const handleCardMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setGlarePos((prev) => ({ ...prev, active: false }))
  }

  return (
    <section id="home" className="hero">

      {/* ========================================
          DECORATIVE BACKGROUND
      ======================================== */}

      <div className="hero-wave hero-wave-1"></div>
      <div className="hero-wave hero-wave-2"></div>
      <div className="hero-wave hero-wave-3"></div>

      {/* Green hills */}
      <div className="hero-hill hero-hill-back"></div>
      <div className="hero-hill hero-hill-front"></div>


      <div className="container hero-container">

        {/* ========================================
            LEFT CONTENT
        ======================================== */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.8
          }}
        >

          <span className="hero-intro">
            {t.hero.intro}
          </span>

          <h1>
            Muhammad Setiawan
            <br />
            <span>Wibisono.</span>
          </h1>

          <h2>
            {t.hero.role}
          </h2>

          <p className="hero-description">
            {t.hero.description}
          </p>


          {/* Buttons */}

          <div className="hero-actions">

            <a
              href="#projects"
              className="hero-btn hero-btn-primary"
            >
              {t.hero.exploreBtn}
              <FiArrowUpRight />
            </a>

            <a
              href="/cv-setiawan-wibisono.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn-outline"
            >
              {t.hero.resumeBtn}
              <FiDownload />
            </a>

          </div>


          {/* Live Status & Location Pill */}

          <div className="hero-status-pill">

            <span className="hero-status-dot" aria-hidden="true" />

            <span>
              {t.contact.available}
            </span>

            <span className="hero-status-sep">·</span>

            <FiMapPin />

            <span>
              {t.hero.location}
            </span>

            <span className="hero-status-sep">·</span>

            <span className="hero-status-time">
              {localTime} WIB
            </span>

          </div>

        </motion.div>


{/* ========================================
    RIGHT — LANYARD PHOTO
======================================== */}

<motion.div
  className="hero-visual"
  initial={{
    opacity: 0,
    x: 40
  }}
  whileInView={{
    opacity: 1,
    x: 0
  }}
  viewport={{
    once: false,
    amount: 0.2
  }}
  transition={{
    duration: 0.8,
    delay: 0.15
  }}
>

  <div className="hero-glow"></div>

  <div className="hero-lanyard">

    {/* Lanyard strap */}

    <motion.div
      className="lanyard-strap"
      style={{
        x: '-50%',
        transformOrigin: 'top center',
        scaleY: strapScaleY,
        rotate: strapRotate,
      }}
    >

      <div className="lanyard-fabric"></div>

      <div className="lanyard-stitch"></div>

    </motion.div>


    {/* Draggable Hanging Assembly (Ring + Clip + ID Card) */}

    <motion.div
      className="lanyard-draggable"
      drag
      dragElastic={0.45}
      dragConstraints={{ top: -25, left: -140, right: 140, bottom: 150 }}
      onDragStart={() => setHasDragged(true)}
      onDragEnd={handleLanyardDragEnd}
      style={{
        x: dragX,
        y: dragY,
        rotate: cardSwing,
        transformOrigin: '50% -24px',
      }}
    >

      {/* Metal connector */}

      <div className="lanyard-ring"></div>

      <div className="lanyard-clip">

        <div className="clip-highlight"></div>

      </div>


      {/* ID Card */}

      <motion.div
        className="hero-image-wrapper"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleCardMouseMove}
        onMouseLeave={handleCardMouseLeave}
      >

        <div className="lanyard-hole"></div>

        <div className="card-border"></div>

        <div
          className="card-glare"
          style={{
            opacity: glarePos.active ? 1 : 0,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.22), transparent 60%)`,
          }}
          aria-hidden="true"
        />

        <img
          src="/profile.jpg"
          alt="Muhammad Setiawan Wibisono"
          draggable={false}
        />

      </motion.div>

    </motion.div>

    {!hasDragged && (
      <motion.div
        className="lanyard-drag-hint"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
      >
        <span>✦ {language === 'ID' ? 'Tarik kartu' : 'Drag card'}</span>
      </motion.div>
    )}

  </div>

</motion.div>

      </div>


      {/* ========================================
          BOTTOM BLUE RIBBON
      ======================================== */}

      <div className="hero-bottom-wave"></div>

    </section>
  )
}

export default Hero