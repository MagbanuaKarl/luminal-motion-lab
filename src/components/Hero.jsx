import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { colors, fonts, ease } from '../utils/tokens'
import { fadeUp, fadeIn, wordReveal } from '../utils/variants'

// Split headline into word spans for staggered reveal
function SplitText({ text, style, baseDelay = 0 }) {
  const words = text.split(' ')
  return (
    <span style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.28em', overflow: 'hidden' }}>
      {words.map((word, i) => (
        <span key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
          <motion.span
            variants={wordReveal}
            custom={baseDelay + i}
            style={{ display: 'inline-block', ...style }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

// Animated grid background
function GridBackground() {
  return (
    <svg
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        opacity: 0.04, pointerEvents: 'none',
      }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke={colors.cyan} strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const yParallax  = useTransform(scrollYProgress, [0, 1], [0,  160])
  const opacityOut = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const scaleOut   = useTransform(scrollYProgress, [0, 0.6], [1, 0.94])

  return (
    <section
      ref={ref}
      className="hero-section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 48px',
      }}
    >
      {/* Grid */}
      <GridBackground />

      {/* Radial gradient backdrop */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: `
          radial-gradient(ellipse 65% 55% at 20% 50%, rgba(123,94,167,0.18) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 80% 30%, rgba(0,229,255,0.10) 0%, transparent 55%)
        `,
      }} />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -24, 0], x: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="hero-orb hero-orb--tr"
        style={{
          position: 'absolute', top: '15%', right: '12%',
          width: 320, height: 320, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(0,229,255,0.07) 0%, transparent 70%)`,
          filter: 'blur(40px)',
          pointerEvents: 'none', zIndex: 0,
        }}
      />
      <motion.div
        animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="hero-orb hero-orb--bl"
        style={{
          position: 'absolute', bottom: '20%', left: '8%',
          width: 280, height: 280, borderRadius: '50%',
          background: `radial-gradient(circle, rgba(123,94,167,0.1) 0%, transparent 70%)`,
          filter: 'blur(50px)',
          pointerEvents: 'none', zIndex: 0,
        }}
      />

      {/* Main content with parallax */}
      <motion.div
        style={{ y: yParallax, opacity: opacityOut, scale: scaleOut }}
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.08 }}
        variants={{ hidden: {}, visible: {} }}
        className="hero-content"
      >
        <div style={{
          position: 'relative', zIndex: 2,
          maxWidth: 1200, width: '100%',
          margin: '0 auto',
        }}>

          {/* Eyebrow */}
          <motion.div
            variants={fadeIn}
            custom={0}
            style={{
              display: 'flex', alignItems: 'center', gap: 16,
              marginBottom: 52,
            }}
          >
            <div style={{
              width: 6, height: 6, borderRadius: '50%',
              background: colors.cyan,
              boxShadow: `0 0 12px ${colors.cyan}`,
            }} />
            <span style={{
              fontFamily: fonts.mono,
              fontSize: 11,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: colors.textSecondary,
            }}>
              Creative Animation Studio — Est. 2019
            </span>
          </motion.div>

          {/* Headline row 1 */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: {} }}
            style={{ marginBottom: 8 }}
          >
            <SplitText
              text="We Animate"
              baseDelay={0}
              style={{
                fontFamily: fonts.display,
                fontSize: 'clamp(64px, 10.5vw, 148px)',
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: '-0.03em',
                color: colors.textPrimary,
              }}
            />
          </motion.div>

          {/* Headline row 2 — italic serif accent */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: {} }}
            style={{ marginBottom: 8 }}
          >
            <span style={{ overflow: 'hidden', display: 'inline-block' }}>
              <motion.span
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.32, ease: ease.out }}
                style={{
                  display: 'inline-block',
                  fontFamily: fonts.serif,
                  fontStyle: 'italic',
                  fontSize: 'clamp(64px, 10.5vw, 148px)',
                  fontWeight: 400,
                  lineHeight: 0.9,
                  letterSpacing: '-0.02em',
                  color: colors.cyan,
                }}
              >
                the Impossible
              </motion.span>
            </span>
          </motion.div>

          {/* Headline row 3 */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: {} }}
          >
            <SplitText
              text="Into Reality"
              baseDelay={3}
              style={{
                fontFamily: fonts.display,
                fontSize: 'clamp(64px, 10.5vw, 148px)',
                fontWeight: 800,
                lineHeight: 0.9,
                letterSpacing: '-0.03em',
                color: 'transparent',
                WebkitTextStroke: `1px rgba(238,240,255,0.25)`,
              }}
            />
          </motion.div>

          {/* Sub + CTA row */}
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 40,
            marginTop: 64,
          }}>
            <motion.p
              variants={fadeUp}
              custom={5}
              initial="hidden"
              animate="visible"
              style={{
                fontFamily: fonts.display,
                fontWeight: 400,
                fontSize: 17,
                lineHeight: 1.75,
                color: colors.textSecondary,
                maxWidth: 420,
              }}
            >
              Motion design and creative code for brands that believe the web
              should move as beautifully as the ideas behind them.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={6}
              initial="hidden"
              animate="visible"
              style={{ display: 'flex', gap: 16, alignItems: 'center' }}
            >
              <motion.button
                whileHover={{
                  backgroundColor: colors.cyan,
                  color: colors.bg,
                  scale: 1.03,
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.25, ease: ease.out }}
                style={{
                  padding: '15px 40px',
                  border: `1px solid ${colors.cyan}`,
                  background: 'transparent',
                  color: colors.textPrimary,
                  fontFamily: fonts.mono,
                  fontSize: 12,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  cursor: 'none',
                }}
              >
                Explore Work
              </motion.button>

              <motion.a
                href="#"
                whileHover={{ color: colors.cyan, x: 4 }}
                transition={{ duration: 0.2 }}
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 12,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: colors.textSecondary,
                  textDecoration: 'none',
                  cursor: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                Our Process <span style={{ fontSize: 18 }}>→</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="hero-scroll-indicator"
        style={{
          position: 'absolute',
          bottom: 44,
          left: 48,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          zIndex: 10,
        }}
      >
        <motion.div
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 1,
            height: 52,
            transformOrigin: 'top',
            background: `linear-gradient(to bottom, ${colors.cyan}, transparent)`,
          }}
        />
        <span style={{
          fontFamily: fonts.mono,
          fontSize: 10,
          letterSpacing: '0.3em',
          color: colors.textSecondary,
          textTransform: 'uppercase',
          writingMode: 'vertical-rl',
        }}>
          Scroll
        </span>
      </motion.div>

      {/* Corner label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        className="hero-corner-label"
        style={{
          position: 'absolute', bottom: 44, right: 48, zIndex: 10,
          fontFamily: fonts.mono, fontSize: 10,
          letterSpacing: '0.3em', color: colors.textDim, textTransform: 'uppercase',
        }}
      >
        2024 — Present
      </motion.div>
    </section>
  )
}
