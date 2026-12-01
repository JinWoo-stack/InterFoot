/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'phone': '320px',
        'tablet': '550px',
        'autoMarge': '805px',
        'laptop': '900px',
        'laptop2': '1060px',
        'laptop3': '1140px',
        'desktop': '1250px',
      }
    },
    zIndex: {
      '50': '50',
      '100': '100',
      '150': '150',
      '200': '200',
    },
  },
  plugins: [],
}

