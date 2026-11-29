/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./js/**/*.js"],
  theme: {
    extend: {
      fontFamily: { sans: ["Sora", "system-ui", "sans-serif"] },
      colors: {
        bg: "var(--bg)",
        sf: "var(--sf)",
        ink: "var(--ink)",
        mute: "var(--mute)",
        line: "var(--line)",
        brand: "var(--brand)",
        deep: "var(--deep)",
        acc: "#F58220",
      },
    },
  },
  plugins: [],
};
