/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#05020c',
        surface: '#120818',
        surfaceLight: '#2a1844',
        primary: '#ff2ad4',
        primaryHover: '#ff5ae0',
        secondary: '#00f5ff',
        accent: '#d6ff3f',
        textPrimary: '#f6f2ff',
        textSecondary: '#b7adc9',
        success: '#3dff9a'
      },
      fontFamily: {
        sans: ['Outfit', 'Avenir Next', 'Segoe UI', 'sans-serif'],
        display: ['Orbitron', 'Outfit', 'sans-serif']
      }
    },
  },
  plugins: [],
};
