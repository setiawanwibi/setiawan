import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiArrowUpRight,
  FiGithub,
  FiExternalLink,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'
import WordReveal from './WordReveal'

// ================================
// LIMSKU (BBPOM)
// ================================
import limskuCover from '../assets/projects/limsku/limskucover.jpg'
import limsku1 from '../assets/projects/limsku/limsku1.png'
import limsku2 from '../assets/projects/limsku/limsku2.png'
import limsku3 from '../assets/projects/limsku/limsku3.png'
import limsku4 from '../assets/projects/limsku/limsku4.png'
import limsku5 from '../assets/projects/limsku/limsku5.png'
import limsku6 from '../assets/projects/limsku/limsku6.png'

// ================================
// TABIK PUN (BBPOM)
// ================================
import tabikpunCover from '../assets/projects/tabikpun/cover.jpg'
import tabikpunHome from '../assets/projects/tabikpun/home.jpg'
import tabikpunRenlak from '../assets/projects/tabikpun/renlak.jpg'
import tabikpunSarprodOba from '../assets/projects/tabikpun/sarprod-oba.jpg'

// ================================
// PLN FUEL
// ================================
import plnFuelCover from '../assets/projects/pln-fuel/cover.png'
import plnFuelDashboard from '../assets/projects/pln-fuel/dashboard.png'
import plnFuelReport from '../assets/projects/pln-fuel/fuel-report.png'
import plnFuelAnalysis from '../assets/projects/pln-fuel/fuel-analysis.png'
import plnFuelReports from '../assets/projects/pln-fuel/reports.png'

// ================================
// PLN FIELD
// ================================
import plnFieldCover from '../assets/projects/pln-field/cover.png'
import plnFieldDashboard from '../assets/projects/pln-field/dashboard.png'
import plnFieldWorkReport from '../assets/projects/pln-field/work-report.png'
import plnFieldComplaints from '../assets/projects/pln-field/complaints.png'

// ================================
// GRIYA KOST
// ================================
import griyaKostCover from '../assets/projects/griyakost/coverr.png'
import griyaKostGambar1 from '../assets/projects/griyakost/griya1.png'
import griyaKostGambar2 from '../assets/projects/griyakost/griya2.png'
import griyaKostGambar3 from '../assets/projects/griyakost/griya3.png'
import griyaKostGambar4 from '../assets/projects/griyakost/griya4.png'
import griyaKostGambar5 from '../assets/projects/griyakost/griya5.png'
import griyaKostGambar6 from '../assets/projects/griyakost/griya6.png'
import griyaKostGambar7 from '../assets/projects/griyakost/griya7.png'
import griyaKostGambar8 from '../assets/projects/griyakost/griya8.png'
import griyaKostGambar9 from '../assets/projects/griyakost/griya9.png'
import griyaKostGambar10 from '../assets/projects/griyakost/griya10.png'
import griyaKostGambar11 from '../assets/projects/griyakost/griya11.png'

// ================================
// KALIST
// ================================
import kalistCover from '../assets/projects/kalist/kalistcover.png'
import kalist1 from '../assets/projects/kalist/kalist1.png'
import kalist2 from '../assets/projects/kalist/kalist2.png'
import kalist3 from '../assets/projects/kalist/kalist3.png'
import kalist4 from '../assets/projects/kalist/kalist4.png'
import kalist5 from '../assets/projects/kalist/kalist5.png'
import kalist6 from '../assets/projects/kalist/kalist6.png'
import kalist7 from '../assets/projects/kalist/kalist7.png'
import kalist8 from '../assets/projects/kalist/kalist8.png'

// ================================
// KAJOE VILLA
// ================================
import kajoeVillaCover from '../assets/projects/kajoe-villa/villacover.png'
import kajoeVilla1 from '../assets/projects/kajoe-villa/villa1.png'
import kajoeVilla2 from '../assets/projects/kajoe-villa/villa2.png'
import kajoeVilla4 from '../assets/projects/kajoe-villa/villa4.png'
import kajoeVilla5 from '../assets/projects/kajoe-villa/villa5.png'
import kajoeVilla6 from '../assets/projects/kajoe-villa/villa6.png'
import kajoeVilla7 from '../assets/projects/kajoe-villa/villa7.png'
import kajoeVilla8 from '../assets/projects/kajoe-villa/villa8.png'
import kajoeVilla9 from '../assets/projects/kajoe-villa/villa9.png'
import kajoeVilla10 from '../assets/projects/kajoe-villa/villa10.png'
import kajoeVilla11 from '../assets/projects/kajoe-villa/villa11.png'

// ================================
// GO-LEARN
// ================================
import goLearnGambar1 from '../assets/projects/golearn/gambar1.png'
import goLearnGambar2 from '../assets/projects/golearn/gambar2.png'
import goLearnGambar3 from '../assets/projects/golearn/gambar3.png'
import goLearnGambar4 from '../assets/projects/golearn/gambar4.png'
import goLearnGambar5 from '../assets/projects/golearn/gambar5.png'
import goLearnGambar6 from '../assets/projects/golearn/gambar6.png'

// ================================
// SAVORHOUSE UI/UX
// ================================
import savorhouseCover from '../assets/projects/savorhouse/cover.png'
import savorhouseDashboard from '../assets/projects/savorhouse/dashboard.png'
import savorhouseMenu from '../assets/projects/savorhouse/menu.png'
import savorhouseRegister from '../assets/projects/savorhouse/register.png'
import savorhouseOrder from '../assets/projects/savorhouse/order.png'
import savorhousePayment from '../assets/projects/savorhouse/payment.png'

// ================================
// GADGETHUB UI/UX
// ================================
import gadgetHubCover from '../assets/projects/gadgethub/cover.png'
import gadgetHubDesign from '../assets/projects/gadgethub/design.png'

export const baseProjects = [
  {
    id: 9,
    number: '01',
    systemName: 'LIMSKU',
    cover: limskuCover,
    images: [
      limskuCover,
      limsku1,
      limsku2,
      limsku3,
      limsku4,
      limsku5,
      limsku6,
    ],
    technologies: [
      'CodeIgniter 3',
      'PHP',
      'MySQL',
      'Bootstrap',
      'JavaScript',
      'jQuery',
      'AJAX',
      'DataTables',
    ],
    year: '2026',
  },
  {
    id: 10,
    number: '02',
    systemName: 'TABIK PUN',
    cover: tabikpunCover,
    images: [
      tabikpunCover,
      tabikpunHome,
      tabikpunRenlak,
      tabikpunSarprodOba,
    ],
    technologies: [
      'CodeIgniter 3',
      'PHP 8.2',
      'MySQL / MariaDB',
      'Bootstrap 5.3',
      'JavaScript',
      'CSS3',
    ],
    year: '2026',
    webAccess: 'https://bpomlampung.net/tabikpun/',
  },
  {
    id: 1,
    number: '03',
    systemName: 'SIPER BBM',
    cover: plnFuelCover,
    images: [
      plnFuelDashboard,
      plnFuelReport,
      plnFuelAnalysis,
      plnFuelReports,
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Figma'],
    year: '2026',
    github: 'https://github.com/setiawanwibi/siper_bbm',
  },
  {
    id: 2,
    number: '04',
    systemName: 'SIGAP PLN',
    cover: plnFieldCover,
    images: [
      plnFieldDashboard,
      plnFieldWorkReport,
      plnFieldComplaints,
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Figma'],
    year: '2025',
    github: 'https://github.com/setiawanwibi/sigap-pln',
  },
  {
    id: 6,
    number: '05',
    systemName: 'Griya Kost',
    cover: griyaKostCover,
    images: [
      griyaKostGambar1,
      griyaKostGambar2,
      griyaKostGambar3,
      griyaKostGambar4,
      griyaKostGambar5,
      griyaKostGambar6,
      griyaKostGambar7,
      griyaKostGambar8,
      griyaKostGambar9,
      griyaKostGambar10,
      griyaKostGambar11,
    ],
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'Node.js',
      'Express.js',
      'REST API',
      'MySQL',
    ],
    year: '2026',
    github: 'https://github.com/setiawanwibi/griyakost',
    demo: 'https://griyakost-ten.vercel.app/',
    systemDemo:
      'https://drive.google.com/drive/folders/1SkUtSQwCgW8vudqVXYEPdTaAOyMoP_mP?usp=drive_link',
  },
  {
    id: 8,
    number: '06',
    systemName: 'KALIST',
    cover: kalistCover,
    images: [
      kalist1,
      kalist2,
      kalist3,
      kalist4,
      kalist5,
      kalist6,
      kalist7,
      kalist8,
    ],
    technologies: [
      'React.js',
      'Vite',
      'JavaScript',
      'React Router',
      'Context API',
      'CSS',
      'Lucide React',
    ],
    year: '2026',
    github: 'https://github.com/setiawanwibi/kalist',
    webAccess: 'https://kalist-nine.vercel.app/',
  },
  {
    id: 7,
    number: '07',
    systemName: 'KAJOE VILLA',
    cover: kajoeVillaCover,
    images: [
      kajoeVilla1,
      kajoeVilla2,
      kajoeVilla4,
      kajoeVilla5,
      kajoeVilla6,
      kajoeVilla7,
      kajoeVilla8,
      kajoeVilla9,
      kajoeVilla10,
      kajoeVilla11,
    ],
    technologies: [
      'React',
      'Vite',
      'JavaScript',
      'Tailwind CSS',
      'Framer Motion',
    ],
    year: '2026',
    github: 'https://github.com/setiawanwibi/kajoe-villa',
    webAccess: 'https://kajoe-villa.vercel.app/',
  },
  {
    id: 3,
    number: '08',
    systemName: 'Golearn',
    cover: goLearnGambar1,
    images: [
      goLearnGambar1,
      goLearnGambar2,
      goLearnGambar3,
      goLearnGambar4,
      goLearnGambar5,
      goLearnGambar6,
    ],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Figma'],
    year: '2024',
    github: 'https://github.com/setiawanwibi/go-learn',
    demo: 'https://golearn.free.je/',
  },
  {
    id: 4,
    number: '09',
    systemName: 'Savorhouse',
    cover: savorhouseCover,
    images: [
      savorhouseCover,
      savorhouseDashboard,
      savorhouseMenu,
      savorhouseRegister,
      savorhouseOrder,
      savorhousePayment,
    ],
    technologies: ['Figma', 'UI Design', 'UX Design', 'Prototyping'],
    year: '2025',
    figma:
      'https://www.figma.com/design/UjE7BehvBtobHyovG1g5iL/Savorhouse?node-id=0-1&p=f&m=draw',
  },
  {
    id: 5,
    number: '10',
    systemName: 'GadgetHub',
    cover: gadgetHubCover,
    images: [gadgetHubDesign],
    technologies: ['Figma', 'UI Design', 'UX Design', 'Prototyping'],
    year: '2024',
    figma:
      'https://www.figma.com/design/DXcehTtVDcRICHr6cBrley/Gadgethub---MPTI?node-id=0-1&p=f&t=8qz4MbHkNyfjD0ZB-0',
  },
]

function Projects() {
  const { t } = useLanguage()
  const [activeProject, setActiveProject] = useState(null)
  const [activeImage, setActiveImage] = useState(0)
  const [filter, setFilter] = useState('All')
  const [isModalExpanded, setIsModalExpanded] = useState(false)
  const touchStartX = useRef(null)

  const projects = baseProjects.map((base) => {
    const itemT = t.projects.items[base.id] || {}
    return {
      ...base,
      category: itemT.category || 'Web Development',
      title: itemT.title || '',
      shortDescription: itemT.shortDescription || '',
      description: itemT.description || '',
      role: itemT.role || '',
      caseStudy: itemT.caseStudy || null,
    }
  })

  const webCount = projects.filter(
    (p) => p.category === 'Web Development'
  ).length
  const uiuxCount = projects.filter(
    (p) => p.category === 'UI/UX Design'
  ).length

  const filterOptions = [
    { key: 'All', label: t.projects.filterAll, count: projects.length },
    { key: 'Web Development', label: t.projects.filterWeb, count: webCount },
    { key: 'UI/UX Design', label: t.projects.filterUiUx, count: uiuxCount },
  ]

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter)

  const currentModalProject = activeProject
    ? projects.find((p) => p.id === activeProject.id) || activeProject
    : null


  // ================================
  // OPEN PROJECT
  // ================================
  const openProject = (project) => {
    setActiveProject(project)
    setActiveImage(0)
    document.body.style.overflow = 'hidden'
  }


  // ================================
  // CLOSE PROJECT
  // ================================
  const closeProject = () => {
    setActiveProject(null)
    setActiveImage(0)
    setIsModalExpanded(false)
    document.body.style.overflow = ''
  }


  // ================================
  // NEXT IMAGE
  // ================================
  const nextImage = (event) => {
    event?.stopPropagation()

    if (!activeProject) return

    setActiveImage((current) =>
      current ===
      activeProject.images.length - 1
        ? 0
        : current + 1
    )
  }


  // ================================
  // PREVIOUS IMAGE
  // ================================
  const previousImage = (event) => {
    event?.stopPropagation()

    if (!activeProject) return

    setActiveImage((current) =>
      current === 0
        ? activeProject.images.length - 1
        : current - 1
    )
  }

  useEffect(() => {
    if (!activeProject) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeProject()
      } else if (event.key === 'ArrowRight' && activeProject.images.length > 1) {
        setActiveImage((current) =>
          current === activeProject.images.length - 1 ? 0 : current + 1
        )
      } else if (event.key === 'ArrowLeft' && activeProject.images.length > 1) {
        setActiveImage((current) =>
          current === 0 ? activeProject.images.length - 1 : current - 1
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeProject])

  useEffect(() => {
    const handleOpenProject = (event) => {
      const targetId = event.detail
      const targetBase = baseProjects.find((p) => p.id === targetId)
      if (!targetBase) return
      const itemT = t.projects.items[targetBase.id] || {}
      setFilter('All')
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
      openProject({
        ...targetBase,
        category: itemT.category || 'Web Development',
        title: itemT.title || '',
        shortDescription: itemT.shortDescription || '',
        description: itemT.description || '',
        role: itemT.role || '',
        caseStudy: itemT.caseStudy || null,
      })
    }

    window.addEventListener('open-project', handleOpenProject)
    return () => window.removeEventListener('open-project', handleOpenProject)
  }, [t])


  return (
    <section
      id="projects"
      className="projects-section"
    >

      <div className="container">

        {/* ================================
            HEADING
        ================================ */}
        <motion.div
          className="section-heading projects-heading"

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
            {t.projects.sectionLabel}
          </span>

          <h2>
            <WordReveal
              startText={t.projects.headingStart}
              endText={t.projects.headingEnd}
            />
          </h2>

          <p>
            {t.projects.subheading}
          </p>

        </motion.div>


        {/* ================================
            FILTER
        ================================ */}
        <div className="project-filter">

          {filterOptions.map((item) => (

            <button
              key={item.key}

              className={
                filter === item.key
                  ? 'active'
                  : ''
              }

              onClick={() =>
                setFilter(item.key)
              }
            >
              {filter === item.key && (
                <motion.span
                  layoutId="project-filter-pill"
                  className="project-filter-pill"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
              <span className="project-filter-label">
                {item.label}
                <span className="project-filter-count">{item.count}</span>
              </span>
            </button>

          ))}

        </div>


        {/* ================================
            PROJECT LIST
        ================================ */}
        <div className="projects-list">

          <AnimatePresence mode="popLayout">

            {filteredProjects.map(
              (project, index) => (

                <motion.article
                  className="project-card"
                  key={project.id}

                  layout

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

                  exit={{
                    opacity: 0,
                    y: -20,
                  }}

                  whileHover={{
                    y: -12,
                    scale: 1.018,
                    transition: {
                      type: 'spring',
                      stiffness: 280,
                      damping: 20,
                      mass: 0.8,
                    },
                  }}

                  transition={{
                    duration: 0.5,
                    delay: Math.min(index * 0.05, 0.25),
                  }}

                  onClick={() =>
                    openProject(project)
                  }
                >

                  {/* COVER */}

                  <div className="project-cover">

                    <img
                      src={project.cover}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                    />

                    <span className="project-number">
                      {project.number}
                    </span>

                  </div>


                  {/* CONTENT */}

                  <div className="project-content">

                    <div className="project-meta">

                      <span>
                        {project.category}
                      </span>

                      <span>
                        {project.year}
                      </span>

                    </div>


                    {/* SYSTEM NAME */}

                    {project.systemName && (

                      <h3 className="project-system-name">
                        {project.systemName}
                      </h3>

                    )}


                    <h3>
                      {project.title}
                    </h3>


                    <p>
                      {project.shortDescription}
                    </p>


                    {/* TECHNOLOGIES */}

                    <div className="project-technologies">

                      {project.technologies.slice(0, 3).map(
                        (technology) => (

                          <span
                            key={technology}
                          >
                            {technology}
                          </span>

                        )
                      )}

                      {project.technologies.length > 3 && (
                        <span className="project-tech-more">
                          +{project.technologies.length - 3}
                        </span>
                      )}

                    </div>

                  </div>


                  {/* ACTIONS */}

                  <div className="project-actions">

                    {/* VIEW PROJECT */}

                    <button
                      className="project-view-btn"

                      onClick={(event) => {
                        event.stopPropagation()
                        openProject(project)
                      }}
                    >

                      {t.projects.viewProject}

                      <FiArrowUpRight />

                    </button>


                    {/* GITHUB */}

                    {project.github && (

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"

                        className="project-source-btn"

                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >

                        <FiGithub />

                        {t.projects.sourceCode}

                      </a>

                    )}


                    {/* LIVE WEB / DEMO */}

                    {project.demo && (

                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"

                        className="project-source-btn"

                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >

                        <FiExternalLink />

                        {t.projects.webAccess}

                      </a>

                    )}


                    {/* FIGMA */}

                    {project.figma && (

                      <a
                        href={project.figma}
                        target="_blank"
                        rel="noopener noreferrer"

                        className="project-source-btn"

                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >

                        <FiExternalLink />

                        {t.projects.viewFigma}

                      </a>

                    )}


                    {/* SYSTEM DEMO */}

                    {project.systemDemo && (

                      <a
                        href={project.systemDemo}
                        target="_blank"
                        rel="noopener noreferrer"

                        className="project-source-btn"

                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >

                        <FiExternalLink />

                        {t.projects.demoSystem}

                      </a>

                    )}


                    {/* WEB ACCESS */}

                    {project.webAccess && (

                      <a
                        href={project.webAccess}
                        target="_blank"
                        rel="noopener noreferrer"

                        className="project-source-btn"

                        onClick={(event) =>
                          event.stopPropagation()
                        }
                      >

                        <FiExternalLink />

                        {t.projects.webAccess}

                      </a>

                    )}

                  </div>

                </motion.article>

              )
            )}

          </AnimatePresence>

        </div>

      </div>


      {/* ================================
          PROJECT MODAL
      ================================ */}

      {createPortal(
        <AnimatePresence>

          {currentModalProject && (

          <motion.div
            className="project-modal-overlay"

            initial={{
              opacity: 0,
            }}

            animate={{
              opacity: 1,
            }}

            exit={{
              opacity: 0,
            }}

            transition={{
              duration: 0.22,
              ease: [0.32, 0.72, 0, 1],
            }}

            onClick={closeProject}
          >

            <motion.div
              className={`project-modal ${isModalExpanded ? 'expanded' : ''}`}

              initial={{
                opacity: 0,
                y: 18,
                scale: 0.94,
              }}

              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}

              exit={{
                opacity: 0,
                y: 12,
                scale: 0.95,
              }}

              transition={{
                type: 'spring',
                stiffness: 420,
                damping: 32,
                mass: 0.85,
              }}

              onClick={(event) =>
                event.stopPropagation()
              }
            >

              {/* macOS / iOS WINDOW BAR */}

              <div className="mac-window-bar">
                <div className="mac-traffic-lights">
                  <button
                    type="button"
                    className="mac-dot mac-dot-red"
                    onClick={closeProject}
                    aria-label="Close modal"
                    title="Close (Esc)"
                  />
                  <button
                    type="button"
                    className="mac-dot mac-dot-yellow"
                    onClick={closeProject}
                    aria-label="Minimize modal"
                    title="Minimize"
                  />
                  <button
                    type="button"
                    className="mac-dot mac-dot-green"
                    onClick={() => setIsModalExpanded((prev) => !prev)}
                    aria-label="Toggle expand modal"
                    title="Expand"
                  />
                </div>

                <span className="mac-window-title">
                  {currentModalProject.systemName || currentModalProject.category}
                </span>

                <button
                  className="project-modal-close"
                  onClick={closeProject}
                  aria-label="Close project"
                >
                  <FiX />
                </button>
              </div>


              {/* NUMBER */}

              <span className="modal-project-number">
                {currentModalProject.number}
              </span>


              {/* CATEGORY */}

              <span className="modal-project-category">
                {currentModalProject.category}
              </span>


              {/* TITLE */}

              <h3>

                {currentModalProject.systemName && (
                  <>
                    {currentModalProject.systemName}

                    <br />
                  </>
                )}

                {currentModalProject.title}

              </h3>


              {/* INFO */}

              <div className="modal-project-info">

                <span>
                  {currentModalProject.role}
                </span>

                <span>
                  {currentModalProject.year}
                </span>

              </div>


              {/* ================================
                  GALLERY
              ================================ */}

              <div className="modal-project-gallery">

                <div
                  className="modal-gallery-main"
                  onTouchStart={(event) => {
                    touchStartX.current = event.touches[0].clientX
                  }}
                  onTouchEnd={(event) => {
                    if (
                      touchStartX.current === null ||
                      currentModalProject.images.length <= 1
                    ) {
                      return
                    }
                    const dx = event.changedTouches[0].clientX - touchStartX.current
                    touchStartX.current = null
                    if (Math.abs(dx) < 42) return
                    if (dx < 0) {
                      nextImage(event)
                    } else {
                      previousImage(event)
                    }
                  }}
                >

                  <img
                    src={
                      currentModalProject.images[
                        activeImage
                      ]
                    }

                    alt={`${currentModalProject.title} ${
                      activeImage + 1
                    }`}
                  />


                  {currentModalProject.images.length > 1 && (
                    <>

                      <span className="modal-gallery-counter">
                        {activeImage + 1} / {currentModalProject.images.length}
                      </span>

                      {/* PREVIOUS */}

                      <button
                        className="gallery-nav gallery-prev"

                        onClick={previousImage}

                        aria-label="Previous image"
                      >

                        <FiChevronLeft />

                      </button>


                      {/* NEXT */}

                      <button
                        className="gallery-nav gallery-next"

                        onClick={nextImage}

                        aria-label="Next image"
                      >

                        <FiChevronRight />

                      </button>


                      {/* COUNTER */}

                      <div className="gallery-counter">

                        {String(
                          activeImage + 1
                        ).padStart(2, '0')}

                        {' / '}

                        {String(
                          currentModalProject.images.length
                        ).padStart(2, '0')}

                      </div>

                    </>
                  )}

                </div>


                {/* THUMBNAILS */}

                {currentModalProject.images.length > 1 && (

                  <div className="modal-gallery-thumbnails">

                    {currentModalProject.images.map(
                      (image, index) => (

                        <button
                          key={index}

                          className={
                            activeImage === index
                              ? 'active'
                              : ''
                          }

                          onClick={() =>
                            setActiveImage(index)
                          }
                        >

                          <img
                            src={image}
                            alt={`Preview ${
                              index + 1
                            }`}
                          />

                        </button>

                      )
                    )}

                  </div>

                )}

              </div>


              {/* DESCRIPTION */}

              <p className="modal-project-description">
                {currentModalProject.description}
              </p>

              {/* CASE STUDY (PROBLEM / ARCHITECTURE / IMPACT) */}

              {currentModalProject.caseStudy && (
                <div className="modal-case-study">
                  <div className="case-study-card">
                    <span>{t.projects.caseStudyProblem}</span>
                    <p>{currentModalProject.caseStudy.problem}</p>
                  </div>
                  <div className="case-study-card">
                    <span>{t.projects.caseStudyArchitecture}</span>
                    <p>{currentModalProject.caseStudy.architecture}</p>
                  </div>
                  <div className="case-study-card">
                    <span>{t.projects.caseStudyImpact}</span>
                    <p>{currentModalProject.caseStudy.impact}</p>
                  </div>
                </div>
              )}


              {/* UI/UX PROCESS */}

              {currentModalProject.category ===
                'UI/UX Design' && (

                <div className="modal-project-stack">

                  <h4>
                    {t.projects.designProcess}
                  </h4>

                  <div>

                    {t.projects.designProcessSteps.map((step) => (
                      <span key={step}>
                        {step}
                      </span>
                    ))}

                  </div>

                </div>

              )}


              {/* TECHNOLOGIES */}

              <div className="modal-project-stack">

                <h4>

                  {currentModalProject.category ===
                  'UI/UX Design'
                    ? t.projects.toolsAndSkills
                    : t.projects.technologies}

                </h4>


                <div>

                  {currentModalProject.technologies.map(
                    (technology) => (

                      <span
                        key={technology}
                      >
                        {technology}
                      </span>

                    )
                  )}

                </div>

              </div>


              {/* ACTIONS */}

              <div className="modal-project-actions">

                {/* GITHUB */}

                {currentModalProject.github && (

                  <a
                    href={currentModalProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <FiGithub />

                    {t.projects.sourceCode}

                  </a>

                )}


                {/* FIGMA */}

                {currentModalProject.figma && (

                  <a
                    href={currentModalProject.figma}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <FiExternalLink />

                    {t.projects.viewFigmaProto}

                  </a>

                )}


                {/* LIVE DEMO */}

                {currentModalProject.demo && (

                  <a
                    href={currentModalProject.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <FiExternalLink />

                    {t.projects.liveDemo}

                  </a>

                )}


                {/* SYSTEM DEMO */}

                {currentModalProject.systemDemo && (

                  <a
                    href={currentModalProject.systemDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <FiExternalLink />

                    {t.projects.demoSystem}

                  </a>

                )}


                {/* WEB ACCESS */}

                {currentModalProject.webAccess && (

                  <a
                    href={currentModalProject.webAccess}
                    target="_blank"
                    rel="noopener noreferrer"
                  >

                    <FiExternalLink />

                    {t.projects.webAccess}

                  </a>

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


export default Projects