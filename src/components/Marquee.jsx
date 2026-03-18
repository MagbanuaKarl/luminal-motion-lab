import { motion } from 'framer-motion'
import { colors, fonts } from '../utils/tokens'

const ITEMS = [
  { text: 'Motion Design', accent: false },
  { text: '◆',            accent: true  },
  { text: 'Creative Code', accent: false },
  { text: '◆',            accent: true  },
  { text: 'Framer Motion', accent: false },
  { text: '◆',            accent: true  },
  { text: 'UI Animation',  accent: false },
  { text: '◆',            accent: true  },
  { text: 'WebGL',         accent: false },
  { text: '◆',            accent: true  },
  { text: 'Interaction Design', accent: false },
  { text: '◆',            accent: true  },
]

const REPEATED = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS]

export default function Marquee() {
  return (
    <div style={{
      overflow: 'hidden',
      borderTop:    `1px solid ${colors.border}`,
      borderBottom: `1px solid ${colors.border}`,
      background: colors.charcoal,
      padding: '22px 0',
    }}>
      <motion.div
        animate={{ x: ['0%', '-25%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{
          display: 'flex',
          gap: 52,
          alignItems: 'center',
          width: 'max-content',
          willChange: 'transform',
        }}
      >
        {REPEATED.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily:    item.accent ? fonts.mono   : fonts.display,
              fontSize:      item.accent ? 10           : 13,
              fontWeight:    item.accent ? 400          : 600,
              letterSpacing: item.accent ? '0.1em'      : '0.22em',
              textTransform: 'uppercase',
              color:         item.accent ? colors.violet : colors.textSecondary,
              whiteSpace:    'nowrap',
              lineHeight:    1,
            }}
          >
            {item.text}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
