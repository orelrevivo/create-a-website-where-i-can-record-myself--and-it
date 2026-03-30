import type { Config } from "tailwindcss"

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9',
        'primary-dark': '#0284c7',
        secondary: '#0f172a',
        accent: '#f97316',
        background: '#ffffff',
        surface: '#f8fafc',
        'text-primary': '#0f172a',
        'text-secondary': '#475569',
        border: '#e2e8f0',
      },
      fontFamily: {
        'sora': ['Sora', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        'lg': '10px',
        'xl': '16px',
        '2xl': '20px',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0,0,0,0.04)',
        'md': '0 4px 12px rgba(0,0,0,0.06)',
        'lg': '0 8px 30px rgba(0,0,0,0.08)',
        'xl': '0 20px 60px rgba(0,0,0,0.1)',
      },
    },
  },
  plugins: [],
} satisfies Config