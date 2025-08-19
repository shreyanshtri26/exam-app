/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#fd5523',
        secondary: '#356859',
        background: '#feeae6',
      },
    },
  },
  plugins: [],
}