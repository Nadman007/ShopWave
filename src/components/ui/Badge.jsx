const BADGE_STYLES = {
  SALE: 'bg-brand-red text-white',
  HOT:  'bg-brand-orange text-white',
  NEW:  'bg-brand-green text-emerald-950',
}

export default function Badge({ type, text }) {
  return (
    <span
      className={`absolute top-3 left-3 z-10 text-[11px] font-bold px-2 py-0.5 rounded tracking-wide
                  ${BADGE_STYLES[type] ?? 'bg-gray-600 text-white'}`}
    >
      {text}
    </span>
  )
}
