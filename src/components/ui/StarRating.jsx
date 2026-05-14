export default function StarRating({ rating, reviews }) {
  const full  = Math.round(rating)
  const empty = 5 - full
  return (
    <div className="flex items-center gap-1.5 mb-1">
      <span className="text-brand-gold text-xs tracking-[-2px]">
        {'★'.repeat(full)}{'☆'.repeat(empty)}
      </span>
      <span className="text-dark-muted text-xs">({reviews.toLocaleString()})</span>
    </div>
  )
}
