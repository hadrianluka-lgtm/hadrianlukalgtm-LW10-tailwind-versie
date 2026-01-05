/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#0f172a',
        'brand-primary': '#6366f1',
        'brand-secondary': '#ec4899',
        'brand-accent': '#06b6d4',
        'brand-darker': '#020617',
        'brand-text-muted': '#94a3b8',
        'brand-text': '#e2e2e2',
      },
      fontFamily: {
        'sans': ['Roboto', 'sans-serif'],
        'display': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'gradient-x': 'gradient-x 15s ease infinite',
      },
      keyframes: {
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
      },
    },
  },
  plugins: [],
};
