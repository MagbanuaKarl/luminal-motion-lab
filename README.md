# Luminal — Creative Animation Studio
## Scroll-driven React + Framer Motion Landing Page

### Stack
- **React 18** — component architecture
- **Framer Motion 11** — all animations
- **Vite** — dev server and build

---

### Quick Start

```bash
# Install dependencies
npm install

# Start dev server (localhost:5173)
npm run dev

# Production build
npm run build
```

---

### Project Structure

```
src/
├── components/
│   ├── Cursor.jsx          # Custom magnetic cursor
│   ├── Nav.jsx             # Fixed sticky nav
│   ├── Hero.jsx            # Full-screen hero with parallax
│   ├── Marquee.jsx         # Infinite horizontal ticker
│   ├── ScrollSection.jsx   # About / stats scroll section
│   ├── FeaturesSection.jsx # 6-card capabilities grid
│   ├── Outro.jsx           # CTA closing section
│   └── Footer.jsx          # Footer with link columns
├── hooks/
│   └── useReveal.js        # useInView scroll-trigger hook
├── utils/
│   ├── tokens.js           # Design tokens (colors, fonts, easing)
│   └── variants.js         # Reusable Framer Motion variants
├── App.jsx
├── main.jsx
└── index.css               # Global styles, CSS vars, cursor, grain
```

---

### Design System

**3 Colors**
| Token      | Hex       | Usage                        |
|------------|-----------|------------------------------|
| `cyan`     | `#00E5FF` | Primary accent, CTAs, glows  |
| `violet`   | `#7B5EA7` | Secondary accent, labels     |
| `charcoal` | `#1E1E2E` | Card surfaces, marquee bg    |

**Typography**
- `Syne` (800/700/500) — display headings
- `Instrument Serif` italic — expressive accent lines
- `Syne Mono` — labels, nav, mono details

**Animation Variants** (all reusable, no linear easing)
- `fadeUp` — primary scroll reveal, stagger via `custom` prop
- `fadeIn` — opacity only
- `scaleReveal` — cards and blocks
- `slideLeft` / `slideRight` — directional reveals
- `staggerContainer` — wraps staggered children
- `wordReveal` — per-word text split animation
- `lineDraw` — SVG path drawing

---

### Animation Philosophy
- All easing: `[0.22, 1, 0.36, 1]` cubic bezier (never linear)
- Scroll triggers via `useInView` (`once: true`) — fire once, stay visible
- Parallax via `useScroll` + `useTransform` on hero
- Stagger delay via `custom` prop on variants
- Hover states: spring physics where tactile response matters
