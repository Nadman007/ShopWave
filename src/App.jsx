import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import TopBar     from '@/components/layout/TopBar'
import Navbar     from '@/components/layout/Navbar'
import Footer     from '@/components/layout/Footer'
import CartSidebar from '@/components/cart/CartSidebar'
import HomePage   from '@/pages/HomePage'

// Placeholder pages — expand these into full pages
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-dark-muted">
      <span className="text-6xl mb-4">🌊</span>
      <h2 className="text-2xl font-display font-bold text-white mb-2">Page not found</h2>
      <p>This wave hasn't arrived yet.</p>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white font-body">
      <TopBar />
      <Navbar />

      <Routes>
        <Route path="/"          element={<HomePage />} />
        {/* Future routes — add pages here */}
        {/* <Route path="/product/:id" element={<ProductPage />} /> */}
        {/* <Route path="/wishlist"    element={<WishlistPage />} /> */}
        {/* <Route path="/checkout"   element={<CheckoutPage />} /> */}
        <Route path="*"          element={<NotFound />} />
      </Routes>

      <Footer />
      <CartSidebar />

      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 2500,
          style: {
            background: '#3ecf8e',
            color: '#052010',
            fontWeight: 600,
            borderRadius: '12px',
            padding: '13px 20px',
            fontSize: '14px',
          },
        }}
      />
    </div>
  )
}
