/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1a3c6e',
        'primary-light': '#2a5298',
        'primary-dark': '#0f2447',
        accent: '#e8f0fe',
        'car-blue': '#1565C0',
        'car-blue-light': '#E3F2FD',
        'car-gray': '#f8f9fa',
        'car-border': '#e2e8f0',
        'car-text': '#1a202c',
        'car-muted': '#64748b',
        'car-card': '#ffffff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.14)',
        nav: '0 2px 12px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
}
