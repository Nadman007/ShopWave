import { motion } from 'framer-motion'
import { useIntersection } from '@/hooks/useIntersection'
import { PROMO_BANNERS } from '@/data/products'

export default function PromoBanners() {
  const [ref, visible] = useIntersection(0.1)

  return (
    <div
      ref={ref}
      className="px-6 pb-10 grid gap-4"
      style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
    >
      {PROMO_BANNERS.map((banner, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 24 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.015 }}
          className="relative rounded-2xl overflow-hidden cursor-pointer group"
          style={{ minHeight: 210 }}
        >
          <img
            src={banner.img}
            alt={banner.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg,rgba(0,0,0,0.84) 0%,rgba(0,0,0,0.24) 100%)' }}
          />
          <div className="absolute bottom-0 left-0 p-7 z-10">
            <p className="text-brand-gold text-[11px] font-bold uppercase tracking-widest mb-1.5">
              {banner.label}
            </p>
            <h3 className="font-display font-bold text-white text-xl mb-1.5">{banner.title}</h3>
            <p className="text-white/55 text-sm mb-3">{banner.sub}</p>
            <p className="text-brand-gold text-sm font-bold">{banner.cta}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
