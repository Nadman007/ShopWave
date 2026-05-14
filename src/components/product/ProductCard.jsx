import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Badge from '@/components/ui/Badge'
import StarRating from '@/components/ui/StarRating'
import useCartStore from '@/store/useCartStore'

const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCartStore()
  const inWL  = isInWishlist(product.id)
  const disc  = product.orig ? Math.round((1 - product.price / product.orig) * 100) : null
  const badge = product.badge === 'SALE' ? `-${disc}%` : product.badge

  const handleAddToCart = (e) => {
    e.stopPropagation()
    addToCart(product)
    toast.success(`Added "${product.name.slice(0, 28)}…" to cart!`)
  }

  const handleWishlist = (e) => {
    e.stopPropagation()
    const added = toggleWishlist(product)
    toast.success(added ? '♥ Added to wishlist!' : 'Removed from wishlist')
  }

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -6, boxShadow: '0 18px 50px rgba(0,0,0,0.55)' }}
      className="bg-dark-card border border-white/[0.07] rounded-xl overflow-hidden group relative cursor-pointer"
      transition={{ duration: 0.22 }}
    >
      {/* ── Image ── */}
      <div className="relative aspect-square overflow-hidden bg-dark-surface2">
        <img
          src={product.img}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.08]"
        />

        {product.badge && <Badge type={product.badge} text={badge} />}

        {/* Wishlist */}
        <motion.button
          aria-label="Toggle wishlist"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          onClick={handleWishlist}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center
                     bg-black/60 border border-white/10 backdrop-blur-sm
                     opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-lg"
          style={{ color: inWL ? '#e05252' : 'white' }}
        >
          {inWL ? '♥' : '♡'}
        </motion.button>
      </div>

      {/* ── Info ── */}
      <div className="p-4">
        <StarRating rating={product.rating} reviews={product.reviews} />

        <p className="text-sm font-medium leading-snug mb-2 line-clamp-2 min-h-[40px]">
          {product.name}
        </p>

        <div className="flex items-baseline gap-2 flex-wrap mb-3">
          <span className="text-lg font-bold">${product.price.toFixed(2)}</span>
          {product.orig && (
            <span className="text-sm text-dark-muted line-through">${product.orig.toFixed(2)}</span>
          )}
          {disc && (
            <span className="text-xs font-semibold text-brand-green">Save {disc}%</span>
          )}
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className="w-full py-2.5 rounded-lg text-sm font-semibold
                     bg-dark-surface2 border border-white/[0.09] text-white
                     flex items-center justify-center gap-2
                     hover:bg-brand-gold hover:text-yellow-950 hover:border-brand-gold
                     transition-colors duration-200"
        >
          🛒 Add to Cart
        </motion.button>
      </div>
    </motion.article>
  )
}
