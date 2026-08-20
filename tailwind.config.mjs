/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0f172a',
          secondary: '#1e293b',
          light: '#f8fafc',
          'light-secondary': '#eef2f7'
        },
        accent: {
          purple: '#8b5cf6',
          cyan: '#06b6d4'
        },
        text: {
          primary: '#f1f5f9',
          secondary: '#cbd5e1',
          'primary-light': '#0f172a',
          'secondary-light': '#475569'
        },
        state: {
          success: '#10b981',
          warning: '#f59e0b',
          error: '#ef4444'
        }
      },
      fontFamily: {
        display: ['Outfit', 'Inter', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(90deg, #8b5cf6 0%, #06b6d4 100%)'
      }
    }
  },
  plugins: []
};
