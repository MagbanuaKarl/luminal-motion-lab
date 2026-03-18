import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { colors, fonts, ease } from '../utils/tokens'
import { fadeUp, fadeIn, slideLeft, staggerContainer } from '../utils/variants'
import { useReveal } from '../hooks/useReveal'

const STATS = [
  { value: '160+', label: 'Projects Shipped' },
  { value: '7yr',  label: 'Deep in the Craft' },
  { value: '40',   label: 'Global Clients' },
  { value: '6×',   label: 'Industry Awards' },
]

const CYCLING_WORDS = [
  { word: 'impossible',  color: colors.cyan   },
  { word: 'invisible',   color: colors.violet },
  { word: 'unreachable', color: colors.cyan   },
  { word: 'unimaginable',color: colors.violet },
]

function StatCard({ value, label, index }) {
  const [ref, inView] = useReveal(0.3)

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index}
      style={{
        padding: '36px 0',
        borderTop: `1px solid ${colors.border}`,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <span style={{
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 'clamp(44px, 6vw, 80px)',
        lineHeight: 1,
        letterSpacing: '-0.03em',
        color: colors.textPrimary,
      }}>
        {value}
      </span>
      <span style={{
        fontFamily: fonts.mono,
        fontSize: 11,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: colors.textSecondary,
      }}>
        {label}
      </span>
    </motion.div>
  )
}

export default function ScrollSection() {
  const [headRef, headInView] = useReveal(0.15)
  const [wordIdx, setWordIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setWordIdx(i => (i + 1) % CYCLING_WORDS.length), 2400)
    return () => clearInterval(t)
  }, [])

  const current = CYCLING_WORDS[wordIdx]

  return (
    <section className="scroll-section" style={{
      padding: '160px 48px 140px',
      maxWidth: 1280,
      margin: '0 auto',
    }}>

      {/* Header block */}
      <div ref={headRef} style={{ marginBottom: 96 }}>

        <motion.p
          variants={slideLeft}
          initial="hidden"
          animate={headInView ? 'visible' : 'hidden'}
          style={{
            fontFamily: fonts.mono,
            fontSize: 11,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: colors.violet,
            marginBottom: 32,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <span style={{
            display: 'inline-block', width: 24, height: 1,
            background: colors.violet,
          }} />
          The Studio
        </motion.p>

        {/* Headline with animated word swap */}
        <div style={{
          fontFamily: fonts.display,
          fontWeight: 800,
          fontSize: 'clamp(40px, 6.5vw, 92px)',
          lineHeight: 1.0,
          letterSpacing: '-0.03em',
          color: colors.textPrimary,
          marginBottom: 48,
        }}>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={headInView ? 'visible' : 'hidden'}
            custom={0}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.28em', alignItems: 'baseline' }}
          >
            <span>We make the</span>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={headInView ? 'visible' : 'hidden'}
            custom={1}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0 0.28em',
              alignItems: 'baseline',
              overflow: 'hidden',
              height: 'clamp(44px, 7.5vw, 104px)',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={wordIdx}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%',  opacity: 1 }}
                exit={{    y: '-100%', opacity: 0 }}
                transition={{ duration: 0.6, ease: ease.out }}
                style={{ color: current.color, display: 'inline-block' }}
              >
                {current.word}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={headInView ? 'visible' : 'hidden'}
            custom={2}
          >
            <span>feel inevitable.</span>
          </motion.div>
        </div>

        {/* Body copy */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={headInView ? 'visible' : 'hidden'}
          custom={3}
          style={{
            fontFamily: fonts.display,
            fontWeight: 400,
            fontSize: 18,
            lineHeight: 1.78,
            color: colors.textSecondary,
            maxWidth: 580,
          }}
        >
          Motion is our medium. We engineer animation systems, craft scroll-driven
          narratives, and build interactive experiences that move people — literally.
          Code and design in lockstep, every frame intentional.
        </motion.p>
      </div>

      {/* Stats grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '0 40px',
      }}>
        {STATS.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </div>
    </section>
  )
}
