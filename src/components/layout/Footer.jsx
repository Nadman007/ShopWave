const FOOTER_COLS = [
  { title: 'Shop',    links: ["Today's Deals", 'New Arrivals', 'Best Sellers', 'Gift Cards', 'ShopWave Prime'] },
  { title: 'Sell',    links: ['Sell on ShopWave', 'Seller Dashboard', 'Advertise', 'Seller Resources'] },
  { title: 'Help',    links: ['Your Account', 'Your Orders', 'Track Package', 'Returns & Refunds', 'Contact Us'] },
  { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Sustainability', 'Privacy Policy'] },
]

const PAYMENT_METHODS = ['VISA', 'MC', 'AMEX', 'PayPal', 'Apple Pay']

export default function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-white/[0.07] px-6 pt-14 pb-8 mt-8">
      <div className="grid gap-10 mb-12" style={{ gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr' }}>
        {/* Brand */}
        <div>
          <span className="font-display font-black text-3xl text-brand-gold block mb-3">ShopWave</span>
          <p className="text-dark-muted text-sm leading-relaxed max-w-[240px]">
            Your one-stop destination for millions of products at unbeatable prices. Trusted by over
            50 million shoppers worldwide.
          </p>
          <div className="flex gap-3 mt-5">
            {['𝕏', 'in', 'f', '▶'].map((s) => (
              <button key={s}
                className="w-8 h-8 rounded-full bg-dark-surface2 border border-white/[0.07] text-sm
                           text-dark-muted hover:text-brand-gold hover:border-brand-gold transition-colors"
              >{s}</button>
            ))}
          </div>
        </div>

        {/* Columns */}
        {FOOTER_COLS.map((col) => (
          <div key={col.title}>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-white">{col.title}</h4>
            {col.links.map((link) => (
              <a key={link} href="#"
                className="block text-dark-muted text-sm mb-2.5 hover:text-brand-gold transition-colors"
              >{link}</a>
            ))}
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.07] pt-6 flex items-center justify-between flex-wrap gap-4 text-xs text-dark-muted">
        <span>© 2026 ShopWave Inc. All rights reserved. &nbsp;·&nbsp; Built with React · Zustand · Framer Motion · Tailwind · Vite</span>
        <div className="flex gap-2">
          {PAYMENT_METHODS.map((p) => (
            <span key={p} className="bg-dark-surface2 border border-white/[0.07] rounded px-2 py-1 font-bold text-white text-[11px]">{p}</span>
          ))}
        </div>
      </div>
    </footer>
  )
}
