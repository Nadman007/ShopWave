import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingCart, Heart, User } from 'lucide-react'
import useCartStore from '@/store/useCartStore'
import useUIStore from '@/store/useUIStore'
import { CATEGORIES } from '@/data/products'

export default function Navbar() {
  const { cartCount, setCartOpen, wishlist } = useCartStore()
  const { searchQuery, setSearchQuery, activeCategory, setActiveCategory } = useUIStore()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className="sticky top-0 z-30 border-b border-white/[0.07] transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10,10,15,0.97)' : 'rgba(10,10,15,0.82)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Main nav row */}
      <div className="flex items-center gap-5 px-6 h-[68px]">
        {/* Logo */}
        <Link to="/" className="font-display font-black text-2xl text-brand-gold whitespace-nowrap shrink-0">
          Shop<span className="text-white">Wave</span>
        </Link>

        {/* Search */}
        <div className="flex flex-1 max-w-[580px] bg-dark-surface2 border border-white/[0.07]
                        rounded-full overflow-hidden focus-within:border-brand-gold transition-colors duration-200">
          <select
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="bg-dark-surface text-dark-muted text-sm px-3 outline-none cursor-pointer
                       border-r border-white/[0.07] shrink-0"
          >
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>

          <input
            type="search"
            placeholder="Search millions of products…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-white text-sm px-4 py-3 outline-none placeholder-dark-muted"
          />

          <button className="bg-brand-gold px-5 text-yellow-950 text-base hover:bg-brand-goldhover transition-colors shrink-0">
            🔍
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 ml-auto shrink-0">
          <NavButton icon={<User size={15} />} label="Account" onClick={() => alert('Auth coming soon!')} />

          <NavButton
            icon={<Heart size={15} />}
            label="Wishlist"
            count={wishlist.length}
            onClick={() => alert('Wishlist page coming soon!')}
          />

          {/* Cart */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setCartOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold text-yellow-950 font-bold text-sm"
          >
            <ShoppingCart size={15} />
            Cart
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="bg-brand-red text-white rounded-full w-[18px] h-[18px] text-[11px] font-bold flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Category sub-nav */}
      <div className="flex overflow-x-auto px-6 bg-dark-surface border-t border-white/[0.05]" style={{ scrollbarWidth: 'none' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`relative py-3 px-4 text-sm font-medium whitespace-nowrap transition-colors duration-200
                        ${activeCategory === cat ? 'text-white' : 'text-dark-muted hover:text-white'}`}
          >
            {cat}
            {activeCategory === cat && (
              <motion.div
                layoutId="cat-indicator"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold rounded-full"
              />
            )}
          </button>
        ))}
      </div>
    </header>
  )
}

function NavButton({ icon, label, count, onClick }) {
  return (
    <motion.button
      whileHover={{ borderColor: '#f0c14b', color: '#f0c14b' }}
      onClick={onClick}
      className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.08]
                 text-white text-sm font-medium transition-colors whitespace-nowrap relative"
    >
      {icon}
      {label}
      {count > 0 && (
        <span className="absolute -top-1 -right-1 bg-brand-red text-white rounded-full w-4 h-4 text-[10px] font-bold flex items-center justify-center">
          {count}
        </span>
      )}
    </motion.button>
  )
}
