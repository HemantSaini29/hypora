/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hyper-blue': '#296DFF',
        'neon-purple': '#8A2DFF',
      },
      fontFamily: {
        'sans': ['Poppins', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

