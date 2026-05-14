import { AnimatePresence, motion } from 'framer-motion'
import toast from 'react-hot-toast'
import useCartStore from '@/store/useCartStore'

function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCartStore()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0, paddingBottom: 0 }}
      transition={{ duration: 0.25 }}
      className="flex gap-4 py-4 border-b border-white/[0.06]"
    >
      <div className="w-[72px] h-[72px] rounded-xl overflow-hidden flex-shrink-0 bg-dark-surface2">
        <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium leading-snug mb-1 line-clamp-2">{item.name}</p>
        <p className="text-brand-gold font-bold">${(item.price * item.qty).toFixed(2)}</p>

        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQty(item.id, -1)}
            className="w-7 h-7 rounded-lg bg-dark-surface2 border border-white/[0.07] text-sm
                       hover:border-brand-gold hover:text-brand-gold transition-colors flex items-center justify-center"
          >−</button>

          <span className="text-sm font-bold w-5 text-center tabular-nums">{item.qty}</span>

          <button
            onClick={() => updateQty(item.id, 1)}
            className="w-7 h-7 rounded-lg bg-dark-surface2 border border-white/[0.07] text-sm
                       hover:border-brand-gold hover:text-brand-gold transition-colors flex items-center justify-center"
          >+</button>

          <button
            onClick={() => { removeFromCart(item.id); toast('Item removed') }}
            className="ml-2 w-7 h-7 rounded-lg bg-dark-surface2 border border-white/[0.07] text-sm
                       text-brand-red hover:bg-brand-red/10 transition-colors flex items-center justify-center"
          >🗑</button>
        </div>
      </div>
    </motion.div>
  )
}

export default function CartSidebar() {
  const { cart, cartOpen, setCartOpen, clearCart } = useCartStore()

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const tax      = subtotal * 0.08
  const total    = subtotal + tax

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/65 z-40"
            onClick={() => setCartOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 bottom-0 w-[400px] bg-dark-surface border-l border-white/[0.07] z-50 flex flex-col"
            aria-label="Shopping cart"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.07]">
              <h2 className="font-display font-bold text-xl">Your Cart</h2>
              <div className="flex gap-2 items-center">
                {cart.length > 0 && (
                  <button
                    onClick={() => { clearCart(); toast('Cart cleared') }}
                    className="text-xs text-dark-muted hover:text-brand-red transition-colors"
                  >
                    Clear all
                  </button>
                )}
                <motion.button
                  whileHover={{ backgroundColor: '#e05252' }}
                  onClick={() => setCartOpen(false)}
                  className="w-9 h-9 rounded-full bg-dark-surface2 border border-white/[0.07]
                             flex items-center justify-center text-lg transition-colors"
                >✕</motion.button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-2">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-dark-muted text-center py-16">
                  <span className="text-6xl mb-4">🛒</span>
                  <p className="text-base mb-6">Your cart is empty</p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setCartOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-brand-gold text-yellow-950 font-bold text-sm"
                  >
                    Start Shopping
                  </motion.button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <CartItem key={item.id} item={item} />
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-white/[0.07] space-y-2">
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Shipping</span>
                    <span className="text-brand-green font-semibold">FREE</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-dark-muted">Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-display font-bold text-lg pt-3 border-t border-white/[0.07]">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 8px 28px rgba(240,193,75,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => alert('Checkout flow — connect to Stripe or your backend!')}
                  className="w-full py-4 rounded-xl bg-brand-gold text-yellow-950 font-bold text-sm"
                >
                  Proceed to Checkout →
                </motion.button>

                <p className="text-center text-xs text-dark-muted pt-1">
                  🔒 Secure checkout · Free returns
                </p>
              </div>
            )}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
