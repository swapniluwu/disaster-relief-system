/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8f4',
          100: '#d7efe5',
          200: '#b1dec9',
          300: '#84c7a7',
          400: '#57a983',
          500: '#3f8f6b',
          600: '#2f7256',
          700: '#275c46',
          800: '#224a3a',
          900: '#1c3d31'
        }
      }
    }
  },
  plugins: []
};
