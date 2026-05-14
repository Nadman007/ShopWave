import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-brand-gold text-yellow-950 hover:bg-brand-goldhover',
  ghost:   'bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm',
  outline: 'bg-dark-surface2 text-white border border-white/[0.09] hover:bg-brand-gold hover:text-yellow-950 hover:border-brand-gold',
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  fullWidth = false,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`
        px-6 py-2.5 rounded-full font-semibold text-sm transition-colors duration-200
        flex items-center justify-center gap-2 cursor-pointer
        ${variants[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  )
}
