/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#0B1020',
        surface: '#151B2E',
        surfaceLight: '#1E2640',
        primary: '#7C3AED',
        primaryHover: '#6D28D9',
        secondary: '#06B6D4',
        accent: '#FACC15',
        textPrimary: '#FFFFFF',
        textSecondary: '#AAB3C5',
        success: '#22C55E'
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
};
