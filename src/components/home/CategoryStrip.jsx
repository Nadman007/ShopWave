import { motion } from 'framer-motion'
import { useIntersection } from '@/hooks/useIntersection'
import useUIStore from '@/store/useUIStore'
import { CATEGORY_IMAGES } from '@/data/products'

export default function CategoryStrip() {
  const { activeCategory, setActiveCategory } = useUIStore()
  const [ref, visible] = useIntersection(0.1)

  return (
    <section ref={ref} className="px-6 py-10">
      <div className="flex items-baseline justify-between mb-5 pb-4 border-b border-white/[0.07]">
        <h2 className="font-display font-bold text-2xl">Shop by Category</h2>
        <a href="#" className="text-brand-gold text-sm font-semibold hover:opacity-70 transition-opacity">View All →</a>
      </div>

      <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        {Object.entries(CATEGORY_IMAGES).map(([cat, img], i) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(0,0,0,0.5)' }}
            onClick={() => setActiveCategory(cat)}
            className="rounded-xl overflow-hidden relative cursor-pointer group"
            style={{ aspectRatio: '3/4' }}
          >
            <img
              src={img}
              alt={cat}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.09]"
            />
            <div
              className="absolute inset-0 flex flex-col justify-end p-3 transition-all duration-300"
              style={{ background: 'linear-gradient(to top,rgba(4,4,10,0.9) 0%,rgba(4,4,10,0.15) 60%,transparent 100%)' }}
            >
              <p className="text-sm font-bold text-white">{cat}</p>
              <p className="text-[11px] text-white/45">Shop now</p>
            </div>

            {/* Active ring */}
            {activeCategory === cat && (
              <motion.div
                layoutId="cat-ring"
                className="absolute inset-0 rounded-xl ring-2 ring-brand-gold pointer-events-none"
              />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
