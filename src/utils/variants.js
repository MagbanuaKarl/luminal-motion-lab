// ─── ANIMATION VARIANTS ───────────────────────────────────────────────────────
// All variants use cubic bezier curves. No linear easing.

const EASE_OUT   = [0.22, 1, 0.36, 1]
const EASE_INOUT = [0.65, 0, 0.35, 1]

// Fade up — primary scroll reveal
export const fadeUp = {
  hidden:  { opacity: 0, y: 52 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: i * 0.11,
      ease: EASE_OUT,
    },
  }),
}

// Fade in — opacity only
export const fadeIn = {
  hidden:  { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.75,
      delay: i * 0.09,
      ease: 'easeOut',
    },
  }),
}

// Scale reveal — cards, blocks
export const scaleReveal = {
  hidden:  { opacity: 0, scale: 0.9, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay: i * 0.13,
      ease: EASE_OUT,
    },
  }),
}

// Slide from left
export const slideLeft = {
  hidden:  { opacity: 0, x: -48 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.1,
      ease: EASE_OUT,
    },
  }),
}

// Slide from right
export const slideRight = {
  hidden:  { opacity: 0, x: 48 },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.1,
      ease: EASE_OUT,
    },
  }),
}

// Stagger container — wraps children with stagger
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

// Word-by-word text reveal (for splitting)
export const wordReveal = {
  hidden:  { y: '110%', opacity: 0 },
  visible: (i = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.75,
      delay: i * 0.08,
      ease: EASE_OUT,
    },
  }),
}

// Line draw (for SVG paths / decorative lines)
export const lineDraw = {
  hidden:  { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.4, ease: EASE_INOUT },
      opacity:    { duration: 0.2 },
    },
  },
}
