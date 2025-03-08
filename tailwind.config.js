/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
    fontFamily: {
      sans: ["Inter", "sans-serif"],
    },
  },
  variants: {
    extend: {
      textColor: ["hover", "active", "visited"],
      backGroundColor: ["hover", "active", "visited"],
    },
  },
  plugins: [require("tailwind-scrollbar")],
};
