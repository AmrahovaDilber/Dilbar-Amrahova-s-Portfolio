/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        pulseRing: {
          "0%": { boxShadow: "0 0 0 0 rgba(139, 92, 246, 0.55)" },
          "100%": { boxShadow: "0 0 0 12px rgba(139, 92, 246, 0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(40px, -50px) scale(1.12)" },
          "66%": { transform: "translate(-30px, 30px) scale(0.92)" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        gradientX: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "float-delay": "float 7s ease-in-out 1.5s infinite",
        "pulse-ring": "pulseRing 1.8s ease-out infinite",
        marquee: "marquee 40s linear infinite",
        blob: "blob 16s ease-in-out infinite",
        "blob-slow": "blob 22s ease-in-out 2s infinite reverse",
        "spin-slow": "spinSlow 8s linear infinite",
        gradient: "gradientX 5s linear infinite",
      },
    },
  },
  plugins: [],
};
