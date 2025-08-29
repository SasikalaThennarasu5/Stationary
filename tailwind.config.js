// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        roboto: ["Roboto", "ui-sans-serif", "system-ui"],
      },
      fontWeight: {
        thin: 100,
        light: 300,
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        black: 900,
      },
      colors: {
        brand: {
          DEFAULT: "#097AFA",
          200: "#7AABF5",
          50: "#D3DFF8",
        },
      },
    },
  },
  plugins: [],
};
