import HeroCarousel  from '@/components/home/HeroCarousel'
import CategoryStrip from '@/components/home/CategoryStrip'
import ProductGrid   from '@/components/home/ProductGrid'
import PromoBanners  from '@/components/home/PromoBanners'
import TrustBar      from '@/components/home/TrustBar'

export default function HomePage() {
  return (
    <main>
      <HeroCarousel />
      <CategoryStrip />
      <ProductGrid />
      <PromoBanners />
      <TrustBar />
    </main>
  )
}
