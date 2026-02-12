/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0A1F40', // Deep Blue
          light: '#E0E0E0', // Light Grey
        },
        accent: {
          orange: '#FFA500', // CTA
          magenta: '#C71585', // Innovation
          green: '#32CD32', // Growth
        }
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
