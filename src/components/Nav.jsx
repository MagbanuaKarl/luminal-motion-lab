import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { colors, fonts, ease } from '../utils/tokens'

const NAV_LINKS = ['Work', 'Process', 'Lab', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: ease.out }}
      className="nav-header"
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 500,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 48px',
        height: 68,
        background: scrolled
          ? 'rgba(10, 10, 15, 0.88)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled
          ? `1px solid ${colors.border}`
          : '1px solid transparent',
        transition: 'background 0.5s ease, border-color 0.5s ease',
      }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ color: colors.cyan }}
        transition={{ duration: 0.25 }}
        style={{
          fontFamily: fonts.mono,
          fontSize: 15,
          letterSpacing: '0.2em',
          color: colors.textPrimary,
          cursor: 'none',
        }}
      >
        LUMINAL
      </motion.div>

      {/* Nav links */}
      <nav className="nav-links" style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
        {NAV_LINKS.map((link, i) => (
          <motion.a
            key={link}
            href="#"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: ease.out }}
            whileHover={{ color: colors.cyan, y: -1 }}
            style={{
              fontFamily: fonts.display,
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: colors.textSecondary,
              textDecoration: 'none',
              cursor: 'none',
              transition: 'color 0.25s',
            }}
          >
            {link}
          </motion.a>
        ))}

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          whileHover={{ borderColor: colors.cyan, color: colors.cyan }}
          style={{
            padding: '8px 22px',
            border: `1px solid ${colors.border}`,
            background: 'transparent',
            color: colors.textSecondary,
            fontFamily: fonts.mono,
            fontSize: 11,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            cursor: 'none',
            transition: 'border-color 0.3s, color 0.3s',
          }}
        >
          Let's Talk
        </motion.button>
      </nav>
    </motion.header>
  )
}
