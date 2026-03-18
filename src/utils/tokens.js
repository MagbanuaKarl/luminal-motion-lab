// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────

export const colors = {
  // Base
  bg:        '#0A0A0F',
  surface:   '#10101A',
  surfaceHi: '#16162A',

  // 3 main colors
  cyan:      '#00E5FF',
  violet:    '#7B5EA7',
  charcoal:  '#1E1E2E',

  // Derived accents
  cyanDim:   'rgba(0, 229, 255, 0.12)',
  violetDim: 'rgba(123, 94, 167, 0.15)',
  cyanGlow:  'rgba(0, 229, 255, 0.06)',

  // Text
  textPrimary:   '#EEF0FF',
  textSecondary: '#6B6D8A',
  textDim:       '#33354A',

  // Borders
  border:    'rgba(238, 240, 255, 0.06)',
  borderHi:  'rgba(0, 229, 255, 0.2)',
}

export const fonts = {
  display: "'Syne', sans-serif",
  serif:   "'Instrument Serif', serif",
  mono:    "'Syne Mono', monospace",
}

export const ease = {
  out:    [0.22, 1, 0.36, 1],
  inOut:  [0.65, 0, 0.35, 1],
  spring: { type: 'spring', stiffness: 260, damping: 22 },
}
