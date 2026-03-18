import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const dotX   = useMotionValue(-100)
  const dotY   = useMotionValue(-100)
  const ringX  = useSpring(dotX, { stiffness: 120, damping: 20 })
  const ringY  = useSpring(dotY, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const move = (e) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [dotX, dotY])

  return (
    <>
      <motion.div className="cursor"  style={{ x: dotX,  y: dotY  }} />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY }} />
    </>
  )
}
