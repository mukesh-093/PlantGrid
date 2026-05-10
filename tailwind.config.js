/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glass: '0 18px 50px rgba(15, 23, 42, 0.12)',
      },
      colors: {
        brand: {
          50: '#effcf6',
          100: '#d9f7ee',
          500: '#22c55e',
          600: '#16a34a',
        },
      },
    },
  },
  plugins: [],
};
