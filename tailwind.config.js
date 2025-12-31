/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "brand-sky": {
          50: "#eff9ff",
          100: "#dff2ff",
          200: "#b7e4ff",
          300: "#8adbff",
          400: "#43c9ff",
          500: "#0aaef0",
          600: "#008ac7",
          700: "#006e9f",
          800: "#035a7f",
          900: "#064b69"
        }
      }
    }
  },
  plugins: []
};
