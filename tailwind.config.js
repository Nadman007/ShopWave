/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        brand: {
          gold:      '#f0c14b',
          goldhover: '#e8b83c',
          red:       '#e05252',
          green:     '#3ecf8e',
          orange:    '#e8855a',
        },
        dark: {
          bg:      '#0a0a0f',
          surface: '#13131a',
          surface2:'#1c1c27',
          card:    '#16161f',
          muted:   '#7a7a8c',
        },
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up':    'fadeUp 0.55s ease forwards',
        'pulse-slow': 'pulse 2s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}
