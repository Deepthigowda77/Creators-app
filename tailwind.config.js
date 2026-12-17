/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#18181b',
        sand: '#f0eeea',
        brand: 'rgb(var(--brand) / <alpha-value>)',
        danger: '#dc2626',
      },
      fontFamily: { sans: ['var(--font)', 'Inter', 'system-ui', 'sans-serif'] },
    },
  },
  plugins: [],
}
