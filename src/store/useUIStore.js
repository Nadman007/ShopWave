import { create } from 'zustand'
import { CATEGORIES } from '@/data/products'

const useUIStore = create((set) => ({
  searchQuery:    '',
  activeCategory: 'All',

  setSearchQuery:    (q)   => set({ searchQuery: q }),
  setActiveCategory: (cat) => set({ activeCategory: cat }),
  resetFilters:      ()    => set({ searchQuery: '', activeCategory: 'All' }),
}))

export default useUIStore
