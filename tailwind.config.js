/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        mainFont: ["IBM Plex Sans Arabic", "sans-serif"],
      },
      colors: {
        cardBackground: "rgb(28 52 91 / 36%)",
        bodyBackground:"#0063d0"
      },
    },
  },
  plugins: [],
}
