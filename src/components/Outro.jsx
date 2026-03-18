import { motion } from 'framer-motion'
import { colors, fonts, ease } from '../utils/tokens'
import { fadeUp, fadeIn } from '../utils/variants'
import { useReveal } from '../hooks/useReveal'

function AnimatedRing({ size, duration, delay, color, opacity = 0.06 }) {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration, repeat: Infinity, ease: 'linear', delay }}
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: '50%',
        border: `1px solid ${color}`,
        opacity,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }}
    />
  )
}

export default function Outro() {
  const [ref, inView] = useReveal(0.15)

  return (
    <section className="outro-section" style={{
      minHeight: '92vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '120px 48px',
    }}>

      {/* Gradient bg */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: `
          radial-gradient(ellipse 60% 50% at 50% 80%, rgba(0,229,255,0.08) 0%, transparent 55%),
          radial-gradient(ellipse 50% 40% at 30% 20%, rgba(123,94,167,0.12) 0%, transparent 50%)
        `,
      }} />

      {/* Animated rings (subtle, slow) */}
      <AnimatedRing size={400}  duration={40} delay={0}  color={colors.cyan}   opacity={0.04} />
      <AnimatedRing size={600}  duration={60} delay={5}  color={colors.violet} opacity={0.03} />
      <AnimatedRing size={800}  duration={80} delay={10} color={colors.cyan}   opacity={0.025} />
      <AnimatedRing size={1100} duration={100} delay={0} color={colors.violet} opacity={0.02} />

      {/* Ghost watermark */}
      <div style={{
        position: 'absolute',
        bottom: -24,
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: fonts.display,
        fontWeight: 800,
        fontSize: 'clamp(80px, 18vw, 260px)',
        letterSpacing: '-0.04em',
        lineHeight: 1,
        color: 'rgba(238,240,255,0.02)',
        whiteSpace: 'nowrap',
        pointerEvents: 'none',
        userSelect: 'none',
        zIndex: 1,
      }}>
        LUMINAL
      </div>

      {/* Main content */}
      <div ref={ref} style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 900 }}>

        {/* Eyebrow */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 48,
          }}
        >
          <div style={{
            width: 32, height: 1,
            background: `linear-gradient(90deg, transparent, ${colors.violet})`,
          }} />
          <span style={{
            fontFamily: fonts.mono,
            fontSize: 11,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: colors.violet,
          }}>
            Start a Project
          </span>
          <div style={{
            width: 32, height: 1,
            background: `linear-gradient(90deg, ${colors.violet}, transparent)`,
          }} />
        </motion.div>

        {/* Headline — three stacked lines */}
        <div style={{ marginBottom: 56 }}>
          {[
            { text: "Let's Build",  color: colors.textPrimary },
            { text: 'Something',    color: colors.cyan },
            { text: 'Unforgettable', color: colors.textPrimary },
          ].map(({ text, color }, i) => (
            <div key={text} style={{ overflow: 'hidden' }}>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                custom={i}
                style={{
                  fontFamily: fonts.display,
                  fontWeight: 800,
                  fontSize: 'clamp(52px, 9vw, 128px)',
                  lineHeight: 0.92,
                  letterSpacing: '-0.03em',
                  color,
                }}
              >
                {text}
              </motion.div>
            </div>
          ))}
        </div>

        {/* Sub copy */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={3.5}
          style={{
            fontFamily: fonts.display,
            fontWeight: 400,
            fontSize: 18,
            lineHeight: 1.75,
            color: colors.textSecondary,
            maxWidth: 480,
            margin: '0 auto 56px',
          }}
        >
          Projects of substance, executed with precision. Tell us what you're
          imagining and we'll make it move.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={4.5}
          style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <motion.button
            whileHover={{
              backgroundColor: colors.cyan,
              color: colors.bg,
              scale: 1.04,
              boxShadow: `0 0 40px ${colors.cyan}33`,
            }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.28, ease: ease.out }}
            style={{
              padding: '17px 52px',
              border: `1px solid ${colors.cyan}`,
              background: 'transparent',
              color: colors.textPrimary,
              fontFamily: fonts.mono,
              fontSize: 12,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'none',
            }}
          >
            Start a Project
          </motion.button>

          <motion.button
            whileHover={{ borderColor: colors.violet, color: colors.textPrimary }}
            transition={{ duration: 0.25 }}
            style={{
              padding: '17px 40px',
              border: `1px solid ${colors.border}`,
              background: 'transparent',
              color: colors.textSecondary,
              fontFamily: fonts.mono,
              fontSize: 12,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              cursor: 'none',
            }}
          >
            See Our Work
          </motion.button>
        </motion.div>

        {/* Decorative vertical line */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          custom={6}
          style={{
            width: 1,
            height: 64,
            background: `linear-gradient(to bottom, ${colors.cyan}60, transparent)`,
            margin: '72px auto 0',
          }}
        />
      </div>
    </section>
  )
}
