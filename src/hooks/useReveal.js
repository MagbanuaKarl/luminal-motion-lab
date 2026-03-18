import { useRef } from 'react'
import { useInView } from 'framer-motion'

// ─── useReveal ─────────────────────────────────────────────────────────────────
// Attach ref to any element; returns [ref, isInView]
// Triggers once when element scrolls into view
export function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: threshold })
  return [ref, inView]
}

// ─── useSectionReveal ─────────────────────────────────────────────────────────
// Higher threshold for section headers
export function useSectionReveal() {
  return useReveal(0.2)
}
