module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#1a4d2e", // Deep Green from menu
        accent: "#e63946",  // Vibrant Red/Orange from menu
        "background-light": "#fdfaf1", // Paper-like light color
        "background-dark": "#0f1712", // Darker version of primary
      },
      fontFamily: {
        display: ['"Bebas Neue"', "sans-serif"],
        body: ["Montserrat", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
    },
  },
  plugins: [],
}