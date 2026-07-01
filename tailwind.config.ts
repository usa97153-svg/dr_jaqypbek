import type { Config } from 'tailwindcss'

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1A6FE8',
        navy: '#0A1628',
        mint: '#00C896',
        ink: '#0D1B2A',
        slateGray: '#64748B',
        softBg: '#F0F4FF',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(10, 22, 40, 0.25)',
      },
    },
  },
  plugins: [],
} satisfies Config
