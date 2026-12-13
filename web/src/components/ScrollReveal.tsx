import { motion, useReducedMotion } from 'framer-motion'
import { type ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  delay?: number
  x?: number
  y?: number
  scale?: number
  duration?: number
}

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  x = 0,
  y = 28,
  scale = 1,
  duration = 0.5,
}: Props) {
  const reduced = useReducedMotion() ?? false

  return (
    <motion.div
      className={className}
      initial={reduced ? undefined : { opacity: 0, x, y, scale }}
      whileInView={reduced ? undefined : { opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px 0px -40px 0px' }}
      transition={{ duration, ease: [0.16, 1, 0.3, 1] as const, delay }}
    >
      {children}
    </motion.div>
  )
}
