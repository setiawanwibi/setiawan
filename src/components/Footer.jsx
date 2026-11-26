import { motion } from 'framer-motion'
import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
} from 'react-icons/fi'
import { useLanguage } from '../context/useLanguage'

function Footer() {
  const { t } = useLanguage()

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  const socials = [
    {
      icon: <FiGithub />,
      label: 'GitHub',
      href: 'https://github.com/setiawanwibi',
    },
    {
      icon: <FiLinkedin />,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/muhammad-setiawan-wibisono-37a047314/',
    },
    {
      icon: <FiMail />,
      label: 'Email',
      href: 'mailto:wibi202229@gmail.com',
    },
  ]

  return (
    <footer className="footer">

      <div className="container">

        <motion.div
          className="footer-main"
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: false,
            amount: 0.15,
          }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* Brand */}

          <div className="footer-brand">

            <motion.a
              href="#home"
              className="footer-profile"
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.96,
              }}
            >
              <div className="footer-profile-ring">
                <img
                  src="/profile.jpg"
                  alt="Muhammad Setiawan Wibisono"
                />
              </div>

              <div className="footer-brand-info">
                <strong>
                  Muhammad Setiawan
                </strong>

                <span>
                  {t.footer.role}
                </span>
              </div>
            </motion.a>

          </div>

          {/* Socials */}

          <div className="footer-socials">

            {socials.map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={
                  social.label === 'Email'
                    ? undefined
                    : '_blank'
                }
                rel={
                  social.label === 'Email'
                    ? undefined
                    : 'noreferrer'
                }
                aria-label={social.label}
                whileHover={{
                  y: -4,
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.94,
                }}
                transition={{
                  duration: 0.2,
                  delay: index * 0.03,
                }}
              >
                {social.icon}
              </motion.a>
            ))}

          </div>

          {/* Back To Top */}

          <motion.button
            className="back-to-top"
            onClick={scrollToTop}
            whileHover={{
              y: -3,
            }}
            whileTap={{
              scale: 0.96,
            }}
          >
            <span>
              {t.footer.backToTop}
            </span>

            <span className="back-to-top-icon">
              <FiArrowUp />
            </span>
          </motion.button>

        </motion.div>

        {/* Bottom */}

        <motion.div
          className="footer-bottom"
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: false,
            amount: 0.15,
          }}
          transition={{
            delay: 0.25,
            duration: 0.6,
          }}
        >

          <span>
            {t.footer.copyright}
          </span>

          <span className="footer-built">
            {t.footer.builtWith}
            <span className="footer-dot">·</span>
            {t.footer.react}
            <span className="footer-dot">·</span>
            {t.footer.deployed}
          </span>

        </motion.div>

      </div>

    </footer>
  )
}

export default Footer
