import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function LoadingScreen() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[9997] flex items-center justify-center bg-[var(--bg)]"
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute w-16 h-16 rounded-full border-2 border-[#7C5CFC]/30"
            />
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.4, 0.8, 0.4],
              }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 rounded-full border-2 border-[#7C5CFC]"
            />
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{
                scale: [1, 0.7, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="absolute w-4 h-4 rounded-full bg-[#7C5CFC]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
