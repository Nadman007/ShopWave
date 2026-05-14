import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCountdown } from '@/hooks/useCountdown'
import { useIntersection } from '@/hooks/useIntersection'
import ProductCard from '@/components/product/ProductCard'
import useUIStore from '@/store/useUIStore'
import { PRODUCTS } from '@/data/products'

function CountdownUnit({ value }) {
  return (
    <span className="bg-dark-surface2 border border-white/[0.07] rounded-lg px-3 py-1 text-lg font-bold tabular-nums">
      {value}
    </span>
  )
}

export default function ProductGrid() {
  const { activeCategory, searchQuery } = useUIStore()
  const [ref, visible] = useIntersection(0.05)
  const time = useCountdown(4)

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat    = activeCategory === 'All' || p.category === activeCategory
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  const isFiltered = activeCategory !== 'All' || searchQuery !== ''
  const heading    = isFiltered
    ? `${activeCategory !== 'All' ? activeCategory : 'Search'} Results (${filtered.length})`
    : "Today's Top Deals"

  return (
    <section ref={ref} className="px-6 pb-10">
      {/* Header */}
      <div className="flex items-center gap-4 mb-5 pb-4 border-b border-white/[0.07] flex-wrap">
        {!isFiltered && (
          <span className="bg-brand-red text-white text-xs font-bold px-3 py-1.5 rounded-md tracking-wide animate-pulse-slow">
            ⚡ FLASH SALE
          </span>
        )}

        <h2 className="font-display font-bold text-2xl">{heading}</h2>

        {!isFiltered && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-dark-muted">Ends in</span>
            <CountdownUnit value={time.h} />
            <span className="text-dark-muted font-bold">:</span>
            <CountdownUnit value={time.m} />
            <span className="text-dark-muted font-bold">:</span>
            <CountdownUnit value={time.s} />
          </div>
        )}

        <a href="#" className="ml-auto text-brand-gold text-sm font-semibold hover:opacity-70 transition-opacity">
          See All →
        </a>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-dark-muted"
          >
            <span className="text-5xl mb-4">🔍</span>
            <p className="text-lg">No products found.</p>
            <p className="text-sm mt-1">Try a different category or search term.</p>
          </motion.div>
        ) : (
          <motion.div
            key={`${activeCategory}-${searchQuery}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid gap-4"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
