# 🌊 ShopWave

A full-featured e-commerce web app built with a modern React stack.

## Tech Stack

| Tool | Purpose |
|---|---|
| **React 18** | UI framework — hooks, context, Suspense |
| **Vite** | Build tool — instant HMR, tree-shaking, code splitting |
| **Zustand** | Global state management (cart persists to localStorage) |
| **Framer Motion** | Spring-physics animations, page transitions, AnimatePresence |
| **React Router v6** | Client-side SPA routing |
| **Tailwind CSS v3** | Utility-first styling with custom design tokens |
| **react-hot-toast** | Toast notification system |
| **Lucide React** | Icon library |
| **ESLint + Prettier** | Code quality and formatting |

## Project Structure

```
shopwave/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx          # React 18 entry — createRoot
    ├── App.jsx           # Router + layout shell
    ├── index.css         # Tailwind base + global styles
    ├── data/
    │   └── products.js   # Product data (swap for API calls)
    ├── store/
    │   ├── useCartStore.js   # Zustand cart + wishlist (persisted)
    │   └── useUIStore.js     # Zustand UI state (search, filters)
    ├── hooks/
    │   ├── useCountdown.js   # Live countdown timer hook
    │   └── useIntersection.js # Scroll-triggered visibility hook
    ├── pages/
    │   └── HomePage.jsx
    └── components/
        ├── ui/
        │   ├── Badge.jsx
        │   ├── Button.jsx
        │   └── StarRating.jsx
        ├── layout/
        │   ├── TopBar.jsx
        │   ├── Navbar.jsx
        │   └── Footer.jsx
        ├── cart/
        │   └── CartSidebar.jsx
        ├── product/
        │   └── ProductCard.jsx
        └── home/
            ├── HeroCarousel.jsx
            ├── CategoryStrip.jsx
            ├── ProductGrid.jsx
            ├── PromoBanners.jsx
            └── TrustBar.jsx
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

## Other commands

```bash
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
npm run lint     # ESLint check
npm run format   # Prettier format
```

## Deploying to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) for automatic deployments on every push.

## Expanding the App

Here are the natural next steps to turn this into a fully production-ready app:

- **Product detail page** — `/product/:id` route with full description, image gallery, reviews
- **Checkout flow** — multi-step form, integrate [Stripe](https://stripe.com) for payments
- **Auth** — sign in / sign up with [Supabase Auth](https://supabase.com) or Firebase
- **Backend/DB** — replace static `products.js` with API calls via [React Query](https://tanstack.com/query)
- **TypeScript** — add `tsconfig.json` and rename `.jsx` → `.tsx` for full type safety
- **Testing** — Vitest + React Testing Library
- **Storybook** — component documentation and visual testing
