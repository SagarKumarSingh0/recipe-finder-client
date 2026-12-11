/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF9F2",
        creamDark: "#F7EDE2",
        brandOrange: "#FF6B35",
        brandOrangeHover: "#E85A26",
        forestGreen: "#173D2C",
        forestLight: "#21543D",
        charcoal: "#1E2421",
        mutedText: "#5C6661",
      },
      fontFamily: { sans: ["Poppins", "Inter", "sans-serif"] },
      boxShadow: {
        soft: "0 10px 30px -5px rgba(23,61,44,0.06)",
        card: "0 14px 36px -8px rgba(23,61,44,0.09)",
        orangeGlow: "0 12px 28px -6px rgba(255,107,53,0.42)",
        greenGlow: "0 12px 28px -6px rgba(23,61,44,0.35)",
      },
      borderRadius: { "2xl": "16px", "3xl": "24px" },
    },
  },
  plugins: [],
};