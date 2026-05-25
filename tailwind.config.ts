import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          900: "#070713",
          800: "#0b0b1c",
          700: "#10112a",
          600: "#171a3a",
        },
        neon: {
          blue: "#3b82f6",
          purple: "#8b5cf6",
          cyan: "#22d3ee",
          pink: "#ec4899",
          green: "#22c55e",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(59, 130, 246, 0.35)",
        "glow-purple": "0 0 30px rgba(139, 92, 246, 0.35)",
        "glow-strong": "0 0 50px rgba(59, 130, 246, 0.55)",
        "card-hover": "0 20px 60px -10px rgba(59, 130, 246, 0.5)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgba(139,92,246,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.06) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.18), transparent 60%)",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-30px) translateX(15px)" },
        },
        "float-slow": {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "50%": { transform: "translate(40px,-40px) scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        pulseGlow: {
          "0%,100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        gradientMove: {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "float-slow": "float-slow 14s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-glow": "pulseGlow 3s ease-in-out infinite",
        "gradient-move": "gradientMove 8s ease infinite",
        "spin-slow": "spinSlow 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
