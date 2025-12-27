/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'accent': 'var(--color-accent)',
        'accent-dark': 'var(--color-accent-dark)',
        'accent-text': 'var(--color-accent-text)',
        'sand': {
          50: '#FAF9F7',
          100: '#F5F4F1',
          200: '#E8E6E1',
        },
        'charcoal': {
          400: '#8A8A8A',
          500: '#6A6A6A',
          600: '#4A4A4A',
          900: '#1A1A1A',
        },
        'dark': {
          600: '#3A3A3A',
          700: '#2A2A2A',
          800: '#1E1E1E',
          950: '#0A0A0A',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'header': ['32px', { lineHeight: '1.2' }],
        'section': ['26px', { lineHeight: '1.3' }],
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'hover': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.03)',
        'dark-soft': '0 4px 6px -1px rgba(0, 0, 0, 0.2), 0 2px 4px -1px rgba(0, 0, 0, 0.1)',
        'dark-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
