import { useIntersection } from '@/hooks/useIntersection'
import { motion } from 'framer-motion'
import { TRUST_ITEMS } from '@/data/products'

export default function TrustBar() {
  const [ref, visible] = useIntersection(0.1)

  return (
    <div
      ref={ref}
      className="mx-6 mb-10 rounded-xl overflow-hidden border border-white/[0.07] grid"
      style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', background: 'rgba(255,255,255,0.07)' }}
    >
      {TRUST_ITEMS.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          className="bg-dark-surface p-6 flex items-center gap-4"
        >
          <span className="text-3xl">{item.icon}</span>
          <div>
            <p className="font-semibold text-sm mb-0.5">{item.title}</p>
            <p className="text-dark-muted text-xs">{item.sub}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
