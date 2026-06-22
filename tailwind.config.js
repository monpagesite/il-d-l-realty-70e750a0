/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1B3A5F',
        secondary: '#2C5282',
        accent: '#D4A574',
        background: '#FAFAF7',
        surface: '#F5F2ED',
        text: '#1A202C',
        muted: '#6B7280',
        success: '#059669',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['DM Sans', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      lineHeight: {
        tight: '1.2',
        relaxed: '1.7',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(27, 58, 95, 0.08)',
        'soft-lg': '0 8px 30px rgba(27, 58, 95, 0.12)',
      },
      transitionDuration: {
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
