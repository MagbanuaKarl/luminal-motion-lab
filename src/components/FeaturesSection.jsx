import { useState } from 'react'
import { motion } from 'framer-motion'
import { colors, fonts, ease } from '../utils/tokens'
import { scaleReveal, fadeUp, slideLeft } from '../utils/variants'
import { useReveal } from '../hooks/useReveal'

const FEATURES = [
  {
    id: '01',
    title: 'Scroll Choreography',
    body: 'Narrative-driven scroll experiences where every pixel of movement is mapped to story. Spring physics, easing curves, parallax depth — all considered.',
    tag: 'Motion',
    accent: colors.cyan,
  },
  {
    id: '02',
    title: 'Interaction Systems',
    body: 'Micro-interactions and hover states that reward curiosity. Gesture-based interfaces. Every tap, swipe, and cursor movement communicates intent.',
    tag: 'UX',
    accent: colors.violet,
  },
  {
    id: '03',
    title: 'Creative Coding',
    body: 'Framer Motion, GSAP, Three.js, WebGL. We choose the right tool for the effect, not the fashionable one. Performance and beauty are not opposites.',
    tag: 'Code',
    accent: colors.cyan,
  },
  {
    id: '04',
    title: 'Brand in Motion',
    body: 'Identity systems extended into time. Logo animations, transition grammar, motion tokens that make a brand recognizable even when no logo is present.',
    tag: 'Identity',
    accent: colors.violet,
  },
  {
    id: '05',
    title: 'Launch Campaigns',
    body: 'Product launches, microsites, and campaign pages with editorial-quality motion. Built to ship fast. Designed to last in memory.',
    tag: 'Campaign',
    accent: colors.cyan,
  },
  {
    id: '06',
    title: 'Design Systems',
    body: 'Component libraries with motion baked in from day one — not bolted on. Consistent animation tokens, accessible at scale, documented for your team.',
    tag: 'Systems',
    accent: colors.violet,
  },
]

function FeatureCard({ feature, index }) {
  const [ref, inView] = useReveal(0.15)
  const [hovered, setHovered] = useState(false)
  const { id, title, body, tag, accent } = feature

  return (
    <motion.article
      ref={ref}
      variants={scaleReveal}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      custom={index % 3}  // reset per row
      onHoverStart={() => setHovered(true)}
      onHoverEnd={()   => setHovered(false)}
      style={{
        position: 'relative',
        padding: '44px 40px 40px',
        border: `1px solid ${hovered ? accent + '40' : colors.border}`,
        background: hovered
          ? `linear-gradient(135deg, ${colors.charcoal}, ${colors.surface})`
          : colors.surface,
        overflow: 'hidden',
        cursor: 'none',
        transition: 'border-color 0.4s ease, background 0.4s ease',
      }}
    >
      {/* Glow top-right on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.5 }}
        transition={{ duration: 0.55, ease: ease.out }}
        style={{
          position: 'absolute',
          top: -60, right: -60,
          width: 220, height: 220,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}18, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      {/* ID + tag row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
      }}>
        <span style={{
          fontFamily: fonts.mono,
          fontSize: 11,
          letterSpacing: '0.2em',
          color: colors.textDim,
        }}>
          {id}
        </span>
        <motion.span
          animate={{ color: hovered ? accent : colors.textDim }}
          style={{
            fontFamily: fonts.mono,
            fontSize: 10,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
          }}
        >
          {tag}
        </motion.span>
      </div>

      {/* Accent line — expands on hover */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0.25, backgroundColor: accent }}
        transition={{ duration: 0.45, ease: ease.out }}
        style={{
          height: 1.5,
          width: '100%',
          transformOrigin: 'left',
          background: accent,
          marginBottom: 24,
          opacity: hovered ? 1 : 0.35,
        }}
      />

      {/* Title */}
      <motion.h3
        animate={{ y: hovered ? -3 : 0 }}
        transition={{ duration: 0.4, ease: ease.out }}
        style={{
          fontFamily: fonts.display,
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: '-0.02em',
          lineHeight: 1.1,
          color: colors.textPrimary,
          marginBottom: 18,
        }}
      >
        {title}
      </motion.h3>

      {/* Body */}
      <p style={{
        fontFamily: fonts.display,
        fontWeight: 400,
        fontSize: 14,
        lineHeight: 1.75,
        color: colors.textSecondary,
      }}>
        {body}
      </p>

      {/* Arrow — slides in on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -8 }}
        transition={{ duration: 0.3, ease: ease.out }}
        style={{
          position: 'absolute',
          bottom: 32, right: 36,
          fontFamily: fonts.mono,
          fontSize: 18,
          color: accent,
        }}
      >
        →
      </motion.div>
    </motion.article>
  )
}

export default function FeaturesSection() {
  const [headRef, headInView] = useReveal(0.1)

  return (
    <section className="features-section" style={{
      padding: '120px 48px 140px',
      background: colors.bg,
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>

        {/* Section header */}
        <div ref={headRef} style={{ marginBottom: 72 }}>
          <motion.p
            variants={slideLeft}
            initial="hidden"
            animate={headInView ? 'visible' : 'hidden'}
            style={{
              fontFamily: fonts.mono,
              fontSize: 11,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: colors.cyan,
              marginBottom: 28,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span style={{ display:'inline-block', width:24, height:1, background: colors.cyan }} />
            What We Build
          </motion.p>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: 32,
          }}>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={headInView ? 'visible' : 'hidden'}
              custom={0}
              style={{
                fontFamily: fonts.display,
                fontWeight: 800,
                fontSize: 'clamp(40px, 5.5vw, 76px)',
                letterSpacing: '-0.03em',
                lineHeight: 0.95,
                color: colors.textPrimary,
              }}
            >
              Capabilities
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={headInView ? 'visible' : 'hidden'}
              custom={1}
              style={{
                fontFamily: fonts.display,
                fontWeight: 400,
                fontSize: 15,
                lineHeight: 1.7,
                color: colors.textSecondary,
                maxWidth: 380,
              }}
            >
              Six disciplines. One obsession: making digital things feel extraordinary.
            </motion.p>
          </div>
        </div>

        {/* Cards grid */}
        <div className="features-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 2,
        }}>
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.id} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
