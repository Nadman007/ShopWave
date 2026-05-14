import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { TOPBAR_MESSAGES } from '@/data/products'

export default function TopBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % TOPBAR_MESSAGES.length), 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="bg-brand-gold text-yellow-950 text-center py-2 text-[13px] font-bold tracking-wide overflow-hidden h-9 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          {TOPBAR_MESSAGES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}
