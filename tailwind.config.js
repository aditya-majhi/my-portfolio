/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
    fontFamily: {
      roboto: ["Roboto Slab","serif"],
      rubik: ["Rubik", "sans-serif"],
      merriweather: ["Merriweather Sans", "sans-serif"]
    }
  },
  variants: {
    extend: {
      textColor: ['hover' , 'active', 'visited'],
      backGroundColor: ['hover' , 'active', 'visited']
    }
  },
  plugins: [
    require('tailwind-scrollbar')
  ],
}

