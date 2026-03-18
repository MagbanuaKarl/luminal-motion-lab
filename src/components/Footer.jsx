import { motion } from 'framer-motion'
import { colors, fonts } from '../utils/tokens'
import { useReveal } from '../hooks/useReveal'
import { fadeUp } from '../utils/variants'

const FOOTER_LINKS = {
  Studio:  ['About', 'Process', 'Careers', 'Press'],
  Work:    ['Featured', 'Motion', 'Code', 'Identity'],
  Connect: ['Twitter / X', 'Dribbble', 'GitHub', 'LinkedIn'],
}

export default function Footer() {
  const [ref, inView] = useReveal(0.1)

  return (
    <footer className="site-footer" style={{
      borderTop: `1px solid ${colors.border}`,
      background: colors.charcoal,
      padding: '80px 48px 48px',
    }}>
      <div ref={ref} style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Top row */}
        <div className="footer-top-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr repeat(3, 1fr)',
          gap: 40,
          marginBottom: 80,
          flexWrap: 'wrap',
        }}>
          {/* Brand */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={0}
          >
            <div style={{
              fontFamily: fonts.mono,
              fontSize: 16,
              letterSpacing: '0.2em',
              color: colors.textPrimary,
              marginBottom: 20,
            }}>
              LUMINAL
            </div>
            <p style={{
              fontFamily: fonts.display,
              fontWeight: 400,
              fontSize: 14,
              lineHeight: 1.75,
              color: colors.textSecondary,
              maxWidth: 260,
            }}>
              Creative animation studio specializing in motion design and interactive code.
            </p>

            {/* Availability dot */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginTop: 28,
            }}>
              <motion.div
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                style={{
                  width: 7, height: 7,
                  borderRadius: '50%',
                  background: colors.cyan,
                  boxShadow: `0 0 10px ${colors.cyan}`,
                }}
              />
              <span style={{
                fontFamily: fonts.mono,
                fontSize: 10,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: colors.textSecondary,
              }}>
                Available for 2025
              </span>
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([group, links], gi) => (
            <motion.div
              key={group}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={gi + 1}
            >
              <p style={{
                fontFamily: fonts.mono,
                fontSize: 10,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: colors.textDim,
                marginBottom: 24,
              }}>
                {group}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {links.map(link => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ color: colors.cyan, x: 3 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        fontFamily: fonts.display,
                        fontWeight: 400,
                        fontSize: 14,
                        color: colors.textSecondary,
                        textDecoration: 'none',
                        cursor: 'none',
                        display: 'inline-block',
                      }}
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom-bar" style={{
          borderTop: `1px solid ${colors.border}`,
          paddingTop: 32,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}>
          <span style={{
            fontFamily: fonts.mono,
            fontSize: 11,
            letterSpacing: '0.18em',
            color: colors.textDim,
          }}>
            © 2025 Luminal Studio. All rights reserved.
          </span>
          <span style={{
            fontFamily: fonts.mono,
            fontSize: 11,
            letterSpacing: '0.18em',
            color: colors.textDim,
          }}>
            Built with React + Framer Motion
          </span>
        </div>
      </div>
    </footer>
  )
}
