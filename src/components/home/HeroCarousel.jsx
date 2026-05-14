import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HERO_SLIDES } from '@/data/products'

function SideCard({ title, sub, cta, img }) {
  return (
    <motion.div
      className="flex-1 rounded-2xl overflow-hidden relative cursor-pointer min-h-[200px]"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.22 }}
    >
      <img
        src={img}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-[1.06]"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg,rgba(0,0,0,0.78) 0%,rgba(0,0,0,0.16) 100%)' }} />
      <div className="absolute bottom-0 left-0 p-5 z-10">
        <h3 className="font-display font-bold text-white text-xl mb-0.5">{title}</h3>
        <p className="text-white/60 text-sm">{sub}</p>
        <p className="text-brand-gold text-xs font-bold mt-2 tracking-wide">{cta}</p>
      </div>
    </motion.div>
  )
}

export default function HeroCarousel() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActive((p) => (p + 1) % HERO_SLIDES.length), 5500)
    return () => clearInterval(id)
  }, [])

  const slide = HERO_SLIDES[active]

  return (
    <section className="grid gap-4 px-6 pt-6 pb-2" style={{ gridTemplateColumns: '1fr 340px' }}>
      {/* Main slide */}
      <div className="relative rounded-2xl overflow-hidden" style={{ minHeight: 450 }}>
        {/* Background image with crossfade */}
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={slide.img}
            alt={slide.title}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top,rgba(4,4,10,0.95) 0%,rgba(4,4,10,0.42) 45%,rgba(4,4,10,0.04) 100%)' }}
        />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-10 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 mb-4 text-[11px] font-bold uppercase tracking-widest
                               text-brand-gold bg-brand-gold/10 border border-brand-gold/30 px-3 py-1 rounded-full">
                🔥 {slide.label}
              </span>

              <h1 className="font-display font-black text-white mb-3 leading-[1.08]" style={{ fontSize: 46 }}>
                {slide.title}
              </h1>

              <p className="text-white/65 text-[15px] mb-6 max-w-md">{slide.sub}</p>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.03, boxShadow: '0 8px 28px rgba(240,193,75,0.35)' }}
                  whileTap={{ scale: 0.97 }}
                  className="px-7 py-3 rounded-full bg-brand-gold text-yellow-950 font-bold text-sm"
                >
                  {slide.cta} →
                </motion.button>
                <motion.button
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
                  className="px-7 py-3 rounded-full text-white font-semibold text-sm
                             border border-white/20 bg-white/10 backdrop-blur-sm"
                >
                  View All Deals
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dot indicators */}
          <div className="flex gap-2 mt-7">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-350
                            ${i === active ? 'w-8 bg-brand-gold' : 'w-2 bg-white/30 hover:bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Side cards */}
      <div className="flex flex-col gap-4">
        <SideCard
          title="Tech Picks"
          sub="Up to 40% off laptops & more"
          cta="SHOP NOW →"
          img="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700&q=85&fit=crop"
        />
        <SideCard
          title="Fashion Week"
          sub="New arrivals every day"
          cta="EXPLORE →"
          img="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=85&fit=crop"
        />
      </div>
    </section>
  )
}
