import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useCartStore = create(
  persist(
    (set, get) => ({
      // ── State ──────────────────────────────────
      cart: [],
      wishlist: [],
      cartOpen: false,

      // ── Cart actions ───────────────────────────
      addToCart: (product) => {
        const existing = get().cart.find((i) => i.id === product.id)
        set((state) => ({
          cart: existing
            ? state.cart.map((i) =>
                i.id === product.id ? { ...i, qty: i.qty + 1 } : i
              )
            : [...state.cart, { ...product, qty: 1 }],
        }))
      },

      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((i) => i.id !== id) })),

      updateQty: (id, delta) =>
        set((state) => ({
          cart: state.cart
            .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
            .filter((i) => i.qty > 0),
        })),

      clearCart: () => set({ cart: [] }),

      // ── Wishlist actions ───────────────────────
      toggleWishlist: (product) => {
        const inWL = get().wishlist.find((i) => i.id === product.id)
        set((state) => ({
          wishlist: inWL
            ? state.wishlist.filter((i) => i.id !== product.id)
            : [...state.wishlist, product],
        }))
        return !inWL // returns true if just added
      },

      // ── UI actions ─────────────────────────────
      setCartOpen: (open) => set({ cartOpen: open }),

      // ── Derived / selectors ────────────────────
      get cartCount() {
        return get().cart.reduce((sum, i) => sum + i.qty, 0)
      },
      get cartSubtotal() {
        return get().cart.reduce((sum, i) => sum + i.price * i.qty, 0)
      },
      isInWishlist: (id) => !!get().wishlist.find((i) => i.id === id),
    }),
    {
      name: 'shopwave-cart', // persists to localStorage
      partialize: (state) => ({ cart: state.cart, wishlist: state.wishlist }),
    }
  )
)

export default useCartStore
